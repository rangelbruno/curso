import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Copy,
  FlaskConical,
  KeyRound,
  Search,
  Terminal,
} from 'lucide-react';
import { OTW_CHEATSHEET, OTW_WARGAMES, type CheatSheetEntry } from '../data/overTheWireData';

type LabTab = 'ssh' | 'crypto' | 'cheatsheet';
type CryptoMode = 'base64' | 'caesar' | 'vigenere' | 'hex' | 'freq';

const EN_FREQ: { letter: string; pct: number }[] = [
  { letter: 'E', pct: 12.7 },
  { letter: 'T', pct: 9.1 },
  { letter: 'A', pct: 8.2 },
  { letter: 'O', pct: 7.5 },
  { letter: 'I', pct: 7.0 },
  { letter: 'N', pct: 6.7 },
  { letter: 'S', pct: 6.3 },
  { letter: 'H', pct: 6.1 },
  { letter: 'R', pct: 6.0 },
  { letter: 'D', pct: 4.3 },
  { letter: 'L', pct: 4.0 },
  { letter: 'U', pct: 2.8 },
];

function encodeBase64Utf8(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

function decodeBase64Utf8(str: string): string {
  try {
    const clean = str.trim();
    if (!clean) return '';
    const bin = atob(clean);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  } catch {
    return 'Entrada Base64 inválida. Verifique se não há caracteres fora de A-Z, a-z, 0-9, +, /, =.';
  }
}

function shiftCaesar(input: string, shift: number): string {
  const s = ((shift % 26) + 26) % 26;
  return input.replace(/[a-zA-Z]/g, (ch) => {
    const base = ch <= 'Z' ? 65 : 97;
    return String.fromCharCode(((ch.charCodeAt(0) - base + s) % 26) + base);
  });
}

function applyVigenere(input: string, key: string, decrypt: boolean): string {
  const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, '');
  if (!cleanKey) return input;
  let ki = 0;
  return input.replace(/[a-zA-Z]/g, (ch) => {
    const base = ch <= 'Z' ? 65 : 97;
    const kShift = cleanKey.charCodeAt(ki % cleanKey.length) - 65;
    ki++;
    const delta = decrypt ? 26 - kShift : kShift;
    return String.fromCharCode(((ch.charCodeAt(0) - base + delta) % 26) + base);
  });
}

function textToHex(str: string): string {
  return Array.from(new TextEncoder().encode(str))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join(' ');
}

function hexToText(hex: string): string {
  const cleaned = hex.replace(/[^0-9a-fA-F]/g, '');
  if (!cleaned) return '';
  if (cleaned.length % 2 !== 0) return 'Quantidade ímpar de dígitos hexadecimais.';
  const bytes = new Uint8Array(cleaned.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(cleaned.slice(i * 2, i * 2 + 2), 16);
  }
  return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
}

export function OverTheWireLabView({ onBackToHub }: { onBackToHub: () => void }) {
  const [tab, setTab] = useState<LabTab>('ssh');
  const [copied, setCopied] = useState<string | null>(null);

  // Tab 1: SSH & Command builder
  const onlineGames = useMemo(() => OTW_WARGAMES.filter((g) => g.status === 'online'), []);
  const [gameId, setGameId] = useState<string>('bandit');
  const [level, setLevel] = useState<number>(0);
  const [useKey, setUseKey] = useState(false);
  const [keyPath, setKeyPath] = useState('sshkey.private');
  const [useIpQos, setUseIpQos] = useState(false);
  const [bypassBashrc, setBypassBashrc] = useState(false);

  const selectedGame = onlineGames.find((g) => g.id === gameId) ?? onlineGames[0];

  const generatedCmd = useMemo(() => {
    if (selectedGame.id === 'natas') {
      return `curl -u natas${level}:SENHA_DO_NIVEL http://natas${level}.natas.labs.overthewire.org`;
    }
    const lvlInfo = selectedGame.levels?.find((l) => l.level === level);
    if (lvlInfo?.gitUser) {
      return `git clone ssh://${lvlInfo.gitUser}@${selectedGame.host}:${selectedGame.port}/home/${lvlInfo.gitUser}/repo`;
    }
    const user =
      selectedGame.specialNumbering && level === 0
        ? `${selectedGame.id}1`
        : `${selectedGame.id}${level}`;
    const parts = ['ssh'];
    if (useIpQos) parts.push('-o IPQoS=throughput');
    if (useKey && keyPath.trim()) parts.push(`-i ${keyPath.trim()}`);
    parts.push(`${user}@${selectedGame.host}`);
    parts.push(`-p ${selectedGame.port}`);
    if (bypassBashrc) parts.push('-t /bin/sh');
    return parts.join(' ');
  }, [selectedGame, level, useKey, keyPath, useIpQos, bypassBashrc]);

  // Tab 2: Crypto Workbench
  const [cryptoMode, setCryptoMode] = useState<CryptoMode>('base64');
  const [cryptoInput, setCryptoInput] = useState('S1JZUFRPTklTR1JFQVQ=');
  const [caesarShift, setCaesarShift] = useState<number>(13);
  const [showAllRotations, setShowAllRotations] = useState(false);
  const [vigenereKey, setVigenereKey] = useState('GOLD');
  const [vigenereDecrypt, setVigenereDecrypt] = useState(true);
  const [base64Encode, setBase64Encode] = useState(false);
  const [hexEncode, setHexEncode] = useState(false);

  const cryptoOutput = useMemo(() => {
    switch (cryptoMode) {
      case 'base64':
        return base64Encode ? encodeBase64Utf8(cryptoInput) : decodeBase64Utf8(cryptoInput);
      case 'caesar':
        return shiftCaesar(cryptoInput, caesarShift);
      case 'vigenere':
        return applyVigenere(cryptoInput, vigenereKey, vigenereDecrypt);
      case 'hex':
        return hexEncode ? textToHex(cryptoInput) : hexToText(cryptoInput);
      default:
        return '';
    }
  }, [cryptoMode, cryptoInput, base64Encode, caesarShift, vigenereKey, vigenereDecrypt, hexEncode]);

  const frequencyStats = useMemo(() => {
    const counts: Record<string, number> = {};
    let total = 0;
    for (const ch of cryptoInput.toUpperCase()) {
      if (ch >= 'A' && ch <= 'Z') {
        counts[ch] = (counts[ch] ?? 0) + 1;
        total++;
      }
    }
    const items = Object.entries(counts)
      .map(([letter, count]) => ({
        letter,
        count,
        pct: total > 0 ? (count / total) * 100 : 0,
      }))
      .sort((a, b) => b.count - a.count);
    return { total, items };
  }, [cryptoInput]);

  // Tab 3: Cheatsheet
  const [cmdFilter, setCmdFilter] = useState<'Todos' | CheatSheetEntry['category']>('Todos');
  const [cmdSearch, setCmdSearch] = useState('');

  const filteredCommands = useMemo(() => {
    const q = cmdSearch.trim().toLowerCase();
    return OTW_CHEATSHEET.filter((entry) => {
      if (cmdFilter !== 'Todos' && entry.category !== cmdFilter) return false;
      if (!q) return true;
      return (
        entry.command.toLowerCase().includes(q) ||
        entry.syntax.toLowerCase().includes(q) ||
        entry.description.toLowerCase().includes(q) ||
        entry.games.toLowerCase().includes(q)
      );
    });
  }, [cmdFilter, cmdSearch]);

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      window.setTimeout(() => setCopied((cur) => (cur === text ? null : cur)), 1800);
    } catch {
      setCopied(text);
    }
  };

  return (
    <div>
      <header className="lesson-cover" style={{ marginBottom: 24 }}>
        <div className="lesson-symbol" aria-hidden="true">
          <FlaskConical strokeWidth={1.35} />
        </div>
        <div className="top-meta">
          <span className="pill coral">Laboratório OverTheWire</span>
          <span className="pill">100% no navegador</span>
        </div>
        <h1 className="module-title">Bancada Prática & Cifras</h1>
        <p className="module-lead">
          Monte comandos SSH exatos sem errar a porta, decifre Base64/ROT13/Vigenère, analise frequência de letras (Krypton) e consulte os comandos essenciais em PT-BR.
        </p>
      </header>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 18 }}>
        <div className="tab-group" role="tablist" aria-label="Abas do laboratório">
          <button
            role="tab"
            aria-selected={tab === 'ssh'}
            className={`tab-btn ${tab === 'ssh' ? 'active' : ''}`}
            onClick={() => setTab('ssh')}
          >
            <Terminal size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
            Construtor SSH & Web
          </button>
          <button
            role="tab"
            aria-selected={tab === 'crypto'}
            className={`tab-btn ${tab === 'crypto' ? 'active' : ''}`}
            onClick={() => setTab('crypto')}
          >
            <KeyRound size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
            Bancada de Cifras
          </button>
          <button
            role="tab"
            aria-selected={tab === 'cheatsheet'}
            className={`tab-btn ${tab === 'cheatsheet' ? 'active' : ''}`}
            onClick={() => setTab('cheatsheet')}
          >
            <BookOpen size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
            Guia de Comandos
          </button>
        </div>

        <button className="btn" onClick={onBackToHub}>
          <ArrowLeft size={14} /> Voltar ao Explorador
        </button>
      </div>

      {tab === 'ssh' && (
        <section className="card">
          <h2 className="card-title">Construtor de Comando de Acesso</h2>
          <p className="sd11-intro">
            Cada wargame do OverTheWire usa uma porta SSH diferente (ou HTTP Basic Auth no Natas). Configure abaixo e copie o comando pronto:
          </p>

          <div className="grid-2">
            <div className="input-card">
              <label className="input-label" htmlFor="otw-lab-game">Wargame</label>
              <select
                id="otw-lab-game"
                className="num-input"
                value={gameId}
                onChange={(e) => {
                  setGameId(e.target.value);
                  setLevel(0);
                }}
              >
                {onlineGames.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name} ({g.port ? `porta ${g.port}` : 'HTTP'})
                  </option>
                ))}
              </select>
            </div>

            <div className="input-card">
              <label className="input-label" htmlFor="otw-lab-level">Nível (0 a {selectedGame.lastLevel})</label>
              <input
                id="otw-lab-level"
                type="number"
                min={0}
                max={selectedGame.lastLevel}
                value={level}
                onChange={(e) => {
                  const val = Math.max(0, Math.min(selectedGame.lastLevel, Number(e.target.value) || 0));
                  setLevel(val);
                }}
                className="num-input"
              />
            </div>
          </div>

          {selectedGame.id !== 'natas' && (
            <div className="sd11-check-grid" style={{ marginTop: 14 }}>
              <label className="sd11-check">
                <input type="checkbox" checked={useKey} onChange={(e) => setUseKey(e.target.checked)} />
                <span>Usar chave privada (-i)</span>
              </label>
              <label className="sd11-check">
                <input type="checkbox" checked={useIpQos} onChange={(e) => setUseIpQos(e.target.checked)} />
                <span>Fix VM NAT (IPQoS=throughput)</span>
              </label>
              <label className="sd11-check">
                <input type="checkbox" checked={bypassBashrc} onChange={(e) => setBypassBashrc(e.target.checked)} />
                <span>Pular .bashrc (-t /bin/sh)</span>
              </label>
            </div>
          )}

          {useKey && selectedGame.id !== 'natas' && (
            <div className="input-card" style={{ marginTop: 12 }}>
              <label className="input-label" htmlFor="otw-key-path">Caminho da chave privada</label>
              <input
                id="otw-key-path"
                className="num-input"
                value={keyPath}
                onChange={(e) => setKeyPath(e.target.value)}
                placeholder="sshkey.private"
              />
            </div>
          )}

          <div className="code-block" style={{ marginTop: 16 }}>
            <div className="code-header">
              <span>Comando gerado</span>
              <button
                type="button"
                className="btn"
                style={{ padding: '4px 10px', fontSize: 12 }}
                onClick={() => void copyText(generatedCmd)}
              >
                {copied === generatedCmd ? <Check size={13} /> : <Copy size={13} />}
                {copied === generatedCmd ? 'Copiado!' : 'Copiar'}
              </button>
            </div>
            <pre className="code-pre">{generatedCmd}</pre>
          </div>

          <div className="callout ok" style={{ marginBottom: 0 }}>
            <strong>Por que essas opções importam? </strong>
            A flag <code>-o IPQoS=throughput</code> corrige erros de <em>broken pipe</em> em VMs configuradas com NAT (dica oficial da página do Bandit). Já <code>-t /bin/sh</code> evita que um <code>.bashrc</code> modificado feche sua sessão ao conectar (Bandit 18→19).
          </div>
        </section>
      )}

      {tab === 'crypto' && (
        <section className="card">
          <h2 className="card-title">Bancada de Cifras & Encodings (Bandit e Krypton)</h2>
          <p className="sd11-intro">
            Tudo roda localmente no seu navegador. Teste decodificações do Bandit 10–13 e quebre cifras clássicas do Krypton 0–6.
          </p>

          <div className="tab-group" style={{ marginBottom: 14 }}>
            <button className={`tab-btn ${cryptoMode === 'base64' ? 'active' : ''}`} onClick={() => setCryptoMode('base64')}>Base64</button>
            <button className={`tab-btn ${cryptoMode === 'caesar' ? 'active' : ''}`} onClick={() => setCryptoMode('caesar')}>César / ROT13</button>
            <button className={`tab-btn ${cryptoMode === 'vigenere' ? 'active' : ''}`} onClick={() => setCryptoMode('vigenere')}>Vigenère</button>
            <button className={`tab-btn ${cryptoMode === 'hex' ? 'active' : ''}`} onClick={() => setCryptoMode('hex')}>Hex ↔ Texto</button>
            <button className={`tab-btn ${cryptoMode === 'freq' ? 'active' : ''}`} onClick={() => setCryptoMode('freq')}>Frequência (A–Z)</button>
          </div>

          <div className="sd11-chip-row" style={{ marginBottom: 12 }}>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setCryptoMode('base64');
                setBase64Encode(false);
                setCryptoInput('S1JZUFRPTklTR1JFQVQ=');
              }}
            >
              Exemplo Krypton 0 (Base64)
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setCryptoMode('caesar');
                setCaesarShift(13);
                setCryptoInput('Gur cnffjbeq vf va gur svyr');
              }}
            >
              Exemplo ROT13
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setCryptoMode('vigenere');
                setVigenereKey('GOLD');
                setVigenereDecrypt(true);
                setCryptoInput('VFZFK SOPKS ELTUL VGUCH KR');
              }}
            >
              Exemplo Krypton 4 (Vigenère)
            </button>
          </div>

          <div className="input-card">
            <label className="input-label" htmlFor="otw-crypto-input">Texto de entrada</label>
            <textarea
              id="otw-crypto-input"
              rows={3}
              className="num-input"
              value={cryptoInput}
              onChange={(e) => setCryptoInput(e.target.value)}
              placeholder="Cole o texto cifrado ou codificado aqui..."
            />
          </div>

          {cryptoMode === 'base64' && (
            <div className="sd11-chip-row" style={{ marginTop: 12 }}>
              <button className={`tab-btn ${!base64Encode ? 'active' : ''}`} onClick={() => setBase64Encode(false)}>Decodificar Base64 → Texto</button>
              <button className={`tab-btn ${base64Encode ? 'active' : ''}`} onClick={() => setBase64Encode(true)}>Codificar Texto → Base64</button>
            </div>
          )}

          {cryptoMode === 'hex' && (
            <div className="sd11-chip-row" style={{ marginTop: 12 }}>
              <button className={`tab-btn ${!hexEncode ? 'active' : ''}`} onClick={() => setHexEncode(false)}>Hexadecimal → Texto</button>
              <button className={`tab-btn ${hexEncode ? 'active' : ''}`} onClick={() => setHexEncode(true)}>Texto → Hexadecimal</button>
            </div>
          )}

          {cryptoMode === 'caesar' && (
            <div className="sub-card" style={{ marginTop: 12 }}>
              <div className="sd11-slider">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span>Deslocamento: <strong>+{caesarShift}</strong> {caesarShift === 13 ? '(ROT13)' : ''}</span>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => setShowAllRotations((v) => !v)}
                  >
                    {showAllRotations ? 'Ocultar todas as 26 rotações' : 'Testar todas as 26 rotações'}
                  </button>
                </div>
                <input
                  type="range"
                  min={0}
                  max={25}
                  value={caesarShift}
                  onChange={(e) => setCaesarShift(Number(e.target.value))}
                />
              </div>
            </div>
          )}

          {cryptoMode === 'vigenere' && (
            <div className="grid-2" style={{ marginTop: 12 }}>
              <div className="input-card">
                <label className="input-label" htmlFor="otw-vig-key">Chave alfabética (ex: GOLD)</label>
                <input
                  id="otw-vig-key"
                  className="num-input"
                  value={vigenereKey}
                  onChange={(e) => setVigenereKey(e.target.value)}
                />
              </div>
              <div className="input-card" style={{ justifyContent: 'center' }}>
                <span className="input-label">Operação</span>
                <div className="sd11-chip-row">
                  <button className={`tab-btn ${vigenereDecrypt ? 'active' : ''}`} onClick={() => setVigenereDecrypt(true)}>Decifrar</button>
                  <button className={`tab-btn ${!vigenereDecrypt ? 'active' : ''}`} onClick={() => setVigenereDecrypt(false)}>Cifrar</button>
                </div>
              </div>
            </div>
          )}

          {cryptoMode !== 'freq' ? (
            <div className="code-block" style={{ marginTop: 14 }}>
              <div className="code-header">
                <span>Resultado</span>
                <button
                  type="button"
                  className="btn"
                  style={{ padding: '4px 10px', fontSize: 12 }}
                  onClick={() => void copyText(cryptoOutput)}
                >
                  {copied === cryptoOutput ? <Check size={13} /> : <Copy size={13} />}
                  {copied === cryptoOutput ? 'Copiado!' : 'Copiar'}
                </button>
              </div>
              <pre className="code-pre" style={{ whiteSpace: 'pre-wrap' }}>{cryptoOutput || '—'}</pre>
            </div>
          ) : (
            <div className="grid-2" style={{ marginTop: 14 }}>
              <div className="sub-card">
                <div className="input-label" style={{ marginBottom: 8 }}>
                  Frequência na sua entrada ({frequencyStats.total} letras A–Z)
                </div>
                {frequencyStats.items.length === 0 ? (
                  <p className="sd11-hint">Cole um texto com letras A–Z para calcular as frequências.</p>
                ) : (
                  frequencyStats.items.slice(0, 12).map((item) => (
                    <div className="stat-bar-row" key={item.letter} style={{ margin: '8px 0' }}>
                      <div className="stat-bar-label" style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5 }}>
                        <span>{item.letter} ({item.count})</span>
                        <span>{item.pct.toFixed(1)}%</span>
                      </div>
                      <div className="stat-bar-track" style={{ height: 8 }}>
                        <div
                          className="stat-bar-fill"
                          style={{
                            width: `${Math.min(100, item.pct * 5)}%`,
                            background: 'var(--accent-blue)',
                          }}
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div className="sub-card">
                <div className="input-label" style={{ marginBottom: 8 }}>
                  Referência do Inglês Americano (Krypton 3–5)
                </div>
                {EN_FREQ.map((ref) => (
                  <div className="stat-bar-row" key={ref.letter} style={{ margin: '8px 0' }}>
                    <div className="stat-bar-label" style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5 }}>
                      <span>{ref.letter}</span>
                      <span>{ref.pct.toFixed(1)}%</span>
                    </div>
                    <div className="stat-bar-track" style={{ height: 8 }}>
                      <div
                        className="stat-bar-fill"
                        style={{
                          width: `${Math.min(100, ref.pct * 5)}%`,
                          background: 'var(--accent-green)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {cryptoMode === 'caesar' && showAllRotations && (
            <div className="sub-card" style={{ marginTop: 14 }}>
              <div className="input-label" style={{ marginBottom: 8 }}>Força bruta: todas as 26 rotações</div>
              <div className="otw-rotations-list">
                {Array.from({ length: 26 }, (_, s) => (
                  <div key={s} className="otw-rotation-row">
                    <code>+{String(s).padStart(2, '0')}</code>
                    <span>{shiftCaesar(cryptoInput, s)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {tab === 'cheatsheet' && (
        <section className="card">
          <h2 className="card-title">Guia Rápido de Comandos (PT-BR)</h2>
          <div className="otw-filter-bar" style={{ marginBottom: 14 }}>
            <div className="tab-group">
              {(['Todos', 'Arquivos & Busca', 'Texto & Encoding', 'Redes & SSH', 'Git', 'Binários & Reversa'] as const).map((cat) => (
                <button
                  key={cat}
                  className={`tab-btn ${cmdFilter === cat ? 'active' : ''}`}
                  onClick={() => setCmdFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <label className="otw-search-box">
              <Search size={15} aria-hidden="true" />
              <input
                type="search"
                value={cmdSearch}
                onChange={(e) => setCmdSearch(e.target.value)}
                placeholder="Filtrar comando (find, xxd, gdb...)"
                aria-label="Filtrar comandos"
              />
            </label>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Comando</th>
                  <th>Sintaxe útil</th>
                  <th>Para que serve</th>
                  <th>Onde aparece</th>
                </tr>
              </thead>
              <tbody>
                {filteredCommands.map((item) => (
                  <tr key={item.command}>
                    <td style={{ fontWeight: 600, color: 'var(--text)' }}>{item.command}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <code className="otw-cmd-chip">{item.syntax}</code>
                        <button
                          type="button"
                          className="hts-mod-link"
                          onClick={() => void copyText(item.syntax)}
                          title="Copiar sintaxe"
                        >
                          {copied === item.syntax ? 'OK' : 'Copiar'}
                        </button>
                      </div>
                    </td>
                    <td style={{ color: 'var(--reading-text, #dedbd3)' }}>{item.description}</td>
                    <td style={{ color: 'var(--text-muted)', fontSize: 12.5 }}>{item.games}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}

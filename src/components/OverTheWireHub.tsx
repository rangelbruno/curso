import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FlaskConical,
  Globe,
  HelpCircle,
  KeyRound,
  Search,
  Shield,
  Terminal,
} from 'lucide-react';
import {
  OTW_WARGAMES,
  type WargameCategory,
  type WargameInfo,
} from '../data/overTheWireData';

const LEVEL_PROGRESS_KEY = 'curso-otw-levels-v1';

type CategoryFilter = 'todos' | 'online' | WargameCategory;

const FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: 'todos', label: 'Todos (17)' },
  { id: 'online', label: 'Online (12)' },
  { id: 'iniciante', label: 'Iniciante' },
  { id: 'web', label: 'Web' },
  { id: 'cripto', label: 'Cripto' },
  { id: 'binarios', label: 'Binários' },
  { id: 'avancado', label: 'Avançado' },
  { id: 'arquivo', label: 'Offline / VMs' },
];

const SUGGESTED_PATH_IDS = [
  'bandit',
  'natas',
  'krypton',
  'leviathan',
  'narnia',
  'behemoth',
  'utumno',
  'maze',
  'vortex',
];

function getTotalPlayableLevels(game: WargameInfo): number {
  if (game.status === 'released') return 1;
  return game.lastLevel + 1;
}

function buildConnectionCommand(game: WargameInfo, level: number): string {
  if (game.id === 'natas') {
    return `http://natas${level}.natas.labs.overthewire.org`;
  }
  if (game.status === 'released') {
    if (game.id === 'kishi') return 'vagrant init StevenVanAcker/kishi && vagrant up';
    return `Consulte as instruções de VM em ${game.officialUrl}`;
  }
  const lvlInfo = game.levels?.find((l) => l.level === level);
  if (lvlInfo?.gitUser) {
    return `git clone ssh://${lvlInfo.gitUser}@${game.host}:${game.port}/home/${lvlInfo.gitUser}/repo`;
  }
  if (game.host && game.port) {
    const sshUser = game.specialNumbering && level === 0 ? `${game.id}1` : `${game.id}${level}`;
    return `ssh ${sshUser}@${game.host} -p ${game.port}`;
  }
  return game.officialUrl;
}

function buildLevelUrl(game: WargameInfo, level: number): string {
  if (game.status !== 'online' && game.status !== 'offline') return game.officialUrl;
  return `https://overthewire.org/wargames/${game.id}/${game.id}${level}.html`;
}

function getLevelDisplayLabel(game: WargameInfo, level: number): string {
  if (game.status === 'released') return 'VM / Desafio Local';
  if (game.specialNumbering) return `Nível ${level} → ${level + 1}`;
  if (level === 0) return 'Nível 0 (Acesso)';
  return `Nível ${level - 1} → ${level}`;
}

export function OverTheWireHubView({
  onOpenModule,
  onOpenLab,
}: {
  onOpenModule: (id: string) => void;
  onOpenLab: () => void;
}) {
  const [filter, setFilter] = useState<CategoryFilter>('todos');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>('bandit');
  const [selectedLevel, setSelectedLevel] = useState<number>(0);
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [solved, setSolved] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(LEVEL_PROGRESS_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LEVEL_PROGRESS_KEY, JSON.stringify(solved));
    } catch {
      // ignora erro de armazenamento local
    }
  }, [solved]);

  const selectedGame = useMemo(
    () => OTW_WARGAMES.find((g) => g.id === selectedId) ?? OTW_WARGAMES[0],
    [selectedId],
  );

  const filteredGames = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OTW_WARGAMES.filter((g) => {
      const matchesFilter =
        filter === 'todos'
          ? true
          : filter === 'online'
            ? g.status === 'online'
            : g.category === filter;
      if (!matchesFilter) return false;
      if (!q) return true;
      return (
        g.name.toLowerCase().includes(q) ||
        g.tagline.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        String(g.port ?? '').includes(q) ||
        g.topics.some((t) => t.toLowerCase().includes(q)) ||
        g.tools.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [filter, query]);

  const totalLevelsAll = useMemo(
    () => OTW_WARGAMES.filter((g) => g.status === 'online').reduce((acc, g) => acc + getTotalPlayableLevels(g), 0),
    [],
  );

  const solvedOnlineCount = useMemo(() => {
    let count = 0;
    for (const g of OTW_WARGAMES.filter((x) => x.status === 'online')) {
      const total = getTotalPlayableLevels(g);
      for (let i = 0; i < total; i++) {
        if (solved[`${g.id}:${i}`]) count++;
      }
    }
    return count;
  }, [solved]);

  const getGameSolvedCount = (game: WargameInfo) => {
    const total = getTotalPlayableLevels(game);
    let count = 0;
    for (let i = 0; i < total; i++) {
      if (solved[`${game.id}:${i}`]) count++;
    }
    return { count, total };
  };

  const selectGame = (id: string) => {
    setSelectedId(id);
    setSelectedLevel(0);
  };

  const toggleSolved = (gameId: string, level: number) => {
    const key = `${gameId}:${level}`;
    setSolved((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const copyCommand = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(cmd);
      window.setTimeout(() => setCopiedCmd((cur) => (cur === cmd ? null : cur)), 1800);
    } catch {
      setCopiedCmd(cmd);
    }
  };

  const connectionCommand = buildConnectionCommand(selectedGame, selectedLevel);
  const gameProgress = getGameSolvedCount(selectedGame);
  const gamePct = Math.round((gameProgress.count / gameProgress.total) * 100);

  return (
    <div>
      <header className="lesson-cover" style={{ marginBottom: 24 }}>
        <div className="lesson-symbol" aria-hidden="true">
          <Terminal strokeWidth={1.35} />
        </div>
        <div className="top-meta">
          <span className="pill coral">OverTheWire • PT-BR</span>
          <span className="pill">12 Jogos Online • 5 Arquivo/VMs</span>
          <span className="pill green">
            <CheckCircle2 size={13} /> {solvedOnlineCount}/{totalLevelsAll} níveis marcados
          </span>
        </div>
        <h1 className="module-title">Explorador de Wargames</h1>
        <p className="module-lead">
          Todo o catálogo do OverTheWire traduzido e organizado para o Português do Brasil:
          roteiro recomendado, portas SSH prontas para copiar, busca por tema e progresso salvo no seu navegador (sem spoilers ou senhas).
        </p>
      </header>

      {/* Roteiro visual recomendado */}
      <section className="card">
        <div className="otw-section-head">
          <div>
            <h2 className="card-title" style={{ marginBottom: 4 }}>
              <Shield size={18} /> Ordem Recomendada de Progressão
            </h2>
            <p className="sd11-intro" style={{ margin: 0 }}>
              Clique em qualquer wargame da trilha oficial para abrir os detalhes e gerar o comando de conexão.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button className="btn" onClick={() => onOpenModule('otw-01')}>
              <BookOpen size={15} /> Ler Guia Inicial
            </button>
            <button className="btn primary" onClick={onOpenLab}>
              <FlaskConical size={15} /> Abrir Laboratório & Cifras
            </button>
          </div>
        </div>

        <div className="otw-roadmap-strip" role="list" aria-label="Ordem sugerida de jogos">
          {SUGGESTED_PATH_IDS.map((id, idx) => {
            const game = OTW_WARGAMES.find((g) => g.id === id)!;
            const prog = getGameSolvedCount(game);
            const active = selectedGame.id === game.id;
            return (
              <button
                key={game.id}
                role="listitem"
                className={`otw-step-chip ${active ? 'active' : ''}`}
                onClick={() => selectGame(game.id)}
              >
                <span className="otw-step-num">{String(idx + 1).padStart(2, '0')}</span>
                <span className="otw-step-name">{game.name}</span>
                <span className="otw-step-meta">
                  {game.port ? `:${game.port}` : 'HTTP'} · {prog.count}/{prog.total}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Filtros e Busca */}
      <section className="card">
        <div className="otw-filter-bar">
          <div className="tab-group" role="tablist" aria-label="Filtrar wargames">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                className={`tab-btn ${filter === f.id ? 'active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <label className="otw-search-box">
            <Search size={15} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar jogo, porta (2220), comando (gdb, sqli)..."
              aria-label="Buscar wargame"
            />
          </label>
        </div>

        <div className="otw-games-grid">
          {filteredGames.map((game) => {
            const prog = getGameSolvedCount(game);
            const isSelected = selectedGame.id === game.id;
            return (
              <button
                key={game.id}
                className={`sub-card interactive otw-game-card ${isSelected ? 'selected' : ''}`}
                onClick={() => selectGame(game.id)}
              >
                <div className="otw-game-top">
                  <span className={`pill ${game.status === 'online' ? 'green' : ''}`}>
                    {game.status === 'online' ? 'Online' : game.status === 'offline' ? 'Offline' : 'VM/Arquivo'}
                  </span>
                  <span className="otw-port-badge">
                    {game.port ? `SSH :${game.port}` : game.httpPattern ? 'HTTP' : 'Local'}
                  </span>
                </div>
                <strong className="otw-game-name">{game.name}</strong>
                <span className="otw-game-tag">{game.tagline}</span>
                <div className="otw-game-foot">
                  <span>{game.categoryLabel}</span>
                  <span>
                    {prog.count}/{prog.total}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {filteredGames.length === 0 && (
          <p className="sd11-hint">Nenhum wargame encontrado para "{query}".</p>
        )}
      </section>

      {/* Painel Detalhado do Wargame Selecionado */}
      <section className="card otw-inspector" aria-live="polite">
        <div className="otw-inspector-head">
          <div>
            <div className="top-meta" style={{ marginBottom: 8 }}>
              <span className="pill coral">{selectedGame.categoryLabel}</span>
              <span className="pill">{selectedGame.difficultyLabel}</span>
              <span className="pill">{selectedGame.platform}</span>
              {selectedGame.authors && <span className="pill">Autores: {selectedGame.authors}</span>}
            </div>
            <h2 className="module-title" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', marginBottom: 6 }}>
              {selectedGame.name}
            </h2>
            <p className="sd11-intro" style={{ marginBottom: 0 }}>{selectedGame.summary}</p>
          </div>
          <a
            className="btn"
            href={selectedGame.officialUrl}
            target="_blank"
            rel="noreferrer"
          >
            <Globe size={15} /> Página oficial <ExternalLink size={13} />
          </a>
        </div>

        {/* Barra de conexão instantânea */}
        <div className="otw-connect-box">
          <div className="otw-connect-controls">
            <div>
              <span className="input-label">Acesso rápido por nível</span>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 6, flexWrap: 'wrap' }}>
                {selectedGame.status !== 'released' && (
                  <label className="otw-level-select">
                    <span>Nível:</span>
                    <select
                      className="num-input"
                      value={selectedLevel}
                      onChange={(e) => setSelectedLevel(Number(e.target.value))}
                    >
                      {Array.from({ length: selectedGame.lastLevel + 1 }, (_, i) => (
                        <option key={i} value={i}>
                          {i} ({getLevelDisplayLabel(selectedGame, i)})
                        </option>
                      ))}
                    </select>
                  </label>
                )}
                {selectedGame.initialUser && (
                  <span className="pill">
                    <KeyRound size={12} /> Início: {selectedGame.initialUser} / {selectedGame.initialPass}
                  </span>
                )}
                {selectedGame.dataDir && (
                  <span className="pill">Pasta: {selectedGame.dataDir}</span>
                )}
              </div>
            </div>
            <div className="otw-progress-mini">
              <span>Progresso em {selectedGame.name}: <strong>{gameProgress.count}/{gameProgress.total} ({gamePct}%)</strong></span>
              <div className="progress-track" style={{ marginTop: 6 }}>
                <div className="progress-fill" style={{ width: `${gamePct}%` }} />
              </div>
            </div>
          </div>

          <div className="code-block" style={{ marginBottom: 0 }}>
            <div className="code-header">
              <span>{selectedGame.id === 'natas' ? 'URL do nível' : 'Comando pronto para terminal'}</span>
              <button
                type="button"
                className="btn"
                style={{ padding: '4px 10px', fontSize: 12 }}
                onClick={() => void copyCommand(connectionCommand)}
              >
                {copiedCmd === connectionCommand ? <Check size={13} /> : <Copy size={13} />}
                {copiedCmd === connectionCommand ? 'Copiado!' : 'Copiar'}
              </button>
            </div>
            <pre className="code-pre">{connectionCommand}</pre>
          </div>
          {selectedGame.specialNumbering && (
            <p className="sd11-hint" style={{ marginTop: 8 }}>
              Nota de numeração ({selectedGame.name}): no site oficial, a página de nível <code>0</code> ensina como ir do Nível 0 para o Nível 1.
            </p>
          )}
        </div>

        {/* Tópicos e Ferramentas */}
        <div className="grid-2" style={{ marginTop: 16 }}>
          <div className="sub-card">
            <div className="input-label" style={{ marginBottom: 8 }}>O que você pratica</div>
            <ul className="otw-topic-list">
              {selectedGame.topics.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="sub-card">
            <div className="input-label" style={{ marginBottom: 8 }}>Ferramentas principais</div>
            <div className="otw-tool-tags">
              {selectedGame.tools.map((tool) => (
                <span className="pill" key={tool}>{tool}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Lista interativa de níveis */}
        <div style={{ marginTop: 22 }}>
          <h3 className="sd11-h3" style={{ marginTop: 0 }}>
            {selectedGame.levels
              ? `Guia de Níveis em PT-BR (${selectedGame.levels.length} etapas)`
              : `Mapa e Progresso de Níveis (${gameProgress.total} ${selectedGame.status === 'released' ? 'item' : 'níveis'})`}
          </h3>

          {selectedGame.levels ? (
            <div className="otw-levels-list">
              {selectedGame.levels.map((lvl) => {
                const isDone = Boolean(solved[`${selectedGame.id}:${lvl.level}`]);
                const hintKey = `${selectedGame.id}:${lvl.level}`;
                const hintOpen = Boolean(openHints[hintKey]);
                const cmd = buildConnectionCommand(selectedGame, lvl.level);
                return (
                  <div
                    key={lvl.level}
                    className={`sub-card otw-level-row ${isDone ? 'is-done' : ''}`}
                  >
                    <div className="otw-level-main">
                      <label className="otw-level-check">
                        <input
                          type="checkbox"
                          checked={isDone}
                          onChange={() => toggleSolved(selectedGame.id, lvl.level)}
                        />
                        <span className="nav-num">{String(lvl.level).padStart(2, '0')}</span>
                      </label>
                      <div className="otw-level-body">
                        <div className="otw-level-title-row">
                          <strong>{lvl.title}</strong>
                          <span className="otw-level-badge">{getLevelDisplayLabel(selectedGame, lvl.level)}</span>
                        </div>
                        <p className="otw-level-goal">{lvl.goal}</p>
                        {lvl.commands && lvl.commands.length > 0 && (
                          <div className="otw-tool-tags" style={{ marginTop: 8 }}>
                            {lvl.commands.map((c) => (
                              <code key={c} className="otw-cmd-chip">{c}</code>
                            ))}
                          </div>
                        )}
                        {hintOpen && (
                          <div className="callout ok" style={{ margin: '10px 0 0', padding: '10px 12px' }}>
                            <strong>Dica conceitual: </strong>{lvl.hint}
                          </div>
                        )}
                      </div>
                      <div className="otw-level-actions">
                        <button
                          type="button"
                          className="btn"
                          onClick={() => setOpenHints((p) => ({ ...p, [hintKey]: !p[hintKey] }))}
                          title="Mostrar dica conceitual (sem senha)"
                        >
                          <HelpCircle size={14} /> {hintOpen ? 'Ocultar dica' : 'Dica'}
                        </button>
                        <button
                          type="button"
                          className="btn"
                          onClick={() => {
                            setSelectedLevel(lvl.level);
                            void copyCommand(cmd);
                          }}
                          title="Copiar comando SSH/Git"
                        >
                          {copiedCmd === cmd ? <Check size={14} /> : <Copy size={14} />}
                          {copiedCmd === cmd ? 'Copiado' : 'SSH'}
                        </button>
                        <a
                          className="btn"
                          href={buildLevelUrl(selectedGame, lvl.level)}
                          target="_blank"
                          rel="noreferrer"
                          title="Abrir página oficial no OverTheWire"
                        >
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div>
              {selectedGame.status === 'online' && (
                <p className="sd11-hint" style={{ marginBottom: 12 }}>
                  {selectedGame.id === 'natas'
                    ? 'Cada botão seleciona a URL Basic Auth do nível; marque os níveis que você já venceu:'
                    : 'Estes jogos não revelam dicas por nível no site oficial — clique para gerar o SSH do nível e marque os concluídos:'}
                </p>
              )}
              <div className="otw-level-grid-compact">
                {Array.from({ length: gameProgress.total }, (_, idx) => {
                  const isDone = Boolean(solved[`${selectedGame.id}:${idx}`]);
                  const isCurrent = selectedLevel === idx;
                  return (
                    <div key={idx} className={`otw-compact-tile ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''}`}>
                      <label className="otw-compact-check">
                        <input
                          type="checkbox"
                          checked={isDone}
                          onChange={() => toggleSolved(selectedGame.id, idx)}
                          aria-label={`Marcar nível ${idx} como concluído`}
                        />
                        <span>{isDone ? 'Concluído' : 'Pendente'}</span>
                      </label>
                      <button
                        type="button"
                        className="otw-compact-btn"
                        onClick={() => setSelectedLevel(idx)}
                      >
                        <strong>{selectedGame.status === 'released' ? selectedGame.name : `Nível ${idx}`}</strong>
                        <small>{getLevelDisplayLabel(selectedGame, idx)}</small>
                      </button>
                      <a
                        href={buildLevelUrl(selectedGame, idx)}
                        target="_blank"
                        rel="noreferrer"
                        className="otw-compact-link"
                        title="Abrir página oficial"
                        aria-label={`Abrir nível ${idx} no OverTheWire`}
                      >
                        <ExternalLink size={13} />
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Layers,
  Search,
} from 'lucide-react';
import { SDN_CHAPTERS } from '../data/sdNotesCatalog';

export function SDNotesExplorerView() {
  const [selectedNum, setSelectedNum] = useState<string>('01');
  const [groupFilter, setGroupFilter] = useState<string>('Todos');
  const [query, setQuery] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [studied, setStudied] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('curso-sdn-chapters-studied');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const groups = useMemo(
    () => ['Todos', ...Array.from(new Set(SDN_CHAPTERS.map((c) => c.group)))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SDN_CHAPTERS.filter((c) => {
      if (groupFilter !== 'Todos' && c.group !== groupFilter) return false;
      if (q && !`${c.number} ${c.title} ${c.summary} ${c.group}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [groupFilter, query]);

  const currentIdx = SDN_CHAPTERS.findIndex((c) => c.number === selectedNum);
  const current = currentIdx >= 0 ? SDN_CHAPTERS[currentIdx] : SDN_CHAPTERS[0];
  const studiedCount = SDN_CHAPTERS.filter((c) => studied[c.number]).length;

  const toggleStudied = (num: string) => {
    const next = { ...studied, [num]: !studied[num] };
    setStudied(next);
    try {
      localStorage.setItem('curso-sdn-chapters-studied', JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const copyApi = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <div className="top-meta">
        <span className="pill coral">
          <Layers size={13} /> Explorador de Casos (Vol. 1 & 2)
        </span>
        <span className="pill green">
          <CheckCircle2 size={13} /> {studiedCount}/{SDN_CHAPTERS.length} capítulos estudados
        </span>
      </div>

      <h1 className="module-title">Explorador dos 28 Capítulos Práticos</h1>
      <p className="module-lead">
        Baseado em <em>liquidslr/system-design-notes</em>: selecione qualquer um dos 28 capítulos para revisar
        requisitos, estimativas, APIs/schemas, deep dives e diagramas arquiteturais.
      </p>

      <div className="card">
        <div className="grid-2" style={{ marginBottom: 12 }}>
          <label className="input-card">
            <span className="input-label">
              <Search size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Filtrar capítulos
            </span>
            <input
              type="text"
              placeholder="Ex.: Kafka, Snowflake, Wallet, Stock Exchange..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="num-input"
            />
          </label>
          <label className="input-card">
            <span className="input-label">Grupo / Volume</span>
            <select
              value={groupFilter}
              onChange={(e) => setGroupFilter(e.target.value)}
              className="num-input"
            >
              {groups.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="sdn-chip-grid">
          {filtered.map((ch) => {
            const active = ch.number === current.number;
            const done = Boolean(studied[ch.number]);
            return (
              <button
                key={ch.number}
                className={`sdn-chip ${active ? 'active' : ''}`}
                onClick={() => setSelectedNum(ch.number)}
              >
                <span className="nav-num" style={{ marginTop: 0 }}>
                  {ch.number}
                </span>
                <span style={{ flex: 1, textAlign: 'left', lineHeight: 1.25 }}>{ch.title}</span>
                {done && <CheckCircle2 size={14} color="var(--accent-green)" style={{ flexShrink: 0 }} />}
              </button>
            );
          })}
        </div>
      </div>

      <article className="card" style={{ borderColor: 'var(--border-strong)' }}>
        <div className="top-meta">
          <span className="pill coral">Capítulo {current.number}</span>
          <span className="pill">{current.group}</span>
          {studied[current.number] && (
            <span className="pill green">
              <CheckCircle2 size={13} /> Estudado
            </span>
          )}
        </div>

        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 32, fontWeight: 400, margin: '6px 0 8px' }}>
          {current.title}
        </h2>
        <p style={{ color: 'var(--reading-text, #dedbd3)', marginTop: 0 }}>{current.summary}</p>

        {current.diagram && (
          <div style={{ margin: '16px 0' }}>
            <div className="diagram-frame">
              <img
                src={current.diagram}
                alt={`Diagrama arquitetural — Capítulo ${current.number}: ${current.title}`}
                className="diagram-img"
                loading="lazy"
              />
            </div>
          </div>
        )}

        <div className="grid-2" style={{ marginTop: 14 }}>
          <div className="sub-card">
            <div className="input-label" style={{ marginBottom: 8 }}>
              Requisitos & Escopo
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--reading-text, #e6e3db)', fontSize: 14 }}>
              {current.requirements.map((r) => (
                <li key={r} style={{ marginBottom: 4 }}>
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div className="sub-card">
            <div className="input-label" style={{ marginBottom: 8 }}>
              Back-of-the-Envelope
            </div>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--reading-text, #e6e3db)' }}>{current.estimation}</p>
          </div>
        </div>

        <div className="code-block" style={{ marginTop: 16 }}>
          <div className="code-header">
            <span>APIs, Fluxo & Modelo de Dados</span>
            <button
              className="btn"
              style={{ padding: '4px 10px', fontSize: 12 }}
              onClick={() => copyApi(current.apiAndSchema)}
            >
              {copied ? (
                <>
                  <Check size={13} color="var(--accent-green)" /> Copiado
                </>
              ) : (
                <>
                  <Copy size={13} /> Copiar
                </>
              )}
            </button>
          </div>
          <pre className="code-pre">{current.apiAndSchema}</pre>
        </div>

        <div className="sub-card" style={{ marginTop: 14 }}>
          <div className="input-label" style={{ marginBottom: 8 }}>
            Deep Dives & Decisões Críticas
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--reading-text, #e6e3db)', fontSize: 14 }}>
            {current.deepDives.map((d) => (
              <li key={d} style={{ marginBottom: 4 }}>
                {d}
              </li>
            ))}
          </ul>
        </div>

        {current.references.length > 0 && (
          <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <span className="input-label" style={{ marginRight: 4 }}>
              Leituras & Papers:
            </span>
            {current.references.map((ref) => (
              <a
                key={ref.url}
                href={ref.url}
                target="_blank"
                rel="noreferrer"
                className="btn"
                style={{ padding: '5px 11px', fontSize: 12.5, textDecoration: 'none' }}
              >
                {ref.label} <ExternalLink size={12} />
              </a>
            ))}
          </div>
        )}

        <div className="footer-nav" style={{ marginTop: 24, paddingTop: 16 }}>
          <div style={{ display: 'flex', gap: 10 }}>
            {currentIdx > 0 && (
              <button
                className="btn"
                onClick={() => setSelectedNum(SDN_CHAPTERS[currentIdx - 1].number)}
              >
                <ArrowLeft size={15} /> Cap. {SDN_CHAPTERS[currentIdx - 1].number}
              </button>
            )}
            <button
              className={`btn ${studied[current.number] ? 'success' : ''}`}
              onClick={() => toggleStudied(current.number)}
            >
              <CheckCircle2 size={15} />
              {studied[current.number] ? 'Estudado' : 'Marcar como estudado'}
            </button>
          </div>
          {currentIdx < SDN_CHAPTERS.length - 1 && (
            <button
              className="btn primary"
              onClick={() => setSelectedNum(SDN_CHAPTERS[currentIdx + 1].number)}
            >
              Cap. {SDN_CHAPTERS[currentIdx + 1].number} <ArrowRight size={15} />
            </button>
          )}
        </div>
      </article>
    </div>
  );
}

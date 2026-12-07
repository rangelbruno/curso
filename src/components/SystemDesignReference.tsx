import { useMemo, useState } from 'react';
import { BookOpen, CalendarDays, CheckCircle2, ExternalLink, Layers, Search } from 'lucide-react';
import {
  SD_GLOSSARY,
  SD_NUMBERS_CHEATSHEET,
  SD_PROBLEMS,
  SD_STUDY_PLANS,
  type ProblemDifficulty,
} from '../data/systemDesignCatalog';

export function ProblemsCatalogView() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Todas');
  const [difficulty, setDifficulty] = useState<'Todas' | ProblemDifficulty>('Todas');
  const [practiced, setPracticed] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('curso-sd-problems-practiced');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const categories = useMemo(
    () => ['Todas', ...Array.from(new Set(SD_PROBLEMS.map((p) => p.category)))],
    []
  );

  const togglePracticed = (id: string) => {
    const next = { ...practiced, [id]: !practiced[id] };
    setPracticed(next);
    try {
      localStorage.setItem('curso-sd-problems-practiced', JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SD_PROBLEMS.filter((p) => {
      if (category !== 'Todas' && p.category !== category) return false;
      if (difficulty !== 'Todas' && p.difficulty !== difficulty) return false;
      if (q && !`${p.title} ${p.whyRead} ${p.category}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [search, category, difficulty]);

  const practicedCount = SD_PROBLEMS.filter((p) => practiced[p.id]).length;

  const diffColor = (d: ProblemDifficulty) => {
    if (d === 'Fácil') return 'var(--accent-green)';
    if (d === 'Médio') return 'var(--accent-amber)';
    return 'var(--accent-coral)';
  };

  return (
    <div>
      <div className="top-meta">
        <span className="pill coral">
          <Layers size={13} /> Catálogo Prático
        </span>
        <span className="pill green">
          <CheckCircle2 size={13} /> {practicedCount}/{SD_PROBLEMS.length} praticados
        </span>
      </div>

      <h1 className="module-title">76 Problemas de System Design</h1>
      <p className="module-lead">
        Todos os problemas da Parte VII do <em>One-stop System Design Resource</em> organizados em 11 domínios.
        Filtre por categoria ou nível, marque os que você já desenhou e abra os guias completos no Engineering Atlas.
      </p>

      <div className="card">
        <div className="grid-3" style={{ alignItems: 'end' }}>
          <label className="input-card">
            <span className="input-label">
              <Search size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Buscar problema
            </span>
            <input
              type="text"
              placeholder="Ex.: Uber, Kafka, RAG, Stripe..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="num-input"
            />
          </label>
          <label className="input-card">
            <span className="input-label">Categoria</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="num-input"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="input-card">
            <span className="input-label">Dificuldade</span>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as 'Todas' | ProblemDifficulty)}
              className="num-input"
            >
              <option value="Todas">Todas</option>
              <option value="Fácil">Fácil</option>
              <option value="Médio">Médio</option>
              <option value="Difícil">Difícil</option>
            </select>
          </label>
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-dim)', marginTop: 12 }}>
          Exibindo {filtered.length} de {SD_PROBLEMS.length} problemas
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map((item) => {
          const done = Boolean(practiced[item.id]);
          return (
            <div
              key={item.id}
              className="card"
              style={{
                margin: 0,
                borderColor: done ? 'rgba(74, 222, 128, 0.35)' : undefined,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 12,
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ flex: 1, minWidth: 240 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                    <span className="pill">{item.category}</span>
                    <span
                      className="pill"
                      style={{ color: diffColor(item.difficulty), borderColor: diffColor(item.difficulty) }}
                    >
                      {item.difficulty}
                    </span>
                  </div>
                  <h3 style={{ margin: '0 0 6px', fontSize: 18 }}>{item.title}</h3>
                  <p style={{ margin: 0, fontSize: 14.5, color: 'var(--text-muted)' }}>{item.whyRead}</p>
                </div>

                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <button
                    className={`btn ${done ? 'success' : ''}`}
                    onClick={() => togglePracticed(item.id)}
                  >
                    <CheckCircle2 size={15} />
                    {done ? 'Praticado' : 'Marcar praticado'}
                  </button>
                  {item.solutionUrl && (
                    <a
                      href={item.solutionUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn"
                      style={{ textDecoration: 'none' }}
                    >
                      Solução <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function StudyReferenceView() {
  const [tab, setTab] = useState<'plans' | 'numbers' | 'glossary'>('plans');
  const [selectedPlan, setSelectedPlan] = useState<string>('6-weeks');
  const [glossaryQuery, setGlossaryQuery] = useState('');

  const activePlan = SD_STUDY_PLANS.find((p) => p.id === selectedPlan) ?? SD_STUDY_PLANS[0];

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return SD_GLOSSARY;
    return SD_GLOSSARY.filter((g) =>
      `${g.term} ${g.meaning} ${g.chapter}`.toLowerCase().includes(q)
    );
  }, [glossaryQuery]);

  return (
    <div>
      <div className="top-meta">
        <span className="pill green">
          <BookOpen size={13} /> Guia de Consulta & Planos
        </span>
      </div>

      <h1 className="module-title">Planos de Estudo, Números & Glossário</h1>
      <p className="module-lead">
        Material de referência rápida do <em>One-stop System Design Resource</em> (Engineering Atlas · CC BY-NC-SA 4.0)
        traduzido para consulta durante estudos e simulados.
      </p>

      <div className="tab-group" style={{ marginBottom: 20 }}>
        <button
          className={`tab-btn ${tab === 'plans' ? 'active' : ''}`}
          onClick={() => setTab('plans')}
        >
          Planos de Estudo (2 / 6 / 12 sem.)
        </button>
        <button
          className={`tab-btn ${tab === 'numbers' ? 'active' : ''}`}
          onClick={() => setTab('numbers')}
        >
          Apêndice: Números para Saber
        </button>
        <button
          className={`tab-btn ${tab === 'glossary' ? 'active' : ''}`}
          onClick={() => setTab('glossary')}
        >
          Glossário ({SD_GLOSSARY.length} termos)
        </button>
      </div>

      {tab === 'plans' && (
        <div>
          <div className="card">
            <div className="card-title">
              <CalendarDays size={18} color="var(--accent-coral)" />
              Escolha seu ritmo de preparação
            </div>
            <div className="tab-group" style={{ marginBottom: 16 }}>
              {SD_STUDY_PLANS.map((plan) => (
                <button
                  key={plan.id}
                  className={`tab-btn ${selectedPlan === plan.id ? 'active' : ''}`}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  {plan.title}
                </button>
              ))}
            </div>
            <p style={{ color: 'var(--text-muted)', marginTop: 0 }}>{activePlan.subtitle}</p>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Período</th>
                    <th>Leitura recomendada</th>
                    <th>Prática</th>
                  </tr>
                </thead>
                <tbody>
                  {activePlan.weeks.map((w) => (
                    <tr key={w.week}>
                      <td style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>{w.week}</td>
                      <td style={{ color: 'var(--reading-text, #dedbd3)' }}>{w.read}</td>
                      <td style={{ color: 'var(--accent-green)' }}>{w.practise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginTop: 0 }}>Trilhas por Perfil de Experiência</h3>
            <div className="grid-2">
              <div className="sub-card">
                <div style={{ fontWeight: 600, color: 'var(--accent-green)' }}>Iniciante em Backend</div>
                <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 0 }}>
                  Partes I, II, III e VI em ordem, seguidas de problemas Fáceis e Médios no Catálogo.
                </p>
              </div>
              <div className="sub-card">
                <div style={{ fontWeight: 600, color: 'var(--accent-blue)' }}>Experiente, mas Enferrujado</div>
                <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 0 }}>
                  Partes II, IV e V, depois problemas Médios e Difíceis focando em falhas e escala.
                </p>
              </div>
              <div className="sub-card">
                <div style={{ fontWeight: 600, color: 'var(--accent-amber)' }}>Entrevista Próxima</div>
                <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 0 }}>
                  Partes II, III e VIII (framework de 6 passos) + os 10 problemas fundamentais cronometrados.
                </p>
              </div>
              <div className="sub-card">
                <div style={{ fontWeight: 600, color: 'var(--accent-coral)' }}>Foco em Sistemas Distribuídos</div>
                <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 0 }}>
                  Partes IV e V completas (ênfase no Cap. 34: B-Tree vs LSM, Bloom Filters e Consenso).
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'numbers' && (
        <div>
          <div className="card">
            <h3 style={{ marginTop: 0 }}>Latências de Referência (Ordens de Grandeza)</h3>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 0 }}>
              Memória RAM é ~1.000× mais rápida que um round-trip no mesmo datacenter, e um round-trip
              intercontinental é ~300× mais lento que dentro do datacenter.
            </p>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Operação</th>
                    <th>Tempo aproximado</th>
                  </tr>
                </thead>
                <tbody>
                  {SD_NUMBERS_CHEATSHEET.latencies.map((row) => (
                    <tr key={row.op}>
                      <td style={{ color: 'var(--reading-text, #dedbd3)' }}>{row.op}</td>
                      <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-blue)' }}>{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid-2">
            <div className="card" style={{ margin: 0 }}>
              <h3 style={{ marginTop: 0 }}>Vazão Típica por Nó</h3>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Componente</th>
                      <th>Capacidade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SD_NUMBERS_CHEATSHEET.throughput.map((r) => (
                      <tr key={r.component}>
                        <td style={{ color: 'var(--reading-text, #dedbd3)' }}>{r.component}</td>
                        <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-green)' }}>{r.capacity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="card" style={{ margin: 0 }}>
              <h3 style={{ marginTop: 0 }}>Tamanhos & Potências de 2</h3>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Item / Potência</th>
                      <th>Referência</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SD_NUMBERS_CHEATSHEET.powersOfTwo.map((p) => (
                      <tr key={p.power}>
                        <td style={{ fontFamily: 'var(--font-mono)' }}>{p.power} ({p.name})</td>
                        <td style={{ color: 'var(--reading-text, #dedbd3)' }}>{p.exact} (~{p.approx})</td>
                      </tr>
                    ))}
                    {SD_NUMBERS_CHEATSHEET.sizes.map((s) => (
                      <tr key={s.item}>
                        <td style={{ color: 'var(--reading-text, #dedbd3)' }}>{s.item}</td>
                        <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-amber)' }}>{s.size}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'glossary' && (
        <div className="card">
          <div style={{ marginBottom: 14 }}>
            <input
              type="text"
              placeholder="Filtrar termo no glossário (ex.: Raft, Quorum, Saga, LSM)..."
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              className="num-input"
              style={{ width: '100%' }}
            />
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Termo</th>
                  <th>Significado</th>
                  <th>Capítulo</th>
                </tr>
              </thead>
              <tbody>
                {filteredGlossary.map((g) => (
                  <tr key={g.term}>
                    <td style={{ fontWeight: 600, color: 'var(--accent-coral)', whiteSpace: 'nowrap' }}>{g.term}</td>
                    <td style={{ color: 'var(--reading-text, #dedbd3)' }}>{g.meaning}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', whiteSpace: 'nowrap' }}>
                      {g.chapter}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

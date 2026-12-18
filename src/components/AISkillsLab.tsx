import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BarChart3,
  BookOpen,
  Check,
  CheckSquare,
  Copy,
  ExternalLink,
  FlaskConical,
  Search,
  Square,
} from 'lucide-react';
import {
  AI_SKILLS_BENCHMARKS,
  AI_SKILLS_CHECKLIST,
  AI_SKILLS_COURSES,
  type PlaybookCourse,
} from '../data/aiSkillsData';

type LabTab = 'diagnostico' | 'cursos' | 'checklist';
type StepFilter = 'todos' | '01' | '02' | '03' | '04' | '05';
type AudienceFilter = 'todos' | PlaybookCourse['audience'];

interface BaselineDimension {
  id: string;
  step: string;
  label: string;
  question: string;
  lowHint: string;
  highHint: string;
}

const BASELINE_DIMENSIONS: BaselineDimension[] = [
  {
    id: 'goals',
    step: 'Passo 01 · Ambição',
    label: 'Alinhamento com metas de negócio',
    question: 'Nossas ambições com IA estão ligadas a objetivos concretos de negócio e têm patrocínio executivo?',
    lowHint: 'Sem metas ou sponsor definido',
    highHint: 'OKRs claros e buy-in da liderança',
  },
  {
    id: 'roles',
    step: 'Passo 01 · Priorização',
    label: 'Mapeamento de papéis e lacunas',
    question: 'Já sabemos quais equipes e funções são prioridade nº 1 e onde estão os maiores gargalos?',
    lowHint: 'Treinamento genérico igual para todos',
    highHint: 'Pesquisa aplicada e papéis priorizados',
  },
  {
    id: 'workflow',
    step: 'Passo 02 · Fluxo Diário',
    label: 'IA dentro das ferramentas atuais',
    question: 'Os times têm acesso à IA no e-mail, documentos, atendimento ou IDE com guias de boas práticas?',
    lowHint: 'Uso isolado fora do fluxo de trabalho',
    highHint: 'Pilotos e guias rodando no cotidiano',
  },
  {
    id: 'trust',
    step: 'Passo 03 · Confiança',
    label: 'Framework de IA Responsável e segurança',
    question: 'As pessoas sabem o que podem compartilhar com a IA e há governança clara para dados sensíveis?',
    lowHint: 'Incerteza ou shadow AI sem regras',
    highHint: 'Política clara, dados seguros e acessíveis',
  },
  {
    id: 'learning',
    step: 'Passo 04 · Flexibilidade',
    label: 'Formatos curtos (10 min) e prática hands-on',
    question: 'Oferecemos pílulas rápidas sob demanda e laboratórios práticos além de cursos longos?',
    lowHint: 'Só palestras ou cursos extensos teóricos',
    highHint: 'Mix de microlearning + hands-on',
  },
  {
    id: 'milestones',
    step: 'Passo 05 · Marcos',
    label: 'Reconhecimento, badges e certificações',
    question: 'Celebramos conquistas com badges, rankings saudáveis e incentivo a certificações?',
    lowHint: 'Sem visibilidade nem reconhecimento',
    highHint: 'Badges, gamificação e trilha de carreira',
  },
];

const STEP_FILTERS: { id: StepFilter; label: string }[] = [
  { id: 'todos', label: 'Todos os passos (10)' },
  { id: '01', label: '01 · Baseline' },
  { id: '02', label: '02 · Fluxo' },
  { id: '03', label: '03 · Confiança' },
  { id: '04', label: '04 · Flexível' },
  { id: '05', label: '05 · Marcos' },
];

const AUDIENCE_FILTERS: AudienceFilter[] = [
  'todos',
  'Liderança',
  'Negócios & Workspace',
  'Segurança & Governança',
  'Builders & Devs',
  'Dados & Analytics',
];

const CHECKLIST_STORAGE_KEY = 'curso-ai-skills-checklist';

export function AISkillsLabView({ onBackToModules }: { onBackToModules: () => void }) {
  const [tab, setTab] = useState<LabTab>('diagnostico');
  const [copied, setCopied] = useState(false);

  // Tab 1: Baseline Simulator
  const [teamName, setTeamName] = useState('Minha Organização / Squad');
  const [scores, setScores] = useState<Record<string, number>>({
    goals: 3,
    roles: 2,
    workflow: 3,
    trust: 2,
    learning: 2,
    milestones: 1,
  });

  // Tab 2: Course Catalog
  const [stepFilter, setStepFilter] = useState<StepFilter>('todos');
  const [audienceFilter, setAudienceFilter] = useState<AudienceFilter>('todos');
  const [courseQuery, setCourseQuery] = useState('');

  // Tab 3: Checklist
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const toggleChecklist = (id: string) => {
    const next = { ...checked, [id]: !checked[id] };
    setChecked(next);
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignora erro de armazenamento local
    }
  };

  const totalScore = Object.values(scores).reduce((sum, v) => sum + v, 0);
  const maxScore = BASELINE_DIMENSIONS.length * 5;
  const readinessPct = Math.round((totalScore / maxScore) * 100);

  const maturityTier = useMemo(() => {
    if (readinessPct < 40) {
      return {
        label: 'Estágio Inicial — Foco em Baseline & Confiança',
        tone: 'warn' as const,
        summary:
          'Antes de escalar ferramentas, alinhe o patrocínio executivo, rode a pesquisa de 4 perguntas e publique regras simples de uso seguro.',
      };
    }
    if (readinessPct < 75) {
      return {
        label: 'Em Tração — Foco em Fluxo Diário & Microlearning',
        tone: 'ok' as const,
        summary:
          'Já existe base inicial. Acelere vitórias rápidas levando IA ao Workspace/IDE e combinando sessões de 10 min com prática hands-on.',
      };
    }
    return {
      label: 'Força de Trabalho Pronta — Escala, Certificação & Melhoria Contínua',
      tone: 'ok' as const,
      summary:
        'Estrutura madura. Consolide o ritmo com trilhas de certificação (Generative AI Leader / Data Analytics), badges internos e medição contínua de ROI.',
      };
  }, [readinessPct]);

  const weakestDimensions = useMemo(() => {
    return [...BASELINE_DIMENSIONS]
      .sort((a, b) => (scores[a.id] ?? 0) - (scores[b.id] ?? 0))
      .slice(0, 2);
  }, [scores]);

  const actionPlanMarkdown = useMemo(() => {
    const dimLines = BASELINE_DIMENSIONS.map(
      (d) => `- **${d.label}** (${d.step}): ${scores[d.id]}/5`,
    ).join('\n');

    return `# Plano de Adoção de Habilidades em IA — ${teamName || 'Equipe'}
**Prontidão atual:** ${readinessPct}% (${maturityTier.label})

## Diagnóstico por pilar
${dimLines}

## Prioridades imediatas (menores notas)
1. **${weakestDimensions[0].label}** (${weakestDimensions[0].step}) — ${weakestDimensions[0].highHint}
2. **${weakestDimensions[1].label}** (${weakestDimensions[1].step}) — ${weakestDimensions[1].highHint}

## Roteiro 30 · 60 · 90 dias (Playbook Google Cloud)
- **Dias 1–30 (Passos 01 e 03):** Aplicar pesquisa diagnóstica em 4 perguntas, garantir buy-in executivo, definir métricas (tempo salvo/qualidade) e publicar diretrizes de IA Responsável e segurança de dados.
- **Dias 31–60 (Passos 02 e 04):** Ativar pilotos no fluxo diário (Workspace, suporte ou IDE), distribuir guias práticos e lançar pílulas de 10 min + oficinas hands-on no Google AI Studio.
- **Dias 61–90 (Passo 05):** Reconhecer entregas reais, criar quadro de skill badges/gamificação e apoiar trilhas de certificação (Generative AI Leader / Google Data Analytics).`;
  }, [teamName, readinessPct, maturityTier.label, scores, weakestDimensions]);

  const filteredCourses = useMemo(() => {
    const q = courseQuery.trim().toLowerCase();
    return AI_SKILLS_COURSES.filter((c) => {
      if (stepFilter !== 'todos' && c.stepNumber !== stepFilter) return false;
      if (audienceFilter !== 'todos' && c.audience !== audienceFilter) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.topics.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [stepFilter, audienceFilter, courseQuery]);

  const checklistDoneCount = AI_SKILLS_CHECKLIST.filter((i) => checked[i.id]).length;

  const copyPlan = async () => {
    try {
      await navigator.clipboard.writeText(actionPlanMarkdown);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
    }
  };

  return (
    <div>
      <header className="lesson-cover" style={{ marginBottom: 24 }}>
        <div className="lesson-symbol" aria-hidden="true">
          <FlaskConical strokeWidth={1.35} />
        </div>
        <div className="top-meta">
          <span className="pill coral">Laboratório Google Cloud · AI Skills Playbook</span>
          <span className="pill">Diagnóstico + 10 cursos + checklist</span>
        </div>
        <h1 className="module-title">Laboratório de Estratégia & Adoção em IA</h1>
        <p className="module-lead">
          Avalie a prontidão da sua equipe nos 5 passos do playbook, gere um plano de 30–60–90 dias copiável em Markdown, filtre os 10 cursos oficiais e acompanhe os 10 lembretes essenciais.
        </p>
      </header>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          flexWrap: 'wrap',
          marginBottom: 18,
        }}
      >
        <div className="tab-group" role="tablist" aria-label="Abas do laboratório AI Skills">
          <button
            role="tab"
            aria-selected={tab === 'diagnostico'}
            className={`tab-btn ${tab === 'diagnostico' ? 'active' : ''}`}
            onClick={() => setTab('diagnostico')}
          >
            <BarChart3 size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
            Diagnóstico & Plano 30-60-90
          </button>
          <button
            role="tab"
            aria-selected={tab === 'cursos'}
            className={`tab-btn ${tab === 'cursos' ? 'active' : ''}`}
            onClick={() => setTab('cursos')}
          >
            <BookOpen size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
            10 Cursos do Playbook
          </button>
          <button
            role="tab"
            aria-selected={tab === 'checklist'}
            className={`tab-btn ${tab === 'checklist' ? 'active' : ''}`}
            onClick={() => setTab('checklist')}
          >
            <Award size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
            Checklist & Benchmarks ({checklistDoneCount}/{AI_SKILLS_CHECKLIST.length})
          </button>
        </div>

        <button className="btn" onClick={onBackToModules}>
          <ArrowLeft size={14} /> Voltar aos Módulos
        </button>
      </div>

      {tab === 'diagnostico' && (
        <>
          <section className="card">
            <div className="otw-section-head">
              <div>
                <h2 className="card-title" style={{ marginBottom: 4 }}>
                  1. Autoavaliação de Prontidão (Baseline)
                </h2>
                <p className="sd11-intro" style={{ marginBottom: 0 }}>
                  Dê uma nota de 1 (inexistente) a 5 (maduro) para cada dimensão do playbook na sua organização.
                </p>
              </div>
              <div className="input-card" style={{ minWidth: 220, padding: '8px 12px' }}>
                <label className="input-label" htmlFor="ais-team-name">
                  Nome da equipe / empresa
                </label>
                <input
                  id="ais-team-name"
                  className="text-input"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Ex.: Engenharia / Atendimento"
                />
              </div>
            </div>

            <div className="grid-2" style={{ marginTop: 14 }}>
              {BASELINE_DIMENSIONS.map((dim) => {
                const value = scores[dim.id] ?? 3;
                return (
                  <div className="input-card" key={dim.id}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 8,
                        alignItems: 'baseline',
                      }}
                    >
                      <span className="otw-step-num">{dim.step}</span>
                      <strong style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                        {value}/5
                      </strong>
                    </div>
                    <label
                      htmlFor={`ais-dim-${dim.id}`}
                      style={{ fontWeight: 600, fontSize: 15, display: 'block', margin: '4px 0' }}
                    >
                      {dim.label}
                    </label>
                    <p style={{ margin: '0 0 10px', fontSize: 13, color: 'var(--text-muted)' }}>
                      {dim.question}
                    </p>
                    <input
                      id={`ais-dim-${dim.id}`}
                      type="range"
                      min={1}
                      max={5}
                      step={1}
                      value={value}
                      onChange={(e) =>
                        setScores((prev) => ({ ...prev, [dim.id]: Number(e.target.value) }))
                      }
                      style={{ width: '100%' }}
                    />
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: 11.5,
                        color: 'var(--text-dim)',
                        marginTop: 4,
                      }}
                    >
                      <span>1 · {dim.lowHint}</span>
                      <span>5 · {dim.highHint}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="card">
            <div className="otw-section-head">
              <div>
                <h2 className="card-title" style={{ marginBottom: 6 }}>
                  2. Resultado & Plano 30 · 60 · 90 dias
                </h2>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                  <span className="pill coral">Prontidão: {readinessPct}%</span>
                  <span className="pill">{maturityTier.label}</span>
                </div>
              </div>
              <button className="btn primary" onClick={() => void copyPlan()}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Plano copiado' : 'Copiar plano em Markdown'}
              </button>
            </div>

            <div className={`callout ${maturityTier.tone}`} style={{ marginTop: 12 }}>
              <strong>Diagnóstico: </strong>
              {maturityTier.summary} Priorize primeiro{' '}
              <strong>{weakestDimensions[0].label}</strong> ({scores[weakestDimensions[0].id]}/5) e{' '}
              <strong>{weakestDimensions[1].label}</strong> ({scores[weakestDimensions[1].id]}/5).
            </div>

            <pre className="code-pre" style={{ marginTop: 14, marginBottom: 0, whiteSpace: 'pre-wrap' }}>
              {actionPlanMarkdown}
            </pre>
          </section>
        </>
      )}

      {tab === 'cursos' && (
        <section className="card">
          <div className="otw-filter-bar">
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {STEP_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`btn ${stepFilter === f.id ? 'primary' : ''}`}
                  onClick={() => setStepFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <label className="otw-search-box">
              <Search size={15} />
              <input
                type="search"
                value={courseQuery}
                onChange={(e) => setCourseQuery(e.target.value)}
                placeholder="Buscar curso ou tópico (ex.: NotebookLM, AI Studio, Security)"
                aria-label="Buscar nos cursos do playbook"
              />
            </label>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
            {AUDIENCE_FILTERS.map((aud) => (
              <button
                key={aud}
                type="button"
                className={`btn ${audienceFilter === aud ? 'primary' : ''}`}
                onClick={() => setAudienceFilter(aud)}
                style={{ fontSize: 12.5, padding: '6px 10px' }}
              >
                {aud === 'todos' ? 'Todos os perfis' : aud}
              </button>
            ))}
          </div>

          <div className="grid-2">
            {filteredCourses.map((course) => (
              <article className="sub-card" key={course.id} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  <span className="pill coral">
                    Passo {course.stepNumber} · {course.stepTitle}
                  </span>
                  <span className="pill">{course.audience}</span>
                </div>

                <h3 style={{ margin: 0, fontSize: 16.5, lineHeight: 1.3 }}>{course.title}</h3>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--reading-text)' }}>
                  {course.description}
                </p>

                <div className="otw-tool-tags">
                  {course.topics.map((topic) => (
                    <span className="otw-cmd-chip" key={topic}>
                      {topic}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: 10,
                    borderTop: '1px solid var(--border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    flexWrap: 'wrap',
                  }}
                >
                  <small style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                    <strong>Resultado:</strong> {course.outcome}
                  </small>
                  <a
                    className="btn"
                    href={course.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ fontSize: 12.5, padding: '6px 10px' }}
                  >
                    Abrir curso <ExternalLink size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <p style={{ color: 'var(--text-muted)', margin: 0 }}>
              Nenhum curso encontrado para os filtros aplicados.
            </p>
          )}
        </section>
      )}

      {tab === 'checklist' && (
        <>
          <section className="card">
            <div className="otw-section-head">
              <div>
                <h2 className="card-title" style={{ marginBottom: 4 }}>
                  Os 10 Lembretes ("Remember to") dos 5 Passos
                </h2>
                <p className="sd11-intro" style={{ marginBottom: 0 }}>
                  Marque os itens já colocados em prática na sua organização (salvo automaticamente no navegador).
                </p>
              </div>
              <span className="pill green">
                {checklistDoneCount} de {AI_SKILLS_CHECKLIST.length} concluídos
              </span>
            </div>

            <div className="grid-2">
              {AI_SKILLS_CHECKLIST.map((item) => {
                const done = Boolean(checked[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="sub-card"
                    onClick={() => toggleChecklist(item.id)}
                    style={{
                      textAlign: 'left',
                      cursor: 'pointer',
                      borderColor: done ? 'var(--accent-green)' : undefined,
                      background: done ? 'var(--accent-green-soft)' : undefined,
                      display: 'flex',
                      gap: 12,
                      alignItems: 'flex-start',
                    }}
                  >
                    <span style={{ color: done ? 'var(--accent-green)' : 'var(--text-muted)', marginTop: 2 }}>
                      {done ? <CheckSquare size={18} /> : <Square size={18} />}
                    </span>
                    <div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--accent-coral)' }}>
                        Passo {item.step} · {item.keyword}
                      </div>
                      <strong style={{ display: 'block', fontSize: 14.5, margin: '2px 0 4px' }}>
                        {item.title}
                      </strong>
                      <span style={{ fontSize: 13.5, color: 'var(--reading-text)' }}>
                        {item.description}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="card">
            <h2 className="card-title">Números de Pesquisa Citados no Playbook</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Dado</th>
                    <th>Achado da pesquisa</th>
                    <th>Etapa</th>
                    <th>Implicação prática</th>
                  </tr>
                </thead>
                <tbody>
                  {AI_SKILLS_BENCHMARKS.map((b) => (
                    <tr key={b.stat + b.step}>
                      <td style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--accent-coral)' }}>
                        {b.stat}
                      </td>
                      <td>
                        <div>{b.label}</div>
                        <small style={{ color: 'var(--text-dim)' }}>{b.source}</small>
                      </td>
                      <td>{b.step}</td>
                      <td>{b.implication}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Copy,
  FlaskConical,
  Search,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import {
  LLM_GLOSSARY,
  LLM_PROMPT_TASKS,
  LLM_STRATEGIES,
  type LLMGlossaryItem,
} from '../data/googleLlmData';

type LabTab = 'prompts' | 'estrategias' | 'glossario';
type ShotMode = 'zero' | 'one' | 'few';
type GlossaryCategory = 'todos' | LLMGlossaryItem['category'];

interface ScenarioPreset {
  id: string;
  label: string;
  description: string;
  recommended: 'prompt-design' | 'prompt-tuning' | 'fine-tuning';
  reason: string;
}

const SCENARIOS: ScenarioPreset[] = [
  {
    id: 'proto',
    label: 'Protótipo rápido sem dataset rotulado',
    description: 'Quero validar se o LLM resume atas e classifica e-mails ainda hoje.',
    recommended: 'prompt-design',
    reason:
      'Sem dados rotulados e buscando validação imediata, comece com Prompt Design (Zero/Few-Shot) no Vertex AI Studio com custo zero de treinamento.',
  },
  {
    id: 'multi',
    label: '8 tarefas diferentes no mesmo servidor',
    description: 'Temos ~1.200 exemplos por tarefa e queremos economizar GPU e memória.',
    recommended: 'prompt-tuning',
    reason:
      'Prompt Tuning (PETM) mantém um único modelo base congelado em memória e troca apenas pequenos soft prompts por tarefa.',
  },
  {
    id: 'format',
    label: 'Reduzir tokens repetidos em alto volume',
    description: 'Nosso prompt Few-Shot tem 1.500 tokens fixos em milhões de chamadas/mês.',
    recommended: 'prompt-tuning',
    reason:
      'Com alguns milhares de exemplos, o Prompt Tuning internaliza o padrão nos tokens virtuais treináveis, reduzindo o tamanho do prompt enviado a cada chamada.',
  },
  {
    id: 'domain',
    label: 'Jargão científico/jurídico denso (25 mil exemplos)',
    description: 'Precisamos ensinar estilo e vocabulário muito distantes da web geral ou destilar para um modelo menor.',
    recommended: 'fine-tuning',
    reason:
      'Quando há dezenas de milhares de exemplos curados e necessidade de mudança profunda de estilo ou especialização extrema, o Fine-Tuning completo se justifica.',
  },
];

const GLOSSARY_FILTERS: { id: GlossaryCategory; label: string }[] = [
  { id: 'todos', label: 'Todos (12)' },
  { id: 'fundamentos', label: 'Fundamentos' },
  { id: 'prompting', label: 'Prompt Design' },
  { id: 'ajuste', label: 'Prompt Tuning & PETM' },
  { id: 'google-cloud', label: 'Google Cloud' },
];

export function GoogleLLMLabView({ onBackToModules }: { onBackToModules: () => void }) {
  const [tab, setTab] = useState<LabTab>('prompts');
  const [copied, setCopied] = useState<string | null>(null);

  // Tab 1: Prompt Workbench
  const [taskId, setTaskId] = useState<string>(LLM_PROMPT_TASKS[0].id);
  const [shotMode, setShotMode] = useState<ShotMode>('few');
  const [temperature, setTemperature] = useState<number>(0.2);
  const [topP, setTopP] = useState<number>(0.85);
  const [topK, setTopK] = useState<number>(40);

  const selectedTask =
    LLM_PROMPT_TASKS.find((t) => t.id === taskId) ?? LLM_PROMPT_TASKS[0];

  const activePrompt =
    shotMode === 'zero'
      ? selectedTask.zeroShotPrompt
      : shotMode === 'one'
        ? selectedTask.oneShotPrompt
        : selectedTask.fewShotPrompt;

  const isHighTemp = temperature >= 0.55;

  const simulatedOutput = useMemo(() => {
    if (shotMode === 'zero') {
      return isHighTemp
        ? selectedTask.outputs.zeroShotHighTemp
        : selectedTask.outputs.zeroShotLowTemp;
    }
    if (shotMode === 'one') {
      return selectedTask.outputs.oneShotLowTemp;
    }
    return isHighTemp
      ? selectedTask.outputs.fewShotHighTemp
      : selectedTask.outputs.fewShotLowTemp;
  }, [selectedTask, shotMode, isHighTemp]);

  const approxTokens = Math.max(12, Math.round(activePrompt.length / 4));

  const sdkSnippet = useMemo(() => {
    const escapedPrompt = activePrompt.replace(/"""/g, '\\"\\"\\"');
    return `from google import genai
from google.genai import types

client = genai.Client(vertexai=True, project="seu-projeto-gcp", location="us-central1")
response = client.models.generate_content(
    model="gemini-2.5-flash",
    contents="""${escapedPrompt}""",
    config=types.GenerateContentConfig(
        temperature=${temperature.toFixed(2)},
        top_p=${topP.toFixed(2)},
        top_k=${topK},
        max_output_tokens=256,
    ),
)
print(response.text)`;
  }, [activePrompt, temperature, topP, topK]);

  // Tab 2: Strategy Matcher
  const [scenarioId, setScenarioId] = useState<string>(SCENARIOS[0].id);
  const selectedScenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];

  // Tab 3: Glossary
  const [glossaryFilter, setGlossaryFilter] = useState<GlossaryCategory>('todos');
  const [glossaryQuery, setGlossaryQuery] = useState('');

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return LLM_GLOSSARY.filter((item) => {
      if (glossaryFilter !== 'todos' && item.category !== glossaryFilter) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.english.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q)
      );
    });
  }, [glossaryFilter, glossaryQuery]);

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      window.setTimeout(() => setCopied((cur) => (cur === key ? null : cur)), 1800);
    } catch {
      setCopied(key);
    }
  };

  return (
    <div>
      <header className="lesson-cover" style={{ marginBottom: 24 }}>
        <div className="lesson-symbol" aria-hidden="true">
          <FlaskConical strokeWidth={1.35} />
        </div>
        <div className="top-meta">
          <span className="pill coral">Laboratório Google Skills · Curso 539</span>
          <span className="pill">100% interativo em PT-BR</span>
        </div>
        <h1 className="module-title">Laboratório de Prompts & Ajuste</h1>
        <p className="module-lead">
          Experimente Zero-Shot, One-Shot e Few-Shot com variação de Temperature, Top-P e Top-K, compare estratégias de adaptação (Design × Prompt Tuning × Fine-Tuning) e revise o glossário completo.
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
        <div className="tab-group" role="tablist" aria-label="Abas do laboratório de LLMs">
          <button
            role="tab"
            aria-selected={tab === 'prompts'}
            className={`tab-btn ${tab === 'prompts' ? 'active' : ''}`}
            onClick={() => setTab('prompts')}
          >
            <Sparkles size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
            Bancada de Prompts
          </button>
          <button
            role="tab"
            aria-selected={tab === 'estrategias'}
            className={`tab-btn ${tab === 'estrategias' ? 'active' : ''}`}
            onClick={() => setTab('estrategias')}
          >
            <SlidersHorizontal size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
            Design × Tuning × Fine-Tuning
          </button>
          <button
            role="tab"
            aria-selected={tab === 'glossario'}
            className={`tab-btn ${tab === 'glossario' ? 'active' : ''}`}
            onClick={() => setTab('glossario')}
          >
            <BookOpen size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
            Glossário do Curso
          </button>
        </div>

        <button className="btn" onClick={onBackToModules}>
          <ArrowLeft size={14} /> Voltar aos Módulos
        </button>
      </div>

      {tab === 'prompts' && (
        <>
          <section className="card">
            <h2 className="card-title">1. Escolha a tarefa e a técnica de contexto</h2>
            <p className="sd11-intro">
              Compare na prática como adicionar exemplos (One-Shot / Few-Shot) e reduzir a temperatura estabiliza a resposta do modelo para uso em sistemas reais.
            </p>

            <div className="grid-2">
              <div className="input-card">
                <label className="input-label" htmlFor="llm-task-select">
                  Caso de uso
                </label>
                <select
                  id="llm-task-select"
                  className="select-input"
                  value={taskId}
                  onChange={(e) => setTaskId(e.target.value)}
                >
                  {LLM_PROMPT_TASKS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="input-card">
                <span className="input-label">Aprendizado em contexto</span>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
                  {(
                    [
                      ['zero', 'Zero-Shot (0 ex.)'],
                      ['one', 'One-Shot (1 ex.)'],
                      ['few', 'Few-Shot (2–3 ex.)'],
                    ] as const
                  ).map(([mode, label]) => (
                    <button
                      key={mode}
                      type="button"
                      className={`btn ${shotMode === mode ? 'primary' : ''}`}
                      onClick={() => setShotMode(mode)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid-3" style={{ marginTop: 14 }}>
              <div className="input-card">
                <label className="input-label" htmlFor="llm-temp">
                  Temperature: <strong>{temperature.toFixed(2)}</strong>
                </label>
                <input
                  id="llm-temp"
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
                <small style={{ color: 'var(--text-muted)' }}>
                  {temperature <= 0.25
                    ? 'Determinística (JSON, código, extração)'
                    : temperature <= 0.55
                      ? 'Equilibrada (resumos e chat)'
                      : 'Criativa (maior variação lexical)'}
                </small>
              </div>

              <div className="input-card">
                <label className="input-label" htmlFor="llm-topp">
                  Top-P (Nucleus): <strong>{topP.toFixed(2)}</strong>
                </label>
                <input
                  id="llm-topp"
                  type="range"
                  min={0.1}
                  max={1}
                  step={0.05}
                  value={topP}
                  onChange={(e) => setTopP(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
                <small style={{ color: 'var(--text-muted)' }}>
                  Soma acumulada de probabilidade considerada a cada token.
                </small>
              </div>

              <div className="input-card">
                <label className="input-label" htmlFor="llm-topk">
                  Top-K: <strong>{topK}</strong>
                </label>
                <input
                  id="llm-topk"
                  type="range"
                  min={1}
                  max={80}
                  step={1}
                  value={topK}
                  onChange={(e) => setTopK(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
                <small style={{ color: 'var(--text-muted)' }}>
                  Máximo de tokens candidatos por passo ({topK === 1 ? 'guloso / fixo' : 'amostragem'}).
                </small>
              </div>
            </div>
          </section>

          <section className="card">
            <div className="otw-section-head">
              <div>
                <h2 className="card-title" style={{ marginBottom: 4 }}>
                  2. Prompt enviado vs. Resposta simulada
                </h2>
                <span className="otw-port-badge">
                  ~{approxTokens} tokens de entrada • categoria: {selectedTask.category}
                </span>
              </div>
              <button
                className="btn"
                onClick={() => void copyText('prompt', activePrompt)}
              >
                {copied === 'prompt' ? <Check size={14} /> : <Copy size={14} />}
                {copied === 'prompt' ? 'Prompt copiado' : 'Copiar prompt'}
              </button>
            </div>

            <div className="grid-2">
              <div>
                <div className="input-label" style={{ marginBottom: 6 }}>
                  Prompt montado ({shotMode.toUpperCase()}-SHOT)
                </div>
                <pre className="code-pre" style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
                  {activePrompt}
                </pre>
              </div>

              <div>
                <div className="input-label" style={{ marginBottom: 6 }}>
                  Saída esperada do modelo (temp {temperature.toFixed(2)})
                </div>
                <pre
                  className="code-pre"
                  style={{
                    margin: 0,
                    whiteSpace: 'pre-wrap',
                    borderColor:
                      shotMode === 'few' && !isHighTemp
                        ? 'var(--accent-green)'
                        : undefined,
                  }}
                >
                  {simulatedOutput}
                </pre>
              </div>
            </div>

            <div className="callout ok" style={{ marginTop: 14, marginBottom: 0 }}>
              <strong>Lição prática: </strong>
              {selectedTask.tip}
            </div>
          </section>

          <section className="card">
            <div className="otw-section-head">
              <h2 className="card-title" style={{ marginBottom: 0 }}>
                3. Código equivalente na Vertex AI (Google GenAI SDK)
              </h2>
              <button
                className="btn"
                onClick={() => void copyText('sdk', sdkSnippet)}
              >
                {copied === 'sdk' ? <Check size={14} /> : <Copy size={14} />}
                {copied === 'sdk' ? 'Código copiado' : 'Copiar Python'}
              </button>
            </div>
            <pre className="code-pre" style={{ marginTop: 12, whiteSpace: 'pre-wrap' }}>
              {sdkSnippet}
            </pre>
          </section>
        </>
      )}

      {tab === 'estrategias' && (
        <>
          <section className="card">
            <h2 className="card-title">Qual técnica usar no seu projeto?</h2>
            <p className="sd11-intro">
              Selecione um cenário real abaixo para ver a recomendação alinhada ao curso do Google Skills (escada progressiva: Prompt Design → Prompt Tuning/PETM → Fine-Tuning).
            </p>

            <div className="otw-games-grid">
              {SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  className={`card otw-game-card ${scenarioId === sc.id ? 'selected' : ''}`}
                  style={{ marginBottom: 0, padding: 14, cursor: 'pointer' }}
                  onClick={() => setScenarioId(sc.id)}
                >
                  <div className="otw-game-name" style={{ fontSize: 15 }}>
                    {sc.label}
                  </div>
                  <div className="otw-game-tag">{sc.description}</div>
                </button>
              ))}
            </div>

            <div className="callout ok" style={{ marginTop: 16, marginBottom: 0 }}>
              <strong>Recomendação para este cenário: </strong>
              {selectedScenario.reason}
            </div>
          </section>

          <section className="grid-3">
            {LLM_STRATEGIES.map((st) => {
              const isRec = selectedScenario.recommended === st.id;
              return (
                <div
                  key={st.id}
                  className="card"
                  style={{
                    marginBottom: 0,
                    borderColor: isRec ? 'var(--accent-green)' : undefined,
                    background: isRec ? 'var(--accent-green-soft)' : undefined,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 8,
                    }}
                  >
                    <span className="pill">{st.subtitle}</span>
                    {isRec && <span className="pill green">Recomendado</span>}
                  </div>
                  <h3 style={{ margin: '0 0 10px', fontSize: 18 }}>{st.name}</h3>
                  <div style={{ display: 'grid', gap: 8, fontSize: 13.5 }}>
                    <div>
                      <strong>Pesos alterados:</strong> {st.weightsChanged}
                    </div>
                    <div>
                      <strong>Dados necessários:</strong> {st.dataNeeded}
                    </div>
                    <div>
                      <strong>Custo computacional:</strong> {st.computeCost}
                    </div>
                    <div>
                      <strong>Velocidade de iteração:</strong> {st.iterationSpeed}
                    </div>
                    <div>
                      <strong>Ideal para:</strong> {st.bestFor}
                    </div>
                    <div style={{ color: 'var(--text-muted)' }}>
                      <strong>Ponto de atenção:</strong> {st.tradeoff}
                    </div>
                  </div>
                </div>
              );
            })}
          </section>
        </>
      )}

      {tab === 'glossario' && (
        <section className="card">
          <div className="otw-filter-bar">
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {GLOSSARY_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`btn ${glossaryFilter === f.id ? 'primary' : ''}`}
                  onClick={() => setGlossaryFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <label className="otw-search-box">
              <Search size={15} />
              <input
                type="search"
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder="Buscar termo (ex.: PETM, Vertex, Temperature)"
                aria-label="Buscar no glossário de LLMs"
              />
            </label>
          </div>

          <div className="grid-2">
            {filteredGlossary.map((item) => (
              <div className="sub-card" key={item.term}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    gap: 8,
                    flexWrap: 'wrap',
                    marginBottom: 4,
                  }}
                >
                  <strong style={{ fontSize: 15.5 }}>{item.term}</strong>
                  <span className="otw-port-badge">{item.english}</span>
                </div>
                <p style={{ margin: '0 0 8px', fontSize: 14, color: 'var(--reading-text)' }}>
                  {item.definition}
                </p>
                <span className="pill">
                  Módulo {item.moduleId.replace('llm-', '')}
                </span>
              </div>
            ))}
          </div>

          {filteredGlossary.length === 0 && (
            <p style={{ color: 'var(--text-muted)', margin: 0 }}>
              Nenhum termo encontrado para “{glossaryQuery}”.
            </p>
          )}
        </section>
      )}
    </div>
  );
}

/* Diagramas SVG da Trilha 9 — Introdução a Large Language Models (Google Skills) */

type Tone = 'blue' | 'green' | 'amber' | 'coral' | 'neutral' | 'violet';

const TONE_VAR: Record<Tone, string> = {
  blue: 'var(--accent-blue)',
  green: 'var(--accent-green)',
  amber: 'var(--accent-amber)',
  coral: 'var(--accent-coral)',
  neutral: 'var(--text-muted)',
  violet: '#b9a3f5',
};

interface BoxNode {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  tone: Tone;
}

interface ArrowEdge {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
  dashed?: boolean;
  tone?: Tone;
}

interface LlmDiagramSpec {
  title: string;
  caption: string;
  height: number;
  nodes: BoxNode[];
  edges: ArrowEdge[];
}

const SPECS: Record<string, LlmDiagramSpec> = {
  'llm-hierarchy': {
    title: 'Onde os Large Language Models ficam dentro da IA',
    caption:
      'LLMs são um subconjunto especializado da IA Generativa (baseada em Deep Learning), treinados em petabytes de texto e código para prever tokens e gerar linguagem.',
    height: 245,
    nodes: [
      { x: 20, y: 84, w: 122, h: 66, title: 'IA (AI)', sub: 'Sistemas inteligentes', tone: 'neutral' },
      { x: 170, y: 84, w: 132, h: 66, title: 'Machine Learning', sub: 'Aprende com dados', tone: 'blue' },
      { x: 330, y: 84, w: 132, h: 66, title: 'Deep Learning', sub: 'Redes neurais', tone: 'violet' },
      { x: 490, y: 36, w: 250, h: 66, title: 'IA Generativa', sub: 'Cria texto, imagem, áudio e código', tone: 'amber' },
      { x: 490, y: 134, w: 250, h: 72, title: 'LLMs (Transformers)', sub: 'Petabytes + Bilhões de parâmetros', tone: 'green' },
    ],
    edges: [
      { x1: 142, y1: 117, x2: 168, y2: 117, tone: 'blue' },
      { x1: 302, y1: 117, x2: 328, y2: 117, tone: 'violet' },
      { x1: 462, y1: 106, x2: 488, y2: 72, tone: 'amber' },
      { x1: 615, y1: 102, x2: 615, y2: 132, tone: 'green', label: 'foco em linguagem' },
    ],
  },
  'llm-lifecycle': {
    title: 'Ciclo em duas etapas: Pré-treinamento e Especialização',
    caption:
      'A parte cara (pré-treino em petabytes) acontece uma única vez para gerar o modelo fundacional. Depois você adapta o comportamento por prompt, tuning leve ou fine-tuning.',
    height: 255,
    nodes: [
      { x: 22, y: 88, w: 168, h: 70, title: 'Corpus Massivo', sub: 'Petabytes não rotulados', tone: 'neutral' },
      { x: 230, y: 88, w: 190, h: 70, title: '1. Pré-treinamento', sub: 'Previsão de próximo token', tone: 'blue' },
      { x: 460, y: 30, w: 276, h: 62, title: 'Prompt Design (0 pesos)', sub: 'Zero-shot / Few-shot no contexto', tone: 'green' },
      { x: 460, y: 104, w: 276, h: 62, title: '2A. Prompt Tuning / PETM', sub: 'Base congelada + soft prompts', tone: 'amber' },
      { x: 460, y: 178, w: 276, h: 62, title: '2B. Fine-tuning Completo', sub: 'Dados do domínio • atualiza pesos', tone: 'coral' },
    ],
    edges: [
      { x1: 190, y1: 123, x2: 228, y2: 123, tone: 'blue' },
      { x1: 420, y1: 102, x2: 458, y2: 62, tone: 'green' },
      { x1: 420, y1: 123, x2: 458, y2: 135, tone: 'amber' },
      { x1: 420, y1: 144, x2: 458, y2: 208, tone: 'coral' },
    ],
  },
  'llm-use-cases': {
    title: 'Um único LLM generalista atendendo múltiplos casos de uso',
    caption:
      'Em vez de treinar cinco modelos separados do zero, o mesmo modelo fundacional executa tarefas diferentes apenas mudando o prompt e o contexto.',
    height: 280,
    nodes: [
      { x: 26, y: 104, w: 210, h: 74, title: 'Modelo Base (LLM)', sub: 'Gemini / PaLM pré-treinado', tone: 'blue' },
      { x: 316, y: 18, w: 416, h: 46, title: 'Classificação & Análise de Sentimento', sub: 'Triagem de chamados e reviews em positivo / misto / negativo', tone: 'green' },
      { x: 316, y: 74, w: 416, h: 46, title: 'Perguntas & Respostas (Q&A)', sub: 'Atendimento sobre manuais, políticas internas e FAQ', tone: 'amber' },
      { x: 316, y: 130, w: 416, h: 46, title: 'Sumarização de Documentos', sub: 'Condensar atas, contratos e relatórios longos', tone: 'violet' },
      { x: 316, y: 186, w: 416, h: 46, title: 'Geração de Texto, Tradução & Código', sub: 'Rascunhos de e-mail, SQL, Python e explicação de erros', tone: 'coral' },
    ],
    edges: [
      { x1: 236, y1: 118, x2: 314, y2: 42, tone: 'green' },
      { x1: 236, y1: 130, x2: 314, y2: 97, tone: 'amber' },
      { x1: 236, y1: 145, x2: 314, y2: 153, tone: 'violet' },
      { x1: 236, y1: 158, x2: 314, y2: 209, tone: 'coral' },
    ],
  },
  'llm-prompting': {
    title: 'Prompt Design: contexto + parâmetros de amostragem',
    caption:
      'Exemplos Few-Shot guiam o formato da saída; Temperature, Top-K e Top-P controlam o equilíbrio entre determinismo e criatividade na escolha do próximo token.',
    height: 235,
    nodes: [
      { x: 20, y: 40, w: 200, h: 66, title: 'Instrução + Exemplos', sub: 'Zero / One / Few-Shot', tone: 'blue' },
      { x: 20, y: 128, w: 200, h: 66, title: 'Parâmetros de Saída', sub: 'Temperature • Top-P • Top-K', tone: 'amber' },
      { x: 278, y: 84, w: 200, h: 66, title: 'Distribuição de Tokens', sub: 'Probabilidades do próximo token', tone: 'violet' },
      { x: 534, y: 40, w: 204, h: 66, title: 'Temp baixa (0.0–0.2)', sub: 'Factual, JSON estável, código', tone: 'green' },
      { x: 534, y: 128, w: 204, h: 66, title: 'Temp alta (0.7–1.0)', sub: 'Criatividade e variação textual', tone: 'coral' },
    ],
    edges: [
      { x1: 220, y1: 73, x2: 276, y2: 108, tone: 'blue' },
      { x1: 220, y1: 161, x2: 276, y2: 126, tone: 'amber' },
      { x1: 478, y1: 106, x2: 532, y2: 73, tone: 'green' },
      { x1: 478, y1: 128, x2: 532, y2: 161, tone: 'coral' },
    ],
  },
  'llm-tuning': {
    title: 'Prompt Tuning (PETM): congelando bilhões de pesos',
    caption:
      'Em vez de duplicar o modelo inteiro por tarefa, você mantém o LLM congelado na memória e acopla pequenos soft prompts treináveis para cada problema.',
    height: 240,
    nodes: [
      { x: 22, y: 34, w: 196, h: 60, title: 'Soft Prompt A (KB)', sub: 'Tokens virtuais: Suporte', tone: 'green' },
      { x: 22, y: 146, w: 196, h: 60, title: 'Soft Prompt B (KB)', sub: 'Tokens virtuais: Jurídico', tone: 'amber' },
      { x: 280, y: 82, w: 228, h: 76, title: 'LLM Base Congelado', sub: 'Bilhões de pesos intactos (0% alterados)', tone: 'blue' },
      { x: 564, y: 82, w: 174, h: 76, title: 'Saída Especializada', sub: '1 servidor • várias tarefas', tone: 'violet' },
    ],
    edges: [
      { x1: 218, y1: 64, x2: 278, y2: 106, tone: 'green', label: 'anexado' },
      { x1: 218, y1: 176, x2: 278, y2: 134, tone: 'amber', label: 'trocável' },
      { x1: 508, y1: 120, x2: 562, y2: 120, tone: 'violet' },
    ],
  },
  'llm-vertex': {
    title: 'Fluxo no Google Cloud: do Vertex AI Studio à produção',
    caption:
      'Escolha o modelo no Model Garden (Gemini, Gemma, terceiros), valide prompts no Vertex AI Studio, ajuste com dados se preciso e integre via SDK com IA Responsável.',
    height: 230,
    nodes: [
      { x: 18, y: 78, w: 158, h: 68, title: 'Model Garden', sub: 'Gemini • Gemma • Llama', tone: 'blue' },
      { x: 210, y: 78, w: 168, h: 68, title: 'Vertex AI Studio', sub: 'Prompts & parâmetros', tone: 'green' },
      { x: 412, y: 78, w: 156, h: 68, title: 'Tuning & Eval', sub: 'PETM / métricas', tone: 'amber' },
      { x: 602, y: 78, w: 140, h: 68, title: 'SDK & APIs', sub: 'App + GEAR / Segurança', tone: 'coral' },
    ],
    edges: [
      { x1: 176, y1: 112, x2: 208, y2: 112, tone: 'blue' },
      { x1: 378, y1: 112, x2: 410, y2: 112, tone: 'green' },
      { x1: 568, y1: 112, x2: 600, y2: 112, tone: 'amber' },
    ],
  },
};

export function GoogleLLMDiagram({ id }: { id: string }) {
  const spec = SPECS[id];
  if (!spec) return null;

  return (
    <section className="card sd11-diagram">
      <h2 className="card-title">{spec.title}</h2>
      <div className="sd11-svg-wrap">
        <svg viewBox={`0 0 760 ${spec.height}`} role="img" aria-label={spec.title}>
          <defs>
            <marker
              id={`llm-arr-${id}`}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--text-muted)" />
            </marker>
          </defs>

          {spec.edges.map((e, idx) => {
            const color = TONE_VAR[e.tone ?? 'neutral'];
            const mx = (e.x1 + e.x2) / 2;
            const my = (e.y1 + e.y2) / 2;
            const pathD = `M ${e.x1} ${e.y1} L ${e.x2} ${e.y2}`;

            return (
              <g key={idx}>
                <path
                  d={pathD}
                  fill="none"
                  stroke={color}
                  strokeWidth={1.6}
                  strokeDasharray={e.dashed ? '5 4' : undefined}
                  markerEnd={`url(#llm-arr-${id})`}
                />
                {e.label && (
                  <text
                    x={mx}
                    y={my - 7}
                    textAnchor="middle"
                    className="sd11-edge-label"
                    fill={color}
                  >
                    {e.label}
                  </text>
                )}
              </g>
            );
          })}

          {spec.nodes.map((n) => {
            const color = TONE_VAR[n.tone];
            return (
              <g key={n.title}>
                <rect
                  x={n.x}
                  y={n.y}
                  width={n.w}
                  height={n.h}
                  rx={10}
                  className="sd11-node"
                  stroke={color}
                />
                <text
                  x={n.x + n.w / 2}
                  y={n.y + n.h / 2 - 4}
                  textAnchor="middle"
                  className="sd11-node-label"
                >
                  {n.title}
                </text>
                <text
                  x={n.x + n.w / 2}
                  y={n.y + n.h / 2 + 14}
                  textAnchor="middle"
                  className="sd11-node-sub"
                >
                  {n.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <p className="diagram-caption">{spec.caption}</p>
    </section>
  );
}

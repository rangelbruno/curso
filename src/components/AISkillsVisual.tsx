/* Diagramas SVG da Trilha 10 — Playbook de Habilidades em IA (Google Cloud) */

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

interface AISkillsDiagramSpec {
  title: string;
  caption: string;
  height: number;
  nodes: BoxNode[];
  edges: ArrowEdge[];
}

const SPECS: Record<string, AISkillsDiagramSpec> = {
  'ais-roadmap': {
    title: 'Os 5 passos para construir uma força de trabalho pronta para IA',
    caption:
      'Estratégia progressiva do AI Skills Playbook: diagnosticar antes de investir, inserir IA na rotina, garantir confiança, flexibilizar o aprendizado e reconhecer cada marco.',
    height: 255,
    nodes: [
      { x: 18, y: 34, w: 214, h: 66, title: '01. Linha de Base', sub: 'Pesquisa, metas e buy-in', tone: 'blue' },
      { x: 272, y: 34, w: 214, h: 66, title: '02. IA no Fluxo', sub: 'Workspace, agentes e IDE', tone: 'green' },
      { x: 526, y: 34, w: 214, h: 66, title: '03. Confiança', sub: 'IA Responsável & Segurança', tone: 'violet' },
      { x: 138, y: 146, w: 226, h: 66, title: '04. Ensino Flexível', sub: 'Pílulas de 10 min + Hands-on', tone: 'amber' },
      { x: 404, y: 146, w: 226, h: 66, title: '05. Celebrar Marcos', sub: 'Badges, certificações e play', tone: 'coral' },
    ],
    edges: [
      { x1: 232, y1: 67, x2: 270, y2: 67, tone: 'blue' },
      { x1: 486, y1: 67, x2: 524, y2: 67, tone: 'green' },
      { x1: 633, y1: 100, x2: 251, y2: 144, tone: 'violet', dashed: true, label: 'sustenta prática' },
      { x1: 364, y1: 179, x2: 402, y2: 179, tone: 'amber' },
    ],
  },
  'ais-baseline': {
    title: 'Passo 01: Como transformar pesquisa diagnóstica em plano direcionado',
    caption:
      'Responder às 4 perguntas-chave junto ao buy-in executivo e métricas claras fecha a lacuna apontada por 48% dos colaboradores.',
    height: 250,
    nodes: [
      { x: 20, y: 26, w: 230, h: 56, title: '1. Ambição & Metas', sub: 'Conexão com o negócio', tone: 'blue' },
      { x: 20, y: 96, w: 230, h: 56, title: '2. Papéis Prioritários', sub: 'Quem treinar primeiro', tone: 'blue' },
      { x: 20, y: 166, w: 230, h: 56, title: '3–4. Métricas & Mudança', sub: 'Tempo salvo + políticas', tone: 'blue' },
      { x: 298, y: 86, w: 196, h: 76, title: 'Buy-in + Impacto', sub: 'Patrocínio + OKRs claros', tone: 'amber' },
      { x: 540, y: 86, w: 200, h: 76, title: 'Trilha Direcionada', sub: 'Habilidades certas / time', tone: 'green' },
    ],
    edges: [
      { x1: 250, y1: 54, x2: 296, y2: 112, tone: 'blue' },
      { x1: 250, y1: 124, x2: 296, y2: 124, tone: 'blue' },
      { x1: 250, y1: 194, x2: 296, y2: 136, tone: 'blue' },
      { x1: 494, y1: 124, x2: 538, y2: 124, tone: 'green' },
    ],
  },
  'ais-workflow': {
    title: 'Passo 02: IA integrada às ferramentas do dia a dia (75% hands-on)',
    caption:
      'Reduzir a distância entre aprender e executar gera vitórias rápidas em escritórios, suporte e times de engenharia.',
    height: 250,
    nodes: [
      { x: 20, y: 88, w: 192, h: 72, title: 'Núcleo de IA', sub: 'Pilotos + Guias práticos', tone: 'blue' },
      { x: 268, y: 24, w: 252, h: 58, title: 'Escritório & Negócios', sub: 'Gemini para e-mails e relatórios', tone: 'green' },
      { x: 268, y: 96, w: 252, h: 58, title: 'Suporte & Operações', sub: 'Agentes de IA para triagem e Q&A', tone: 'amber' },
      { x: 268, y: 168, w: 252, h: 58, title: 'Engenharia & Devs', sub: 'Assistente na IDE para código e debug', tone: 'violet' },
      { x: 564, y: 88, w: 176, h: 72, title: 'Vitórias Rápidas', sub: 'Relevância diária imediata', tone: 'coral' },
    ],
    edges: [
      { x1: 212, y1: 110, x2: 266, y2: 53, tone: 'green' },
      { x1: 212, y1: 124, x2: 266, y2: 125, tone: 'amber' },
      { x1: 212, y1: 138, x2: 266, y2: 197, tone: 'violet' },
      { x1: 520, y1: 53, x2: 562, y2: 112, tone: 'coral' },
      { x1: 520, y1: 125, x2: 562, y2: 124, tone: 'coral' },
      { x1: 520, y1: 197, x2: 562, y2: 136, tone: 'coral' },
    ],
  },
  'ais-trust': {
    title: 'Passo 03: Framework de Confiança = Governança + Segurança de Dados',
    caption:
      'Inspirado nos Princípios de IA do Google: regras claras e acesso seguro habilitam experimentação rápida sem shadow AI.',
    height: 245,
    nodes: [
      { x: 20, y: 34, w: 222, h: 66, title: 'Princípios de IA', sub: 'Inovação útil • Ética • Acesso', tone: 'green' },
      { x: 20, y: 140, w: 222, h: 66, title: 'Segurança de Dados', sub: 'Proteção + acesso ao time certo', tone: 'blue' },
      { x: 294, y: 86, w: 204, h: 72, title: 'Governança Clara', sub: 'Regras desde o dia 1', tone: 'violet' },
      { x: 544, y: 86, w: 196, h: 72, title: 'Experimentação Segura', sub: 'Confiança para escalar', tone: 'amber' },
    ],
    edges: [
      { x1: 242, y1: 67, x2: 292, y2: 110, tone: 'green' },
      { x1: 242, y1: 173, x2: 292, y2: 134, tone: 'blue' },
      { x1: 498, y1: 122, x2: 542, y2: 122, tone: 'amber' },
    ],
  },
  'ais-learning': {
    title: 'Passo 04: Cardápio flexível para diferentes estilos de aprendizagem',
    caption:
      'Como 66% dos profissionais buscam aprendizado rápido e acessível, combinar pílulas de 10 minutos com prototipagem hands-on maximiza conclusão.',
    height: 240,
    nodes: [
      { x: 20, y: 34, w: 210, h: 66, title: 'Bite-sized (10 min)', sub: 'AI Boost Bites entre tarefas', tone: 'amber' },
      { x: 20, y: 138, w: 210, h: 66, title: 'Hands-on (Prática)', sub: 'Protótipos no AI Studio + API', tone: 'coral' },
      { x: 286, y: 84, w: 210, h: 72, title: 'Trilhas Sob Demanda', sub: 'Ritmo próprio + sessões guiadas', tone: 'blue' },
      { x: 546, y: 84, w: 194, h: 72, title: 'Retenção Real', sub: 'Conceito → Aplicação', tone: 'green' },
    ],
    edges: [
      { x1: 230, y1: 67, x2: 284, y2: 108, tone: 'amber' },
      { x1: 230, y1: 171, x2: 284, y2: 132, tone: 'coral' },
      { x1: 496, y1: 120, x2: 544, y2: 120, tone: 'green' },
    ],
  },
  'ais-milestones': {
    title: 'Passo 05: Ciclo de Reconhecimento, Badges e Certificações (88% dos líderes)',
    caption:
      'Reconhecimento formal e gamificação (skill badges e leaderboards) mantêm o engajamento e validam competências para projetos estratégicos.',
    height: 235,
    nodes: [
      { x: 20, y: 78, w: 162, h: 72, title: 'Gamificação', sub: 'Skill badges & rankings', tone: 'amber' },
      { x: 212, y: 78, w: 172, h: 72, title: 'Reconhecimento', sub: 'Recompensa e carreira', tone: 'coral' },
      { x: 414, y: 78, w: 172, h: 72, title: 'Certificações', sub: 'Gen AI Leader / Analytics', tone: 'violet' },
      { x: 614, y: 78, w: 126, h: 72, title: 'Time Pronto', sub: '88% destaque', tone: 'green' },
    ],
    edges: [
      { x1: 182, y1: 114, x2: 210, y2: 114, tone: 'amber' },
      { x1: 384, y1: 114, x2: 412, y2: 114, tone: 'coral' },
      { x1: 586, y1: 114, x2: 612, y2: 114, tone: 'violet' },
    ],
  },
};

export function AISkillsDiagram({ id }: { id: string }) {
  const spec = SPECS[id];
  if (!spec) return null;

  return (
    <section className="card sd11-diagram">
      <h2 className="card-title">{spec.title}</h2>
      <div className="sd11-svg-wrap">
        <svg viewBox={`0 0 760 ${spec.height}`} role="img" aria-label={spec.title}>
          <defs>
            <marker
              id={`ais-arr-${id}`}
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
                  markerEnd={`url(#ais-arr-${id})`}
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

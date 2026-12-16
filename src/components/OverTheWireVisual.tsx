/* Diagramas SVG da Trilha 8 — OverTheWire Wargames */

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

interface OtwDiagramSpec {
  title: string;
  caption: string;
  height: number;
  nodes: BoxNode[];
  edges: ArrowEdge[];
}

const SPECS: Record<string, OtwDiagramSpec> = {
  'otw-roadmap': {
    title: 'Ordem oficial recomendada dos Wargames',
    caption:
      'Comece pelo Bandit (porta 2220) para dominar o terminal Linux. Depois escolha Web (Natas), Cripto (Krypton) ou Reversa (Leviathan → Maze).',
    height: 295,
    nodes: [
      { x: 24, y: 110, w: 132, h: 66, title: '1. Bandit', sub: 'Linux • :2220', tone: 'green' },
      { x: 210, y: 26, w: 144, h: 60, title: '2A. Natas', sub: 'Web • HTTP', tone: 'blue' },
      { x: 210, y: 113, w: 144, h: 60, title: '2B. Krypton', sub: 'Cripto • :2231', tone: 'amber' },
      { x: 210, y: 200, w: 144, h: 60, title: '2C. Leviathan', sub: 'Reversa • :2223', tone: 'coral' },
      { x: 406, y: 200, w: 138, h: 60, title: '3. Narnia', sub: 'C/Stack • :2226', tone: 'coral' },
      { x: 584, y: 200, w: 152, h: 60, title: '4–6. Behemoth+', sub: 'Utumno → Maze', tone: 'violet' },
      { x: 454, y: 58, w: 282, h: 72, title: 'Avançados & Auditoria C', sub: 'Vortex (:2228) • Manpage • Drifter • FormulaOne', tone: 'neutral' },
    ],
    edges: [
      { x1: 156, y1: 128, x2: 208, y2: 56, tone: 'blue' },
      { x1: 156, y1: 143, x2: 208, y2: 143, tone: 'amber' },
      { x1: 156, y1: 158, x2: 208, y2: 230, tone: 'coral' },
      { x1: 354, y1: 230, x2: 404, y2: 230, tone: 'coral' },
      { x1: 544, y1: 230, x2: 582, y2: 230, tone: 'violet' },
      { x1: 660, y1: 200, x2: 660, y2: 132, dashed: true, tone: 'neutral', label: 'próximo degrau' },
    ],
  },
  'otw-pipes': {
    title: 'Pipeline clássico do Bandit (nível 12 → 13)',
    caption:
      'Sem adivinhar extensões: reverta o hexdump em /tmp, identifique cada camada com "file" e passe para o descompressor correspondente.',
    height: 210,
    nodes: [
      { x: 20, y: 68, w: 126, h: 64, title: 'data.txt', sub: 'hexdump ASCII', tone: 'neutral' },
      { x: 184, y: 68, w: 126, h: 64, title: 'xxd -r', sub: 'gera binário', tone: 'blue' },
      { x: 348, y: 68, w: 126, h: 64, title: 'file <arq>', sub: 'lê magic bytes', tone: 'amber' },
      { x: 512, y: 68, w: 226, h: 64, title: 'gzip / bzip2 / tar', sub: 'repetir até texto ASCII', tone: 'green' },
    ],
    edges: [
      { x1: 146, y1: 100, x2: 182, y2: 100, tone: 'blue' },
      { x1: 310, y1: 100, x2: 346, y2: 100, tone: 'amber' },
      { x1: 474, y1: 100, x2: 510, y2: 100, tone: 'green' },
      { x1: 625, y1: 132, x2: 411, y2: 132, dashed: true, tone: 'coral', label: 'loop enquanto compactado' },
    ],
  },
  'otw-ssh': {
    title: 'Anatomia de uma conexão e escalada de nível',
    caption:
      'Cada wargame usa sua própria porta SSH. Quando você encontra uma senha ou chave, conecta no próximo usuário (banditN+1) na mesma porta.',
    height: 225,
    nodes: [
      { x: 24, y: 74, w: 162, h: 68, title: 'Sua Máquina', sub: 'ssh -p 2220 / git', tone: 'blue' },
      { x: 256, y: 74, w: 204, h: 68, title: 'Servidor OverTheWire', sub: '*.labs.overthewire.org', tone: 'amber' },
      { x: 530, y: 32, w: 206, h: 62, title: 'SetUID / Cron / Porta', sub: 'expõe segredo do nível N+1', tone: 'coral' },
      { x: 530, y: 122, w: 206, h: 62, title: '/etc/bandit_pass/', sub: 'leitura só pelo usuário N+1', tone: 'green' },
    ],
    edges: [
      { x1: 186, y1: 108, x2: 254, y2: 108, label: 'SSH / TLS', tone: 'blue' },
      { x1: 460, y1: 96, x2: 528, y2: 64, tone: 'coral' },
      { x1: 633, y1: 94, x2: 633, y2: 120, tone: 'green' },
      { x1: 530, y1: 154, x2: 105, y2: 154, dashed: true, label: 'próximo login com senha obtida', tone: 'green' },
    ],
  },
  'otw-binary': {
    title: 'Fluxo de análise de binários (Leviathan → Maze)',
    caption:
      'Comece sempre pelo básico antes de abrir o disassembler: strings e ltrace/strace resolvem muitos níveis iniciais em segundos.',
    height: 220,
    nodes: [
      { x: 20, y: 76, w: 140, h: 64, title: '1. Reconhecimento', sub: 'file • ls -la • strings', tone: 'green' },
      { x: 204, y: 76, w: 158, h: 64, title: '2. Análise Dinâmica', sub: 'ltrace • strace', tone: 'blue' },
      { x: 406, y: 76, w: 158, h: 64, title: '3. Depuração', sub: 'gdb • pwndbg / gef', tone: 'amber' },
      { x: 604, y: 76, w: 136, h: 64, title: '4. Exploit', sub: 'Python / shellcode', tone: 'coral' },
    ],
    edges: [
      { x1: 160, y1: 108, x2: 202, y2: 108, tone: 'blue' },
      { x1: 362, y1: 108, x2: 404, y2: 108, tone: 'amber' },
      { x1: 564, y1: 108, x2: 602, y2: 108, tone: 'coral' },
    ],
  },
};

export function OverTheWireDiagram({ id }: { id: string }) {
  const spec = SPECS[id];
  if (!spec) return null;

  return (
    <section className="card sd11-diagram">
      <h2 className="card-title">{spec.title}</h2>
      <div className="sd11-svg-wrap">
        <svg viewBox={`0 0 760 ${spec.height}`} role="img" aria-label={spec.title}>
          <defs>
            <marker
              id={`otw-arr-${id}`}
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
            const pathD =
              e.y1 === e.y2 && e.x1 > e.x2
                ? `M ${e.x1} ${e.y1} Q ${mx} ${e.y1 + 36} ${e.x2} ${e.y2}`
                : `M ${e.x1} ${e.y1} L ${e.x2} ${e.y2}`;
            const labelY = e.y1 === e.y2 && e.x1 > e.x2 ? my + 32 : my - 6;

            return (
              <g key={idx}>
                <path
                  d={pathD}
                  fill="none"
                  stroke={color}
                  strokeWidth={1.6}
                  strokeDasharray={e.dashed ? '5 4' : undefined}
                  markerEnd={`url(#otw-arr-${id})`}
                />
                {e.label && (
                  <text
                    x={mx}
                    y={labelY}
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

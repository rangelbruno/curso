import type { ReactNode } from 'react';

/* Diagramas da Trilha 6 (11 conceitos). SVG gerado a partir de dados: nós + setas. */

type Tone = 'blue' | 'green' | 'amber' | 'coral' | 'neutral' | 'violet';

interface DNode {
  id: string;
  x: number; // centro
  y: number; // centro
  w?: number;
  h?: number;
  label: string;
  sub?: string;
  tone?: Tone;
}

interface DEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  tone?: Tone;
  /** lado de saída/entrada: auto escolhe pelo maior deslocamento */
  bend?: number;
}

interface DGroup {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  tone?: Tone;
}

interface DiagramSpec {
  title: string;
  caption: string;
  height: number;
  groups?: DGroup[];
  nodes: DNode[];
  edges: DEdge[];
  notes?: { x: number; y: number; text: string; tone?: Tone; anchor?: 'start' | 'middle' | 'end' }[];
}

const TONE_VAR: Record<Tone, string> = {
  blue: 'var(--accent-blue)',
  green: 'var(--accent-green)',
  amber: 'var(--accent-amber)',
  coral: 'var(--accent-coral)',
  neutral: 'var(--text-muted)',
  violet: '#b9a3f5',
};

const W = 760;

const SPECS: Record<string, DiagramSpec> = {
  'sd11-01': {
    title: 'O diagrama que se repete',
    caption: 'Leitura: cliente → borda → serviço → cache/banco. Escrita lenta: serviço → fila → worker. Réplica (tracejado) recebe cópia do primário.',
    height: 330,
    groups: [
      { x: 228, y: 26, w: 150, h: 270, label: 'sem estado', tone: 'green' },
      { x: 410, y: 26, w: 160, h: 270, label: 'dados', tone: 'amber' },
    ],
    nodes: [
      { id: 'cli', x: 52, y: 165, w: 92, label: 'Cliente', sub: 'app/browser', tone: 'neutral' },
      { id: 'edge', x: 160, y: 100, w: 104, label: 'DNS + CDN', sub: 'borda', tone: 'blue' },
      { id: 'lb', x: 160, y: 200, w: 104, label: 'Balanceador', sub: 'divide carga', tone: 'blue' },
      { id: 'a', x: 303, y: 125, label: 'Serviço', sub: 'cópia 1', tone: 'green' },
      { id: 'b', x: 303, y: 215, label: 'Serviço', sub: 'cópia 2', tone: 'green' },
      { id: 'cache', x: 490, y: 75, label: 'Cache', sub: 'Redis', tone: 'amber' },
      { id: 'db', x: 490, y: 175, label: 'Banco', sub: 'primário', tone: 'amber' },
      { id: 'rep', x: 490, y: 250, label: 'Réplica', sub: 'leitura', tone: 'amber' },
      { id: 'q', x: 650, y: 125, label: 'Fila', sub: 'tarefas', tone: 'violet' },
      { id: 'wk', x: 650, y: 205, label: 'Workers', sub: 'e-mail, NF', tone: 'violet' },
      { id: 'obj', x: 650, y: 285, label: 'Objetos', sub: 'S3 / arquivos', tone: 'neutral' },
    ],
    edges: [
      { from: 'cli', to: 'edge' },
      { from: 'cli', to: 'lb' },
      { from: 'lb', to: 'a' },
      { from: 'lb', to: 'b' },
      { from: 'a', to: 'cache' },
      { from: 'a', to: 'db' },
      { from: 'b', to: 'db' },
      { from: 'db', to: 'rep', dashed: true },
      { from: 'a', to: 'q', label: 'publica', tone: 'violet' },
      { from: 'q', to: 'wk', tone: 'violet' },
      { from: 'wk', to: 'obj', tone: 'violet' },
    ],
  },
  'sd11-02': {
    title: 'Os três requisitos não funcionais',
    caption: 'Cada requisito vira um número. A média esconde a cauda: olhe p50, p95 e p99.',
    height: 300,
    nodes: [
      { id: 'sys', x: 380, y: 60, w: 180, label: 'Seu sistema', sub: 'carga real', tone: 'neutral' },
      { id: 'r', x: 130, y: 170, w: 190, h: 64, label: 'Confiabilidade', sub: 'erro %, SLO, p99', tone: 'green' },
      { id: 's', x: 380, y: 170, w: 190, h: 64, label: 'Escalabilidade', sub: 'carga × tempo de resposta', tone: 'blue' },
      { id: 'm', x: 630, y: 170, w: 190, h: 64, label: 'Manutenibilidade', sub: 'tempo para mudar', tone: 'amber' },
      { id: 'r1', x: 130, y: 262, w: 190, label: 'Tolerar defeitos', sub: 'disco, rede, humano', tone: 'green' },
      { id: 's1', x: 380, y: 262, w: 190, label: 'Descrever a carga', sub: 'req/s, leitura:escrita', tone: 'blue' },
      { id: 'm1', x: 630, y: 262, w: 190, label: 'Operar • Simplificar • Evoluir', tone: 'amber' },
    ],
    edges: [
      { from: 'sys', to: 'r' },
      { from: 'sys', to: 's' },
      { from: 'sys', to: 'm' },
      { from: 'r', to: 'r1' },
      { from: 's', to: 's1' },
      { from: 'm', to: 'm1' },
    ],
  },
  'sd11-03': {
    title: 'Timeout: três causas, um sintoma',
    caption: 'Do lado do chamador, os três casos parecem iguais. Por isso a nova tentativa precisa ser idempotente.',
    height: 300,
    nodes: [
      { id: 'c', x: 100, y: 150, w: 130, h: 80, label: 'Pagamentos', sub: 'espera 5 s…', tone: 'blue' },
      { id: 'p', x: 650, y: 150, w: 170, h: 80, label: 'Banco parceiro', sub: 'vivo? lento? morto?', tone: 'neutral' },
      { id: 'x1', x: 380, y: 60, w: 210, label: '① requisição perdida', tone: 'coral' },
      { id: 'x2', x: 380, y: 150, w: 210, label: '② processou, resposta perdida', tone: 'coral' },
      { id: 'x3', x: 380, y: 240, w: 210, label: '③ só está lento (pausa, fila)', tone: 'amber' },
    ],
    edges: [
      { from: 'c', to: 'x1', tone: 'coral' },
      { from: 'x1', to: 'p', dashed: true, tone: 'coral' },
      { from: 'p', to: 'x2', tone: 'coral' },
      { from: 'x2', to: 'c', dashed: true, tone: 'coral' },
      { from: 'c', to: 'x3', tone: 'amber' },
      { from: 'x3', to: 'p', tone: 'amber' },
    ],
  },
  'sd11-04': {
    title: 'Do commit ao 100%, com volta rápida',
    caption: 'Deploy ≠ release: o código vai desligado (feature flag) e é exposto aos poucos. Métrica ruim → volta em minutos.',
    height: 280,
    nodes: [
      { id: 'c', x: 70, y: 110, w: 110, label: 'Commit', sub: 'mudança pequena', tone: 'neutral' },
      { id: 'ci', x: 200, y: 110, w: 110, label: 'CI', sub: 'testes + build', tone: 'blue' },
      { id: 'd', x: 335, y: 110, w: 120, label: 'Deploy', sub: 'flag desligada', tone: 'blue' },
      { id: 'k', x: 472, y: 110, w: 124, label: 'Canário', sub: '1–5% do tráfego', tone: 'amber' },
      { id: 'm', x: 610, y: 110, w: 110, label: 'Métricas', sub: 'erro, p99', tone: 'amber' },
      { id: 'all', x: 700, y: 220, w: 100, label: '100%', sub: 'release', tone: 'green' },
      { id: 'rb', x: 470, y: 220, w: 150, label: 'Volta (rollback)', sub: 'desliga flag', tone: 'coral' },
    ],
    edges: [
      { from: 'c', to: 'ci' },
      { from: 'ci', to: 'd' },
      { from: 'd', to: 'k' },
      { from: 'k', to: 'm' },
      { from: 'm', to: 'all', label: 'ok', tone: 'green' },
      { from: 'm', to: 'rb', label: 'pior', tone: 'coral' },
    ],
  },
  'sd11-05': {
    title: 'Vertical × horizontal',
    caption: 'À esquerda, uma máquina maior (teto e ponto único de falha). À direita, cópias sem estado; o banco escala com réplicas (leitura) e shards (escrita).',
    height: 320,
    groups: [
      { x: 20, y: 30, w: 190, h: 270, label: 'scale up', tone: 'neutral' },
      { x: 230, y: 30, w: 510, h: 270, label: 'scale out', tone: 'green' },
    ],
    nodes: [
      { id: 'big', x: 115, y: 165, w: 140, h: 150, label: 'Máquina maior', sub: '64 CPU • 512 GB', tone: 'neutral' },
      { id: 'lb', x: 300, y: 165, w: 100, label: 'Balanceador', tone: 'blue' },
      { id: 'a1', x: 430, y: 80, w: 90, label: 'Serviço', tone: 'green' },
      { id: 'a2', x: 430, y: 140, w: 90, label: 'Serviço', tone: 'green' },
      { id: 'a3', x: 430, y: 200, w: 90, label: 'Serviço', tone: 'green' },
      { id: 'a4', x: 430, y: 260, w: 90, label: 'Serviço', tone: 'green' },
      { id: 's1', x: 650, y: 100, w: 140, label: 'Shard A–M', sub: 'líder + réplicas', tone: 'amber' },
      { id: 's2', x: 650, y: 230, w: 140, label: 'Shard N–Z', sub: 'líder + réplicas', tone: 'amber' },
    ],
    edges: [
      { from: 'lb', to: 'a1' },
      { from: 'lb', to: 'a2' },
      { from: 'lb', to: 'a3' },
      { from: 'lb', to: 'a4' },
      { from: 'a1', to: 's1' },
      { from: 'a2', to: 's1' },
      { from: 'a3', to: 's2' },
      { from: 'a4', to: 's2' },
    ],
  },
  'sd11-06': {
    title: 'Documento × relacional',
    caption: 'Pedido com itens é uma árvore lida inteira: documento. Alunos ↔ turmas é muitos-para-muitos: relacional (JOIN).',
    height: 300,
    groups: [
      { x: 20, y: 30, w: 320, h: 250, label: 'documento — 0 JOINs', tone: 'blue' },
      { x: 360, y: 30, w: 380, h: 250, label: 'relacional — JOINs', tone: 'amber' },
    ],
    nodes: [
      { id: 'ped', x: 180, y: 85, w: 200, label: 'Pedido #123', sub: '{ cliente, endereço }', tone: 'blue' },
      { id: 'i1', x: 100, y: 200, w: 120, label: 'item: pizza', tone: 'blue' },
      { id: 'i2', x: 255, y: 200, w: 120, label: 'item: refri', tone: 'blue' },
      { id: 'al', x: 450, y: 110, w: 120, label: 'alunos', sub: 'id, nome', tone: 'amber' },
      { id: 'mt', x: 650, y: 110, w: 150, label: 'matrículas', sub: 'aluno_id, turma_id', tone: 'amber' },
      { id: 'tu', x: 650, y: 220, w: 150, label: 'turmas', sub: 'id, prof_id', tone: 'amber' },
      { id: 'pr', x: 450, y: 220, w: 120, label: 'professores', tone: 'amber' },
    ],
    edges: [
      { from: 'ped', to: 'i1', tone: 'blue' },
      { from: 'ped', to: 'i2', tone: 'blue' },
      { from: 'al', to: 'mt', label: 'JOIN', tone: 'amber' },
      { from: 'mt', to: 'tu', label: 'JOIN', tone: 'amber' },
      { from: 'tu', to: 'pr', label: 'JOIN', tone: 'amber' },
    ],
  },
  'sd11-07': {
    title: 'Lost update no caixa eletrônico',
    caption: 'Os dois leem 100 antes de qualquer um gravar. Os dois liberam R$ 80. Saldo final: 20. Saíram R$ 160.',
    height: 330,
    groups: [
      { x: 40, y: 30, w: 260, h: 280, label: 'Caixa eletrônico', tone: 'blue' },
      { x: 460, y: 30, w: 260, h: 280, label: 'App (cartão clonado)', tone: 'violet' },
    ],
    nodes: [
      { id: 'a1', x: 170, y: 75, w: 210, label: 'lê saldo = 100', tone: 'blue' },
      { id: 'b1', x: 590, y: 125, w: 210, label: 'lê saldo = 100', tone: 'violet' },
      { id: 'a2', x: 170, y: 175, w: 210, label: '100 ≥ 80 → grava 20', tone: 'blue' },
      { id: 'b2', x: 590, y: 225, w: 210, label: '100 ≥ 80 → grava 20', tone: 'violet' },
      { id: 'res', x: 380, y: 290, w: 170, label: 'saldo = 20', sub: 'R$ 160 sacados', tone: 'coral' },
    ],
    edges: [
      { from: 'a1', to: 'b1', dashed: true, tone: 'neutral' },
      { from: 'b1', to: 'a2', dashed: true, tone: 'neutral' },
      { from: 'a2', to: 'b2', dashed: true, tone: 'neutral' },
      { from: 'b2', to: 'res', tone: 'coral' },
    ],
    notes: [{ x: 380, y: 22, text: 'tempo ↓', tone: 'neutral' }],
  },
  'sd11-08': {
    title: 'Índice B-tree × varredura completa',
    caption: 'Com índice: 3 saltos até a folha certa. Sem índice: ler 10 milhões de linhas. Cada escrita atualiza tabela + índices.',
    height: 320,
    nodes: [
      { id: 'root', x: 250, y: 55, w: 170, label: 'raiz', sub: '[ 1 … 5 mi … 10 mi ]', tone: 'blue' },
      { id: 'n1', x: 110, y: 145, w: 120, label: '1 – 5 mi', tone: 'blue' },
      { id: 'n2', x: 250, y: 145, w: 120, label: '5 – 7 mi', tone: 'neutral' },
      { id: 'n3', x: 390, y: 145, w: 120, label: '7 – 10 mi', tone: 'neutral' },
      { id: 'leaf', x: 110, y: 235, w: 150, label: 'folha: cliente 42', sub: '→ 30 linhas', tone: 'green' },
      { id: 'scan', x: 620, y: 145, w: 190, h: 200, label: 'Seq Scan', sub: 'lê 10.000.000 linhas', tone: 'coral' },
    ],
    edges: [
      { from: 'root', to: 'n1', label: '1', tone: 'green' },
      { from: 'root', to: 'n2', dashed: true },
      { from: 'root', to: 'n3', dashed: true },
      { from: 'n1', to: 'leaf', label: '2', tone: 'green' },
    ],
    notes: [{ x: 250, y: 300, text: 'WHERE cliente_id = 42', tone: 'neutral' }],
  },
  'sd11-09': {
    title: 'Caminho de uma escrita: LSM × B-tree',
    caption: 'LSM: anexa (WAL), guarda na memória, grava arquivo ordenado e compacta depois. B-tree: acha a página e reescreve no lugar.',
    height: 330,
    groups: [
      { x: 20, y: 30, w: 460, h: 290, label: 'LSM-tree (RocksDB, Cassandra)', tone: 'violet' },
      { x: 500, y: 30, w: 240, h: 290, label: 'B-tree (PostgreSQL, InnoDB)', tone: 'blue' },
    ],
    nodes: [
      { id: 'w', x: 80, y: 90, w: 90, label: 'escrita', tone: 'neutral' },
      { id: 'wal', x: 80, y: 190, w: 90, label: 'WAL', sub: 'anexa', tone: 'neutral' },
      { id: 'mem', x: 205, y: 90, w: 120, label: 'memtable', sub: 'ordenada, RAM', tone: 'violet' },
      { id: 'l0', x: 390, y: 90, w: 130, label: 'SSTables L0', sub: 'imutáveis', tone: 'violet' },
      { id: 'l1', x: 390, y: 200, w: 130, label: 'SSTables L1', sub: 'sem duplicatas', tone: 'violet' },
      { id: 'rd', x: 210, y: 270, w: 150, label: 'leitura', sub: 'memtable → L0 → L1', tone: 'amber' },
      { id: 'bw', x: 620, y: 80, w: 100, label: 'escrita', tone: 'neutral' },
      { id: 'bwal', x: 620, y: 150, w: 100, label: 'WAL', tone: 'neutral' },
      { id: 'bp', x: 620, y: 220, w: 170, label: 'página folha 8 KB', sub: 'reescrita no lugar', tone: 'blue' },
      { id: 'bs', x: 620, y: 290, w: 170, label: 'divide se encher', tone: 'blue' },
    ],
    edges: [
      { from: 'w', to: 'mem' },
      { from: 'w', to: 'wal', dashed: true },
      { from: 'mem', to: 'l0', label: 'flush', tone: 'violet' },
      { from: 'l0', to: 'l1', label: 'compacta', tone: 'violet' },
      { from: 'bw', to: 'bwal' },
      { from: 'bwal', to: 'bp' },
      { from: 'bp', to: 'bs', dashed: true },
    ],
  },
  'sd11-10': {
    title: 'Uma fonte da verdade, bancos derivados',
    caption: 'O banco operacional é a fonte. Um log de mudanças (CDC) alimenta os motores feitos para cada pergunta. Nada de gravar em dois lugares pelo código.',
    height: 320,
    nodes: [
      { id: 'app', x: 80, y: 160, w: 110, label: 'Serviço', tone: 'neutral' },
      { id: 'pg', x: 240, y: 160, w: 140, h: 70, label: 'PostgreSQL', sub: 'fonte da verdade', tone: 'green' },
      { id: 'cdc', x: 410, y: 160, w: 130, h: 70, label: 'CDC → log', sub: 'Debezium / Kafka', tone: 'violet' },
      { id: 'es', x: 640, y: 50, w: 180, label: 'Busca textual', sub: 'índice invertido', tone: 'blue' },
      { id: 'olap', x: 640, y: 125, w: 180, label: 'Colunar', sub: 'painéis, BI', tone: 'amber' },
      { id: 'cache', x: 640, y: 200, w: 180, label: 'Cache', sub: 'leitura < 1 ms', tone: 'coral' },
      { id: 'graph', x: 640, y: 275, w: 180, label: 'Grafo / vetor', sub: 'recomendação', tone: 'neutral' },
    ],
    edges: [
      { from: 'app', to: 'pg', label: 'grava' },
      { from: 'pg', to: 'cdc' },
      { from: 'cdc', to: 'es', tone: 'violet' },
      { from: 'cdc', to: 'olap', tone: 'violet' },
      { from: 'cdc', to: 'cache', tone: 'violet' },
      { from: 'cdc', to: 'graph', tone: 'violet' },
    ],
  },
  'sd11-11': {
    title: 'Síncrono no caminho crítico, assíncrono no resto',
    caption: 'Estoque e pagamento respondem antes do "pedido confirmado". Nota fiscal e e-mail saem por outbox + fila, com consumidores idempotentes.',
    height: 320,
    nodes: [
      { id: 'u', x: 70, y: 160, w: 100, label: 'Usuário', tone: 'neutral' },
      { id: 'o', x: 220, y: 160, w: 120, h: 70, label: 'Pedidos', sub: 'grava + outbox', tone: 'green' },
      { id: 'st', x: 400, y: 60, w: 120, label: 'Estoque', sub: 'gRPC', tone: 'blue' },
      { id: 'pay', x: 400, y: 130, w: 120, label: 'Pagamento', sub: 'REST', tone: 'blue' },
      { id: 'q', x: 400, y: 240, w: 120, h: 60, label: 'Fila / Kafka', sub: 'at-least-once', tone: 'violet' },
      { id: 'nf', x: 640, y: 200, w: 150, label: 'Nota fiscal', sub: 'idempotente', tone: 'violet' },
      { id: 'mail', x: 640, y: 280, w: 150, label: 'E-mail', sub: 'idempotente', tone: 'violet' },
    ],
    edges: [
      { from: 'u', to: 'o' },
      { from: 'o', to: 'st', label: 'espera', tone: 'blue' },
      { from: 'o', to: 'pay', label: 'espera', tone: 'blue' },
      { from: 'o', to: 'q', label: 'publica', tone: 'violet', dashed: true },
      { from: 'q', to: 'nf', tone: 'violet' },
      { from: 'q', to: 'mail', tone: 'violet' },
    ],
  },
};

function box(n: DNode) {
  const w = n.w ?? 110;
  const h = n.h ?? (n.sub ? 48 : 36);
  return { x: n.x - w / 2, y: n.y - h / 2, w, h };
}

/** Ponto na borda do retângulo na direção de (tx, ty). */
function anchor(n: DNode, tx: number, ty: number) {
  const b = box(n);
  const dx = tx - n.x;
  const dy = ty - n.y;
  if (dx === 0 && dy === 0) return { x: n.x, y: n.y };
  const sx = b.w / 2 / Math.abs(dx || 1e-9);
  const sy = b.h / 2 / Math.abs(dy || 1e-9);
  const s = Math.min(sx, sy);
  return { x: n.x + dx * s, y: n.y + dy * s };
}

export function SD11Diagram({ id }: { id: string }) {
  const spec = SPECS[id];
  if (!spec) return null;
  const byId = Object.fromEntries(spec.nodes.map((n) => [n.id, n]));
  const markerTones: Tone[] = ['neutral', 'blue', 'green', 'amber', 'coral', 'violet'];

  const edges: ReactNode[] = spec.edges.map((e, i) => {
    const a = byId[e.from];
    const b = byId[e.to];
    if (!a || !b) return null;
    const p1 = anchor(a, b.x, b.y);
    const p2 = anchor(b, a.x, a.y);
    const tone = e.tone ?? 'neutral';
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;
    return (
      <g key={`e${i}`}>
        <line
          x1={p1.x}
          y1={p1.y}
          x2={p2.x}
          y2={p2.y}
          stroke={TONE_VAR[tone]}
          strokeOpacity={0.75}
          strokeWidth={1.6}
          strokeDasharray={e.dashed ? '5 4' : undefined}
          markerEnd={`url(#sd11-arrow-${tone})`}
        />
        {e.label && (
          <text x={mx} y={my - 6} textAnchor="middle" className="sd11-edge-label" fill={TONE_VAR[tone]}>
            {e.label}
          </text>
        )}
      </g>
    );
  });

  return (
    <figure className="card sd11-diagram" aria-label={`${spec.title}. ${spec.caption}`}>
      <div className="ai-visual-header">
        <span className="ai-visual-dot" />
        <span>Diagrama — {spec.title}</span>
      </div>
      <div className="sd11-svg-wrap">
        <svg viewBox={`0 0 ${W} ${spec.height}`} role="img" aria-hidden="true">
          <defs>
            {markerTones.map((t) => (
              <marker
                key={t}
                id={`sd11-arrow-${t}`}
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" fill={TONE_VAR[t]} />
              </marker>
            ))}
          </defs>
          {spec.groups?.map((g, i) => (
            <g key={`g${i}`}>
              <rect
                x={g.x}
                y={g.y}
                width={g.w}
                height={g.h}
                rx={14}
                fill="none"
                stroke={TONE_VAR[g.tone ?? 'neutral']}
                strokeOpacity={0.35}
                strokeDasharray="4 5"
              />
              <text x={g.x + 12} y={g.y + 16} className="sd11-group-label" fill={TONE_VAR[g.tone ?? 'neutral']}>
                {g.label}
              </text>
            </g>
          ))}
          {edges}
          {spec.nodes.map((n) => {
            const b = box(n);
            const tone = TONE_VAR[n.tone ?? 'neutral'];
            return (
              <g key={n.id}>
                <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={9} className="sd11-node" stroke={tone} />
                <rect x={b.x} y={b.y} width={4} height={b.h} rx={2} fill={tone} />
                <text x={n.x + 2} y={n.sub ? n.y - 3 : n.y + 4} textAnchor="middle" className="sd11-node-label">
                  {n.label}
                </text>
                {n.sub && (
                  <text x={n.x + 2} y={n.y + 13} textAnchor="middle" className="sd11-node-sub">
                    {n.sub}
                  </text>
                )}
              </g>
            );
          })}
          {spec.notes?.map((t, i) => (
            <text
              key={`t${i}`}
              x={t.x}
              y={t.y}
              textAnchor={t.anchor ?? 'middle'}
              className="sd11-note"
              fill={TONE_VAR[t.tone ?? 'neutral']}
            >
              {t.text}
            </text>
          ))}
        </svg>
      </div>
      <figcaption className="diagram-caption">{spec.caption}</figcaption>
    </figure>
  );
}

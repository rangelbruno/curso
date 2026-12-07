import { useMemo, useState, type ReactNode } from 'react';
import { FlaskConical, RotateCcw, StepForward } from 'lucide-react';
import { SD11_META, type SD11LabTab } from '../data/sd11Data';

/* ───────────────────────── utilidades ───────────────────────── */

const fmt = (n: number, d = 0) =>
  n.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });

function Slider(props: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  display?: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="input-card sd11-slider">
      <span className="input-label">
        {props.label}: <strong>{props.display ?? `${fmt(props.value, props.step && props.step < 1 ? 1 : 0)}${props.suffix ?? ''}`}</strong>
      </span>
      <input
        type="range"
        min={props.min}
        max={props.max}
        step={props.step ?? 1}
        value={props.value}
        onChange={(e) => props.onChange(Number(e.target.value))}
      />
    </label>
  );
}

function Bar(props: { label: string; value: string; pct: number; color: string }) {
  return (
    <div className="stat-bar-row">
      <div className="stat-bar-label">
        <span>{props.label}</span>
        <strong>{props.value}</strong>
      </div>
      <div className="stat-bar-track">
        <div
          className="stat-bar-fill"
          style={{ width: `${Math.max(1.5, Math.min(100, props.pct))}%`, background: props.color }}
        />
      </div>
    </div>
  );
}

function Panel(props: { title: string; intro: string; children: ReactNode }) {
  return (
    <section className="card">
      <h2 className="card-title">{props.title}</h2>
      <p className="sd11-intro">{props.intro}</p>
      {props.children}
    </section>
  );
}

/** gerador pseudoaleatório determinístico (mulberry32) */
function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ───────────────────────── 01 — o diagrama ───────────────────────── */

const PARTS = [
  { id: 'lb', label: 'Balanceador' },
  { id: 'svc', label: 'Serviço' },
  { id: 'cache', label: 'Cache' },
  { id: 'db', label: 'Banco primário' },
  { id: 'rep', label: 'Réplica de leitura' },
  { id: 'q', label: 'Fila' },
  { id: 'wk', label: 'Workers' },
] as const;
type PartId = (typeof PARTS)[number]['id'];

function LabDiagram() {
  const [down, setDown] = useState<PartId | null>('db');
  const [copies, setCopies] = useState<Record<PartId, boolean>>({
    lb: true,
    svc: true,
    cache: false,
    db: false,
    rep: false,
    q: false,
    wk: false,
  });
  const ok = (p: PartId) => down !== p || copies[p];
  const read = ok('lb') && ok('svc') && (ok('cache') || ok('db') || ok('rep'));
  const readDegraded = read && !(ok('cache') && ok('db'));
  const write = ok('lb') && ok('svc') && ok('db');
  const async = ok('q') && ok('wk');

  const status = (good: boolean, warn = false) =>
    good ? (warn ? ['Degradado', 'var(--accent-amber)'] : ['Funciona', 'var(--accent-green)']) : ['Parado', 'var(--accent-coral)'];

  const rows: [string, boolean, boolean][] = [
    ['Leitura (ver cardápio)', read, readDegraded],
    ['Escrita (fazer pedido)', write, false],
    ['Assíncrono (e-mail, NF)', async, false],
  ];

  return (
    <Panel
      title="01 — Derrube uma peça"
      intro="Escolha a peça que cai. Marque quais peças têm cópia. Veja o que continua funcionando. É o passo 5 do roteiro: achar os pontos sem cópia."
    >
      <div className="grid-2">
        <div className="sub-card">
          <div className="input-label">Peça que cai</div>
          <div className="sd11-chip-row">
            {PARTS.map((p) => (
              <button key={p.id} className={`tab-btn ${down === p.id ? 'active' : ''}`} onClick={() => setDown(p.id)}>
                {p.label}
              </button>
            ))}
            <button className={`tab-btn ${down === null ? 'active' : ''}`} onClick={() => setDown(null)}>
              Nenhuma
            </button>
          </div>
          <div className="input-label" style={{ marginTop: 14 }}>Tem cópia (redundância)?</div>
          <div className="sd11-check-grid">
            {PARTS.map((p) => (
              <label key={p.id} className="sd11-check">
                <input
                  type="checkbox"
                  checked={copies[p.id]}
                  onChange={() => setCopies({ ...copies, [p.id]: !copies[p.id] })}
                />
                {p.label}
              </label>
            ))}
          </div>
        </div>
        <div className="sub-card">
          <div className="input-label">Resultado</div>
          {rows.map(([label, good, warn]) => {
            const [txt, color] = status(good, warn);
            return (
              <div key={label} className="sd11-result-row">
                <span>{label}</span>
                <strong style={{ color }}>{txt}</strong>
              </div>
            );
          })}
          <p className="sd11-hint">
            {down === 'db' && !copies.db
              ? 'Sem cópia do primário, ninguém faz pedido. A réplica ainda serve leitura. Solução: failover automático para uma réplica.'
              : down === 'cache'
                ? 'Sem cache, a leitura cai no banco. Funciona, mas mais lenta e com mais carga no banco.'
                : down === 'q' || down === 'wk'
                  ? 'O pedido continua. Só o trabalho em segundo plano atrasa. É a vantagem da fila.'
                  : 'Teste outras combinações. Toda peça sem cópia no caminho da escrita é um ponto único de falha.'}
          </p>
        </div>
      </div>
    </Panel>
  );
}

/* ───────────────────────── 02 — percentis ───────────────────────── */

function LabPercentis() {
  const [base, setBase] = useState(80);
  const [slowPct, setSlowPct] = useState(2);
  const [slowMs, setSlowMs] = useState(2000);
  const [fanout, setFanout] = useState(20);

  const stats = useMemo(() => {
    const r = rng(7);
    const n = 5000;
    const xs: number[] = [];
    for (let i = 0; i < n; i++) {
      const jitter = base * (0.5 + r() * 1.0);
      xs.push(r() < slowPct / 100 ? slowMs * (0.6 + r() * 0.8) : jitter);
    }
    xs.sort((a, b) => a - b);
    const p = (q: number) => xs[Math.min(n - 1, Math.floor(q * n))];
    const mean = xs.reduce((s, x) => s + x, 0) / n;
    return { mean, p50: p(0.5), p95: p(0.95), p99: p(0.99), max: xs[n - 1] };
  }, [base, slowPct, slowMs]);

  const pAny = 1 - Math.pow(1 - slowPct / 100, fanout);
  const top = stats.max;

  return (
    <Panel
      title="02 — Média × percentis"
      intro="Ajuste a fração de requisições lentas. Veja como a média quase não muda, mas o p99 explode. Depois aumente o fan-out: quantas chamadas uma tela faz."
    >
      <div className="grid-2">
        <Slider label="Tempo normal" value={base} min={20} max={300} step={10} suffix=" ms" onChange={setBase} />
        <Slider label="Requisições lentas" value={slowPct} min={0} max={10} step={0.5} suffix="%" onChange={setSlowPct} />
        <Slider label="Tempo da lenta" value={slowMs} min={300} max={5000} step={100} suffix=" ms" onChange={setSlowMs} />
        <Slider label="Chamadas por tela (fan-out)" value={fanout} min={1} max={100} onChange={setFanout} />
      </div>
      <div className="sub-card" style={{ marginTop: 14 }}>
        <Bar label="Média" value={`${fmt(stats.mean)} ms`} pct={(stats.mean / top) * 100} color="var(--text-muted)" />
        <Bar label="p50 (mediana)" value={`${fmt(stats.p50)} ms`} pct={(stats.p50 / top) * 100} color="var(--accent-green)" />
        <Bar label="p95" value={`${fmt(stats.p95)} ms`} pct={(stats.p95 / top) * 100} color="var(--accent-amber)" />
        <Bar label="p99" value={`${fmt(stats.p99)} ms`} pct={(stats.p99 / top) * 100} color="var(--accent-coral)" />
      </div>
      <div className={`callout ${pAny > 0.3 ? 'danger' : pAny > 0.1 ? 'warn' : 'ok'}`}>
        Uma tela com {fanout} chamadas pega pelo menos uma lenta em <strong>{fmt(pAny * 100, 1)}%</strong> das vezes
        (1 − (1 − {fmt(slowPct / 100, 3)})<sup>{fanout}</sup>).
      </div>
    </Panel>
  );
}

/* ───────────────────────── 03 — falhas ───────────────────────── */

function LabFalhas() {
  const [layers, setLayers] = useState(3);
  const [retries, setRetries] = useState(3);
  const [onlyEdge, setOnlyEdge] = useState(false);
  const [breaker, setBreaker] = useState(false);

  const perLayer = retries + 1;
  const amplification = onlyEdge ? perLayer : Math.pow(perLayer, layers);
  const effective = breaker ? Math.min(amplification, 1) : amplification;

  return (
    <Panel
      title="03 — Tempestade de retentativas"
      intro="O banco está lento e toda chamada dá timeout. Cada camada tenta de novo. Veja quantas requisições chegam ao banco para cada clique do usuário."
    >
      <div className="grid-2">
        <Slider label="Camadas entre usuário e banco" value={layers} min={1} max={5} onChange={setLayers} />
        <Slider label="Novas tentativas por camada" value={retries} min={0} max={5} onChange={setRetries} />
      </div>
      <div className="sd11-chip-row" style={{ marginTop: 12 }}>
        <label className="sd11-check">
          <input type="checkbox" checked={onlyEdge} onChange={() => setOnlyEdge(!onlyEdge)} />
          Retentar só na camada da borda
        </label>
        <label className="sd11-check">
          <input type="checkbox" checked={breaker} onChange={() => setBreaker(!breaker)} />
          Circuit breaker aberto (falha rápida)
        </label>
      </div>
      <div className="sd11-big-number">
        <span>{fmt(effective)}</span> requisição(ões) no banco por clique
      </div>
      <p className="sd11-hint">
        {breaker
          ? 'Com o circuit breaker aberto, as camadas param de chamar o banco e respondem erro na hora. O banco ganha tempo para se recuperar.'
          : onlyEdge
            ? `Retentando só na borda: ${perLayer} chamadas, em vez de ${fmt(Math.pow(perLayer, layers))}. Some espera exponencial com jitter.`
            : `Conta: (${retries} + 1)^${layers} = ${fmt(amplification)}. A carga extra deixa o banco ainda mais lento.`}
      </p>
    </Panel>
  );
}

/* ───────────────────────── 04 — deploy ───────────────────────── */

function LabDeploy() {
  const [rpm, setRpm] = useState(10000);
  const [errRate, setErrRate] = useState(5);
  const [canary, setCanary] = useState(5);
  const [detect, setDetect] = useState(10);
  const [rollback, setRollback] = useState(15);

  const bad = (exposure: number, minutes: number) => rpm * minutes * (exposure / 100) * (errRate / 100);
  const strategies = [
    { name: 'Tudo de uma vez (big bang)', v: bad(100, detect + rollback), color: 'var(--accent-coral)', note: `100% exposto por ${detect + rollback} min (detectar + novo deploy de volta)` },
    { name: 'Canário', v: bad(canary, detect + rollback), color: 'var(--accent-amber)', note: `${canary}% exposto por ${detect + rollback} min` },
    { name: 'Canário + feature flag', v: bad(canary, detect + 1), color: 'var(--accent-green)', note: `${canary}% exposto por ${detect + 1} min (desligar a flag leva ~1 min)` },
  ];
  const max = Math.max(...strategies.map((s) => s.v), 1);

  return (
    <Panel
      title="04 — Quantas requisições quebram?"
      intro="Uma versão nova tem um bug que falha uma parte das requisições. Compare o estrago de cada estratégia de implantação."
    >
      <div className="grid-2">
        <Slider label="Requisições por minuto" value={rpm} min={1000} max={100000} step={1000} onChange={setRpm} />
        <Slider label="Requisições que o bug quebra" value={errRate} min={1} max={100} suffix="%" onChange={setErrRate} />
        <Slider label="Tráfego no canário" value={canary} min={1} max={50} suffix="%" onChange={setCanary} />
        <Slider label="Minutos até detectar" value={detect} min={1} max={60} suffix=" min" onChange={setDetect} />
        <Slider label="Minutos para refazer o deploy de volta" value={rollback} min={1} max={60} suffix=" min" onChange={setRollback} />
      </div>
      <div className="sub-card" style={{ marginTop: 14 }}>
        {strategies.map((s) => (
          <div key={s.name}>
            <Bar label={s.name} value={`${fmt(s.v)} requisições com erro`} pct={(s.v / max) * 100} color={s.color} />
            <div className="sd11-hint" style={{ marginTop: -6 }}>{s.note}</div>
          </div>
        ))}
      </div>
      <p className="sd11-hint">Detectar mais rápido (bons alertas) reduz todas as barras. Feature flag encurta a volta.</p>
    </Panel>
  );
}

/* ───────────────────────── 05 — escala ───────────────────────── */

const MACHINES = [
  { name: '4 vCPU', cap: 1000, cost: 150 },
  { name: '16 vCPU', cap: 4000, cost: 700 },
  { name: '64 vCPU', cap: 15000, cost: 3500 },
  { name: '192 vCPU', cap: 40000, cost: 13000 },
];

function LabEscala() {
  const [load, setLoad] = useState(6000);
  const [writePct, setWritePct] = useState(10);
  const [dbCap, setDbCap] = useState(3000);

  const vertical = MACHINES.find((m) => m.cap >= load);
  const small = MACHINES[0];
  const n = Math.ceil(load / small.cap) + 1; // +1 para tolerar a perda de uma
  const horizontalCost = n * small.cost;
  const writes = (load * writePct) / 100;
  const reads = load - writes;
  const dbOk = writes <= dbCap;

  return (
    <Panel
      title="05 — Máquina maior ou mais máquinas?"
      intro="Escolha a carga. Compare uma máquina grande com várias pequenas (com uma extra de folga). Depois olhe o banco: as escritas cabem num nó?"
    >
      <div className="grid-2">
        <Slider label="Carga" value={load} min={500} max={60000} step={500} suffix=" req/s" onChange={setLoad} />
        <Slider label="Escritas" value={writePct} min={1} max={60} suffix="%" onChange={setWritePct} />
        <Slider label="Escritas que o banco aguenta" value={dbCap} min={500} max={20000} step={500} suffix=" /s" onChange={setDbCap} />
      </div>
      <div className="grid-2" style={{ marginTop: 14 }}>
        <div className="sub-card">
          <div className="input-label">Vertical</div>
          {vertical ? (
            <>
              <div className="sd11-big-number"><span>{vertical.name}</span></div>
              <p className="sd11-hint">US$ {fmt(vertical.cost)}/mês (valores ilustrativos). Uma máquina só: se cair, tudo para.</p>
            </>
          ) : (
            <p className="callout danger">Nenhuma máquina à venda aguenta {fmt(load)} req/s. Este é o teto do scale up.</p>
          )}
        </div>
        <div className="sub-card">
          <div className="input-label">Horizontal</div>
          <div className="sd11-big-number"><span>{n} × {small.name}</span></div>
          <p className="sd11-hint">US$ {fmt(horizontalCost)}/mês (valores ilustrativos). Perder uma máquina não derruba o serviço.</p>
        </div>
      </div>
      <div className={`callout ${dbOk ? 'ok' : 'danger'}`}>
        Banco: {fmt(reads)} leituras/s e {fmt(writes)} escritas/s.{' '}
        {dbOk
          ? 'As escritas cabem num líder. Leituras: cache e réplicas.'
          : 'As escritas não cabem num líder. Mais cópias do serviço não resolvem: é hora de sharding.'}
      </div>
    </Panel>
  );
}

/* ───────────────────────── 06 — joins ───────────────────────── */

const JOIN_QUESTIONS = [
  { q: 'A tela principal lê um "pacote" inteiro por chave (pedido com itens, perfil completo)?', doc: 2, rel: 0 },
  { q: 'Existem relacionamentos muitos-para-muitos (alunos ↔ turmas, produtos ↔ categorias)?', doc: 0, rel: 2 },
  { q: 'O negócio pede relatórios e filtros novos com frequência?', doc: 0, rel: 2 },
  { q: 'Os registros têm formatos muito diferentes entre si (dados de fontes externas)?', doc: 2, rel: 0 },
  { q: 'Regras de integridade fortes (saldo, estoque) envolvem várias entidades na mesma transação?', doc: 0, rel: 2 },
  { q: 'A escala de escrita é enorme e o acesso é sempre pela mesma chave?', doc: 2, rel: 0 },
];

function LabJoins() {
  const [ans, setAns] = useState<Record<number, boolean>>({});
  const doc = JOIN_QUESTIONS.reduce((s, x, i) => s + (ans[i] ? x.doc : 0), 0);
  const rel = JOIN_QUESTIONS.reduce((s, x, i) => s + (ans[i] ? x.rel : 0), 0);
  const answered = Object.keys(ans).length;

  return (
    <Panel
      title="06 — Conte os JOINs do seu sistema"
      intro="Responda pensando num sistema real seu. O placar mostra para que lado as consultas puxam."
    >
      {JOIN_QUESTIONS.map((x, i) => (
        <div key={i} className="sd11-result-row">
          <span>{x.q}</span>
          <span className="tab-group">
            <button className={`tab-btn ${ans[i] === true ? 'active' : ''}`} onClick={() => setAns({ ...ans, [i]: true })}>Sim</button>
            <button className={`tab-btn ${ans[i] === false ? 'active' : ''}`} onClick={() => setAns({ ...ans, [i]: false })}>Não</button>
          </span>
        </div>
      ))}
      <div className="sub-card" style={{ marginTop: 14 }}>
        <Bar label="Relacional (SQL)" value={`${rel} pts`} pct={(rel / 6) * 100} color="var(--accent-amber)" />
        <Bar label="Documento / chave-valor" value={`${doc} pts`} pct={(doc / 6) * 100} color="var(--accent-blue)" />
        <p className="sd11-hint">
          {answered < 3
            ? 'Responda pelo menos 3 perguntas.'
            : rel > doc
              ? 'Suas consultas juntam entidades. Comece com relacional. Use colunas JSON para as partes flexíveis.'
              : doc > rel
                ? 'Suas consultas leem agregados por chave. Documento ou chave-valor combina. Modele pelos padrões de acesso.'
                : 'Empate. Um relacional com colunas JSON atende os dois lados e adia a decisão.'}
        </p>
      </div>
    </Panel>
  );
}

/* ───────────────────────── 07 — caixa eletrônico ───────────────────────── */

type CaixaMode = 'ingenuo' | 'atomico' | 'lock';
interface CaixaStep { who: 'Caixa' | 'App' | 'Banco'; text: string; saldo: number; sacado: number }

const CAIXA_SCRIPTS: Record<CaixaMode, CaixaStep[]> = {
  ingenuo: [
    { who: 'Caixa', text: 'SELECT saldo → 100', saldo: 100, sacado: 0 },
    { who: 'App', text: 'SELECT saldo → 100', saldo: 100, sacado: 0 },
    { who: 'Caixa', text: '100 ≥ 80. UPDATE saldo = 20. Libera R$ 80', saldo: 20, sacado: 80 },
    { who: 'App', text: '100 ≥ 80 (valor velho!). UPDATE saldo = 20. Libera R$ 80', saldo: 20, sacado: 160 },
    { who: 'Banco', text: 'Lost update: o banco mostra 20, mas saíram R$ 160 de R$ 100.', saldo: 20, sacado: 160 },
  ],
  atomico: [
    { who: 'Caixa', text: 'UPDATE … SET saldo = saldo − 80 WHERE saldo ≥ 80 → 1 linha', saldo: 20, sacado: 80 },
    { who: 'App', text: 'UPDATE … SET saldo = saldo − 80 WHERE saldo ≥ 80 → 0 linhas', saldo: 20, sacado: 80 },
    { who: 'App', text: '0 linhas alteradas → recusa: "saldo insuficiente"', saldo: 20, sacado: 80 },
    { who: 'Banco', text: 'Correto: o banco leu e gravou num passo só.', saldo: 20, sacado: 80 },
  ],
  lock: [
    { who: 'Caixa', text: 'BEGIN; SELECT saldo … FOR UPDATE → 100 (trava a linha)', saldo: 100, sacado: 0 },
    { who: 'App', text: 'BEGIN; SELECT saldo … FOR UPDATE → espera a trava…', saldo: 100, sacado: 0 },
    { who: 'Caixa', text: 'UPDATE saldo = 20; COMMIT. Libera R$ 80 (solta a trava)', saldo: 20, sacado: 80 },
    { who: 'App', text: 'Recebe a trava. Lê saldo → 20. 20 < 80 → recusa', saldo: 20, sacado: 80 },
    { who: 'Banco', text: 'Correto: o segundo saque esperou o primeiro.', saldo: 20, sacado: 80 },
  ],
};

function LabCaixa() {
  const [mode, setMode] = useState<CaixaMode>('ingenuo');
  const [step, setStep] = useState(0);
  const script = CAIXA_SCRIPTS[mode];
  const cur = step > 0 ? script[step - 1] : { saldo: 100, sacado: 0 };
  const done = step >= script.length;
  const change = (m: CaixaMode) => {
    setMode(m);
    setStep(0);
  };

  return (
    <Panel
      title="07 — Dois saques ao mesmo tempo"
      intro="Conta com R$ 100. Caixa e app sacam R$ 80 no mesmo segundo. Escolha a técnica e avance passo a passo."
    >
      <div className="tab-group">
        <button className={`tab-btn ${mode === 'ingenuo' ? 'active' : ''}`} onClick={() => change('ingenuo')}>Ler, depois gravar</button>
        <button className={`tab-btn ${mode === 'atomico' ? 'active' : ''}`} onClick={() => change('atomico')}>UPDATE atômico</button>
        <button className={`tab-btn ${mode === 'lock' ? 'active' : ''}`} onClick={() => change('lock')}>SELECT … FOR UPDATE</button>
      </div>
      <div className="grid-2" style={{ marginTop: 14 }}>
        <div className="sub-card">
          <ol className="sd11-steps">
            {script.map((s, i) => (
              <li key={i} className={i < step ? 'shown' : 'hidden'} data-who={s.who}>
                <strong>{s.who}:</strong> {i < step ? s.text : '…'}
              </li>
            ))}
          </ol>
          <div className="sd11-chip-row">
            <button className="btn primary" disabled={done} onClick={() => setStep(step + 1)}>
              <StepForward size={15} /> Próximo passo
            </button>
            <button className="btn" onClick={() => setStep(0)}>
              <RotateCcw size={15} /> Recomeçar
            </button>
          </div>
        </div>
        <div className="sub-card">
          <div className="sd11-result-row"><span>Saldo no banco</span><strong>R$ {cur.saldo}</strong></div>
          <div className="sd11-result-row">
            <span>Dinheiro liberado</span>
            <strong style={{ color: cur.sacado > 100 ? 'var(--accent-coral)' : 'var(--text)' }}>R$ {cur.sacado}</strong>
          </div>
          {done && (
            <div className={`callout ${mode === 'ingenuo' ? 'danger' : 'ok'}`}>
              {mode === 'ingenuo'
                ? 'Read committed não impede isso. O ciclo ler → calcular → gravar precisa ser atômico.'
                : 'Saldo nunca negativo. A regra (consistência) foi garantida pelo isolamento.'}
            </div>
          )}
        </div>
      </div>
    </Panel>
  );
}

/* ───────────────────────── 08 — índice ───────────────────────── */

function LabIndice() {
  const [exp, setExp] = useState(7);
  const [fanout, setFanout] = useState(500);
  const [indexes, setIndexes] = useState(3);
  const rows = Math.pow(10, exp);
  const levels = Math.max(1, Math.ceil(Math.log(rows) / Math.log(fanout)));
  const scanMs = rows / 1e6 * 300; // ~300 ms por milhão de linhas (ilustrativo)

  return (
    <Panel
      title="08 — Varredura × índice"
      intro="Mude o tamanho da tabela. A varredura cresce junto com a tabela. A busca no índice quase não muda. Depois some índices e veja o custo na escrita."
    >
      <div className="grid-2">
        <Slider label="Linhas na tabela" value={exp} min={3} max={10} display={fmt(rows)} onChange={setExp} />
        <Slider label="Ponteiros por página (fan-out)" value={fanout} min={50} max={1000} step={50} onChange={setFanout} />
        <Slider label="Índices na tabela" value={indexes} min={0} max={10} onChange={setIndexes} />
      </div>
      <div className="grid-2" style={{ marginTop: 14 }}>
        <div className="sub-card">
          <div className="input-label">Leitura: WHERE cliente_id = 42</div>
          <Bar label="Sem índice (Seq Scan)" value={`${fmt(rows)} linhas`} pct={100} color="var(--accent-coral)" />
          <Bar label="Com índice B-tree" value={`${levels} páginas`} pct={(levels / 10) * 100} color="var(--accent-green)" />
          <p className="sd11-hint">Varredura estimada: ~{scanMs >= 1000 ? `${fmt(scanMs / 1000, 1)} s` : `${fmt(scanMs)} ms`} (ilustrativo). Índice: poucos ms.</p>
        </div>
        <div className="sub-card">
          <div className="input-label">Escrita: INSERT de uma linha</div>
          <div className="sd11-big-number"><span>{1 + indexes}</span> estruturas atualizadas</div>
          <p className="sd11-hint">A tabela + {indexes} índice(s). Cada índice a mais deixa toda escrita mais cara e ocupa disco.</p>
        </div>
      </div>
    </Panel>
  );
}

/* ───────────────────────── 09 — LSM × B-tree ───────────────────────── */

const MEM_CAP = 4;

function LabLsm() {
  const [mem, setMem] = useState<number[]>([]);
  const [l0, setL0] = useState<number[][]>([]);
  const [l1, setL1] = useState<number[]>([]);
  const [userWrites, setUserWrites] = useState(0);
  const [diskWrites, setDiskWrites] = useState(0); // registros gravados em disco (sem contar WAL)
  const [btreePages, setBtreePages] = useState(0);
  const [probe, setProbe] = useState<string | null>(null);
  const [seq, setSeq] = useState(1);

  const write = () => {
    const r = rng(seq * 97);
    const key = 1 + Math.floor(r() * 20);
    setSeq(seq + 1);
    setUserWrites(userWrites + 1);
    setBtreePages(btreePages + 1 + (r() < 0.08 ? 2 : 0)); // página folha (+ divisão às vezes)
    const next = [...mem.filter((k) => k !== key), key].sort((a, b) => a - b);
    if (next.length >= MEM_CAP) {
      setL0([next, ...l0]);
      setDiskWrites(diskWrites + next.length);
      setMem([]);
    } else {
      setMem(next);
    }
  };

  const compact = () => {
    if (l0.length === 0) return;
    const merged = Array.from(new Set([...l1, ...l0.flat()])).sort((a, b) => a - b);
    setDiskWrites(diskWrites + merged.length);
    setL1(merged);
    setL0([]);
  };

  const read = () => {
    const key = 1 + Math.floor(Math.random() * 20);
    let checked = 1;
    if (mem.includes(key)) return setProbe(`Chave ${key}: achada na memtable (1 lugar olhado).`);
    for (const t of l0) {
      checked++;
      if (t.includes(key)) return setProbe(`Chave ${key}: achada numa SSTable L0 (${checked} lugares olhados).`);
    }
    if (l1.length) {
      checked++;
      if (l1.includes(key)) return setProbe(`Chave ${key}: achada na L1 (${checked} lugares olhados).`);
    }
    setProbe(`Chave ${key}: não existe (${checked} lugares olhados; um filtro de Bloom pularia a maioria).`);
  };

  const reset = () => {
    setMem([]); setL0([]); setL1([]); setUserWrites(0); setDiskWrites(0); setBtreePages(0); setProbe(null); setSeq(1);
  };

  const wa = userWrites ? diskWrites / userWrites : 0;

  return (
    <Panel
      title="09 — Grave chaves numa LSM-tree"
      intro={`Cada clique grava uma chave (1 a 20). A memtable guarda ${MEM_CAP} chaves e depois vira uma SSTable. Compacte para juntar arquivos. Leia uma chave e conte os lugares olhados.`}
    >
      <div className="sd11-chip-row">
        <button className="btn primary" onClick={write}>Gravar chave</button>
        <button className="btn" onClick={compact} disabled={l0.length === 0}>Compactar L0 → L1</button>
        <button className="btn" onClick={read}>Ler chave aleatória</button>
        <button className="btn" onClick={reset}><RotateCcw size={15} /> Zerar</button>
      </div>
      <div className="sd11-lsm">
        <div className="sd11-lsm-level">
          <span className="input-label">Memtable (RAM)</span>
          <div className="sd11-keys">{mem.length ? mem.map((k) => <i key={k}>{k}</i>) : <em>vazia</em>}</div>
        </div>
        <div className="sd11-lsm-level">
          <span className="input-label">L0 — {l0.length} SSTable(s)</span>
          {l0.length ? l0.map((t, i) => (
            <div key={i} className="sd11-keys">{t.map((k) => <i key={k}>{k}</i>)}</div>
          )) : <div className="sd11-keys"><em>nenhuma</em></div>}
        </div>
        <div className="sd11-lsm-level">
          <span className="input-label">L1 — compactada</span>
          <div className="sd11-keys">{l1.length ? l1.map((k) => <i key={k}>{k}</i>) : <em>vazia</em>}</div>
        </div>
      </div>
      {probe && <div className="callout warn">{probe}</div>}
      <div className="grid-2">
        <div className="sub-card">
          <div className="input-label">LSM</div>
          <div className="sd11-result-row"><span>Escritas do usuário</span><strong>{userWrites}</strong></div>
          <div className="sd11-result-row"><span>Registros gravados em disco (flush + compactação)</span><strong>{diskWrites}</strong></div>
          <div className="sd11-result-row"><span>Amplificação de escrita</span><strong>{fmt(wa, 2)}×</strong></div>
        </div>
        <div className="sub-card">
          <div className="input-label">B-tree (mesmas escritas)</div>
          <div className="sd11-result-row"><span>Páginas inteiras reescritas</span><strong>{btreePages}</strong></div>
          <p className="sd11-hint">Cada escrita reescreve uma página (ex.: 8 KB), mesmo para mudar poucos bytes. A LSM grava em lote e em sequência, mas regrava na compactação.</p>
        </div>
      </div>
    </Panel>
  );
}

/* ───────────────────────── 10 — banco certo ───────────────────────── */

const DB_OPTIONS = ['Relacional', 'Busca textual', 'Colunar', 'Cache em memória', 'Grafo', 'Série temporal', 'Vetorial'];
const DB_QUESTIONS = [
  { q: 'Transferir dinheiro entre duas contas sem perder centavo.', a: 'Relacional' },
  { q: 'Buscar "piza" e achar "pizza", ordenado por relevância.', a: 'Busca textual' },
  { q: 'Somar 400 milhões de vendas por região em 1 segundo.', a: 'Colunar' },
  { q: 'Responder a sessão do usuário em menos de 1 ms.', a: 'Cache em memória' },
  { q: '"Amigos de amigos que trabalham na mesma empresa."', a: 'Grafo' },
  { q: 'Guardar a temperatura de 50 mil sensores a cada segundo.', a: 'Série temporal' },
  { q: 'Achar documentos com significado parecido a uma pergunta (RAG).', a: 'Vetorial' },
];

function LabBanco() {
  const [ans, setAns] = useState<Record<number, string>>({});
  const right = DB_QUESTIONS.filter((x, i) => ans[i] === x.a).length;
  return (
    <Panel
      title="10 — Qual motor para qual pergunta?"
      intro="Escolha o tipo de banco que combina melhor com cada pergunta. Lembre: o relacional faz quase tudo. A escolha é sobre o motor feito para isso."
    >
      <div className="pill" style={{ marginBottom: 12 }}>Acertos: {right}/{DB_QUESTIONS.length}</div>
      {DB_QUESTIONS.map((x, i) => (
        <div key={i} className="sd11-result-row sd11-db-row">
          <span>{x.q}</span>
          <select
            className="num-input"
            value={ans[i] ?? ''}
            onChange={(e) => setAns({ ...ans, [i]: e.target.value })}
            aria-label={`Motor para: ${x.q}`}
          >
            <option value="" disabled>Escolha…</option>
            {DB_OPTIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
          {ans[i] && (
            <strong style={{ color: ans[i] === x.a ? 'var(--accent-green)' : 'var(--accent-coral)' }}>
              {ans[i] === x.a ? '✓' : `→ ${x.a}`}
            </strong>
          )}
        </div>
      ))}
    </Panel>
  );
}

/* ───────────────────────── 11 — comunicação ───────────────────────── */

function LabComunicacao() {
  const [services, setServices] = useState(5);
  const [avail, setAvail] = useState(99.9);
  const [asyncCount, setAsyncCount] = useState(2);
  const [idem, setIdem] = useState(false);
  const [deliveries, setDeliveries] = useState(0);
  const [processed, setProcessed] = useState<Set<string>>(new Set());
  const [emails, setEmails] = useState(0);

  const a = avail / 100;
  const asyncN = Math.min(asyncCount, services - 1);
  const critical = services - asyncN;
  const syncAll = Math.pow(a, services);
  const syncCritical = Math.pow(a, critical);
  const downMin = (x: number) => (1 - x) * 30 * 24 * 60;

  const deliver = () => {
    const id = 'pedido-123';
    setDeliveries(deliveries + 1);
    if (idem && processed.has(id)) return;
    setEmails(emails + 1);
    setProcessed(new Set(processed).add(id));
  };
  const resetMsg = () => { setDeliveries(0); setEmails(0); setProcessed(new Set()); };

  return (
    <Panel
      title="11 — Cadeia síncrona × fila"
      intro="Um pedido passa por vários serviços. Em cadeia síncrona, as disponibilidades se multiplicam. Tire da cadeia o que não precisa responder na hora."
    >
      <div className="grid-2">
        <Slider label="Serviços chamados no pedido" value={services} min={1} max={10} onChange={setServices} />
        <Slider label="Disponibilidade de cada um" value={avail} min={99} max={99.99} step={0.01} display={`${fmt(avail, 2)}%`} onChange={setAvail} />
        <Slider label="Quantos viram mensagem na fila" value={asyncN} min={0} max={Math.max(0, services - 1)} onChange={setAsyncCount} />
      </div>
      <div className="sub-card" style={{ marginTop: 14 }}>
        <Bar label="Tudo síncrono" value={`${fmt(syncAll * 100, 3)}% • ${fmt(downMin(syncAll))} min fora/mês`} pct={100} color="var(--accent-coral)" />
        <Bar label={`Só ${critical} no caminho crítico`} value={`${fmt(syncCritical * 100, 3)}% • ${fmt(downMin(syncCritical))} min fora/mês`} pct={(downMin(syncCritical) / Math.max(downMin(syncAll), 1e-9)) * 100} color="var(--accent-green)" />
        <p className="sd11-hint">A barra mostra os minutos fora do ar por mês. Os serviços na fila podem cair sem parar o pedido: a mensagem espera.</p>
      </div>

      <h3 className="sd11-h3">Entrega "pelo menos uma vez"</h3>
      <p className="sd11-intro">A fila entrega a mesma mensagem de novo quando o consumidor cai antes de confirmar. Clique várias vezes em "Entregar".</p>
      <div className="sd11-chip-row">
        <button className="btn primary" onClick={deliver}>Entregar "pagamento aprovado #123"</button>
        <label className="sd11-check">
          <input type="checkbox" checked={idem} onChange={() => { setIdem(!idem); resetMsg(); }} />
          Consumidor idempotente (guarda ids processados)
        </label>
        <button className="btn" onClick={resetMsg}><RotateCcw size={15} /> Zerar</button>
      </div>
      <div className="grid-2" style={{ marginTop: 12 }}>
        <div className="sub-card"><div className="sd11-result-row"><span>Entregas da mensagem</span><strong>{deliveries}</strong></div></div>
        <div className="sub-card">
          <div className="sd11-result-row">
            <span>E-mails enviados ao cliente</span>
            <strong style={{ color: emails > 1 ? 'var(--accent-coral)' : 'var(--accent-green)' }}>{emails}</strong>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* ───────────────────────── página do laboratório ───────────────────────── */

const TAB_LABEL: Record<SD11LabTab, string> = {
  diagrama: '01 Diagrama',
  percentis: '02 Percentis',
  falhas: '03 Retentativas',
  deploy: '04 Deploy',
  escala: '05 Escala',
  joins: '06 JOINs',
  caixa: '07 Caixa eletrônico',
  indice: '08 Índice',
  lsm: '09 LSM × B-tree',
  banco: '10 Banco certo',
  comunicacao: '11 Comunicação',
};

export function SD11LabView({ initialTab = 'diagrama' }: { initialTab?: SD11LabTab }) {
  const [tab, setTab] = useState<SD11LabTab>(initialTab);
  return (
    <div>
      <div className="top-meta">
        <span className="pill coral"><FlaskConical size={13} /> Laboratório — 11 conceitos</span>
        <span className="pill">{SD11_META.find((m) => m.labTab === tab)?.level}</span>
      </div>
      <h1 className="module-title">Laboratório: mexa para entender</h1>
      <p className="module-lead">
        Um simulador para cada conceito. Os números são ilustrativos: servem para ver a forma do problema, não para
        dimensionar produção.
      </p>
      <div className="tab-group sd11-tabs" role="tablist">
        {(Object.keys(TAB_LABEL) as SD11LabTab[]).map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {TAB_LABEL[t]}
          </button>
        ))}
      </div>
      {tab === 'diagrama' && <LabDiagram />}
      {tab === 'percentis' && <LabPercentis />}
      {tab === 'falhas' && <LabFalhas />}
      {tab === 'deploy' && <LabDeploy />}
      {tab === 'escala' && <LabEscala />}
      {tab === 'joins' && <LabJoins />}
      {tab === 'caixa' && <LabCaixa />}
      {tab === 'indice' && <LabIndice />}
      {tab === 'lsm' && <LabLsm />}
      {tab === 'banco' && <LabBanco />}
      {tab === 'comunicacao' && <LabComunicacao />}
    </div>
  );
}

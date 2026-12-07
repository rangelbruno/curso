import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Cpu,
  FlaskConical,
  Layers,
  Plug,
  Search,
  Sparkles,
  Wrench,
} from 'lucide-react';

type LabTab = 'tokens' | 'context' | 'search' | 'tools';

const TOKEN_COLORS = ['#f3b493', '#efca62', '#72b3a5', '#f8edd2', '#c5b2fa'];

function tokenizePtBr(text: string): { text: string; id: number; color: string }[] {
  if (!text) return [];
  const rawParts = text.match(/(\s+|[A-Za-zÀ-ÖØ-öø-ÿ]+|\d+|[^\sA-Za-zÀ-ÖØ-öø-ÿ\d])/g) ?? [];
  const out: { text: string; id: number; color: string }[] = [];

  for (const part of rawParts) {
    if (/^\s+$/.test(part)) {
      continue;
    }
    if (part.length <= 4 || /^\d+$/.test(part) || /^[^\wÀ-ÿ]$/.test(part)) {
      out.push({
        text: part,
        id: deterministicId(part),
        color: TOKEN_COLORS[out.length % TOKEN_COLORS.length],
      });
    } else {
      // Simula divisão subpalavra típica de BPE em português
      let i = 0;
      while (i < part.length) {
        const remaining = part.length - i;
        const sliceLen = remaining > 6 ? 4 : remaining > 4 ? 3 : remaining;
        const chunk = part.slice(i, i + sliceLen);
        out.push({
          text: chunk,
          id: deterministicId(chunk),
          color: TOKEN_COLORS[out.length % TOKEN_COLORS.length],
        });
        i += sliceLen;
      }
    }
  }
  return out;
}

function deterministicId(chunk: string): number {
  let hash = 2166136261;
  for (let i = 0; i < chunk.length; i++) {
    hash ^= chunk.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash) % 49999;
}

const CONTEXT_BLOCKS = [
  { id: 'system', label: 'Instruções de Sistema', tokens: 420, priority: 'Essencial', color: '#ed7457' },
  { id: 'rag', label: '3 Trechos Recuperados via RAG', tokens: 980, priority: 'Evidência', color: '#4c9b91' },
  { id: 'history-old', label: 'Histórico Antigo (Turnos 1–6)', tokens: 1350, priority: 'Resumível', color: '#8a74b9' },
  { id: 'history-new', label: 'Últimas 2 Mensagens do Usuário', tokens: 340, priority: 'Recente', color: '#e0ad42' },
  { id: 'code', label: 'Arquivo anexo (checkout.ts)', tokens: 1240, priority: 'Código', color: '#5c84b8' },
  { id: 'reply', label: 'Espaço Reservado para Resposta', tokens: 600, priority: 'Saída', color: '#e4839d' },
];

const SEMANTIC_SCENARIOS = [
  {
    id: 'quiet',
    query: 'lugar silencioso para trabalhar',
    results: [
      { title: 'Café calmo com tomadas e Wi-Fi', keywords: 0, semantic: 0.94, note: 'Mesma intenção sem repetir nenhuma palavra' },
      { title: 'Mesa reservada na biblioteca municipal', keywords: 0, semantic: 0.89, note: 'Sinônimo forte de ambiente sem ruído' },
      { title: 'Coworking com cabines acústicas', keywords: 1, semantic: 0.84, note: 'Captura o objetivo de foco' },
      { title: 'Escritório movimentado no centro', keywords: 0, semantic: 0.28, note: 'Ambiente corporativo, mas oposto ao silêncio' },
    ],
  },
  {
    id: 'refund',
    query: 'quero devolver minha compra e receber o valor',
    results: [
      { title: 'Política de reembolso em até 7 dias', keywords: 0, semantic: 0.95, note: 'Conecta "devolver + valor" a "reembolso"' },
      { title: 'Como solicitar estorno no cartão', keywords: 0, semantic: 0.91, note: 'Entende que estorno é equivalente financeiro' },
      { title: 'Troca de tamanho na loja física', keywords: 0, semantic: 0.62, note: 'Relacionado a pós-venda, mas sem devolução de dinheiro' },
      { title: 'Catálogo de promoções de inverno', keywords: 0, semantic: 0.14, note: 'Assunto distante no mapa vetorial' },
    ],
  },
  {
    id: 'jacket',
    query: 'jaqueta de chuva para pedalar',
    results: [
      { title: 'Corta-vento impermeável refletivo para ciclismo', keywords: 0, semantic: 0.93, note: 'Relaciona "pedalar" a "ciclismo" e "chuva" a "impermeável"' },
      { title: 'Capa leve respirável para trilha', keywords: 0, semantic: 0.81, note: 'Proteção contra água com mobilidade' },
      { title: 'Jaqueta jeans clássica azul', keywords: 1, semantic: 0.34, note: 'Tem a palavra "jaqueta", mas não serve para chuva' },
    ],
  },
];

const TOOL_SCENARIOS = [
  {
    id: 'calendar',
    userPrompt: 'Estou livre na sexta-feira às 14h para uma reunião?',
    thought: 'Não sei a agenda ao vivo do usuário. Preciso consultar a ferramenta de calendário via MCP.',
    toolName: 'agenda.consultar_horarios',
    argsJson: '{\n  "data": "sexta-feira",\n  "fuso": "America/Sao_Paulo"\n}',
    toolOutput: '{\n  "ocupado": ["10:00-11:30", "16:00-17:00"],\n  "livre_as_14h": true\n}',
    finalAnswer: 'Sim! Sua sexta-feira está livre às 14h00 (seus compromissos são apenas 10h00–11h30 e 16h00–17h00). Quer que eu crie o convite?',
  },
  {
    id: 'stock',
    userPrompt: 'Temos a jaqueta impermeável tamanho M em estoque?',
    thought: 'Estoque muda em tempo real. Vou chamar a ferramenta de inventário antes de responder.',
    toolName: 'estoque.buscar_sku',
    argsJson: '{\n  "produto": "jaqueta impermeável",\n  "tamanho": "M"\n}',
    toolOutput: '{\n  "sku": "JQT-IMP-M",\n  "unidades": 7,\n  "deposito": "SP-Centro"\n}',
    finalAnswer: 'Sim, constam 7 unidades disponíveis da jaqueta impermeável tamanho M (SKU JQT-IMP-M) no depósito SP-Centro.',
  },
  {
    id: 'rag-mcp',
    userPrompt: 'Quantos dias de licença parental a empresa oferece?',
    thought: 'Essa é uma regra privada da organização. Vou buscar no servidor MCP de documentos internos.',
    toolName: 'docs_internos.buscar',
    argsJson: '{\n  "consulta": "licença parental dias",\n  "colecao": "manual-rh"\n}',
    toolOutput: '{\n  "fonte": "Manual_RH_2026.pdf#p14",\n  "trecho": "A política garante 12 semanas remuneradas..."\n}',
    finalAnswer: 'De acordo com o Manual de RH (pág. 14), a empresa oferece 12 semanas de licença parental remunerada.',
  },
];

interface AIAdventLabViewProps {
  onBackToCalendar: () => void;
}

export function AIAdventLabView({ onBackToCalendar }: AIAdventLabViewProps) {
  const [tab, setTab] = useState<LabTab>('tokens');
  const [tokenText, setTokenText] = useState('Inesquecível! Como a IA lê português?');
  const [windowLimit, setWindowLimit] = useState<number>(4096);
  const [activeBlocks, setActiveBlocks] = useState<Record<string, boolean>>({
    system: true,
    rag: true,
    'history-old': true,
    'history-new': true,
    code: true,
    reply: true,
  });
  const [searchScenarioId, setSearchScenarioId] = useState<string>(SEMANTIC_SCENARIOS[0].id);
  const [toolScenarioId, setToolScenarioId] = useState<string>(TOOL_SCENARIOS[0].id);
  const [toolStep, setToolStep] = useState<number>(4);

  const tokens = useMemo(() => tokenizePtBr(tokenText), [tokenText]);
  const wordCount = useMemo(
    () => (tokenText.trim() ? tokenText.trim().split(/\s+/).length : 0),
    [tokenText],
  );

  const usedTokens = useMemo(
    () =>
      CONTEXT_BLOCKS.reduce((sum, b) => (activeBlocks[b.id] ? sum + b.tokens : sum), 0),
    [activeBlocks],
  );
  const usagePct = Math.min(100, Math.round((usedTokens / windowLimit) * 100));
  const overflow = usedTokens > windowLimit;

  const searchScenario =
    SEMANTIC_SCENARIOS.find((s) => s.id === searchScenarioId) ?? SEMANTIC_SCENARIOS[0];
  const toolScenario =
    TOOL_SCENARIOS.find((s) => s.id === toolScenarioId) ?? TOOL_SCENARIOS[0];

  return (
    <div>
      <header className="lesson-cover" style={{ marginBottom: 22 }}>
        <div className="cover-art" aria-hidden="true">
          <div className="bot-screen">
            <i />
            <i />
          </div>
          <span>✦</span>
        </div>
        <div className="top-meta">
          <span className="pill coral">Prática Interativa • Calendário da IA</span>
          <span className="pill">
            <FlaskConical size={13} /> 4 Simuladores ao Vivo
          </span>
        </div>
        <h1 className="module-title">Laboratório de Conceitos de IA</h1>
        <p className="module-lead">
          Experimente na prática como funcionam Tokens, Janela de Contexto, Busca Semântica e Tool
          Calling + MCP com exemplos em Português do Brasil.
        </p>
      </header>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 18 }}>
        <div className="tab-group">
          <button
            type="button"
            className={`tab-btn ${tab === 'tokens' ? 'active' : ''}`}
            onClick={() => setTab('tokens')}
          >
            <Sparkles size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Tokenizador
          </button>
          <button
            type="button"
            className={`tab-btn ${tab === 'context' ? 'active' : ''}`}
            onClick={() => setTab('context')}
          >
            <Layers size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Janela de Contexto
          </button>
          <button
            type="button"
            className={`tab-btn ${tab === 'search' ? 'active' : ''}`}
            onClick={() => setTab('search')}
          >
            <Search size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Busca Semântica
          </button>
          <button
            type="button"
            className={`tab-btn ${tab === 'tools' ? 'active' : ''}`}
            onClick={() => setTab('tools')}
          >
            <Plug size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Tool Calling & MCP
          </button>
        </div>

        <button type="button" className="btn" onClick={onBackToCalendar}>
          <ArrowLeft size={15} />
          <span>Voltar para a Casa das 9 Janelas</span>
        </button>
      </div>

      {tab === 'tokens' && (
        <section className="card">
          <h2 className="card-title">Simulador de Tokenização (Subpalavras & IDs)</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: 0 }}>
            Digite qualquer frase em português abaixo para visualizar como um tokenizador divide
            palavras longas e acentuadas em blocos numéricos:
          </p>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
            {[
              'Inesquecível! Como a IA lê português?',
              'Geração Aumentada por Recuperação (RAG)',
              'const resposta = await mcp.callTool("agenda");',
            ].map((preset) => (
              <button
                key={preset}
                type="button"
                className="btn"
                style={{ fontSize: 12.5, padding: '6px 10px' }}
                onClick={() => setTokenText(preset)}
              >
                {preset}
              </button>
            ))}
          </div>

          <textarea
            value={tokenText}
            onChange={(e) => setTokenText(e.target.value)}
            rows={3}
            className="num-input"
            style={{ width: '100%', resize: 'vertical', fontFamily: 'var(--font-sans)' }}
            aria-label="Texto para tokenizar"
          />

          <div className="grid-3" style={{ marginTop: 14 }}>
            <div className="sub-card">
              <div className="input-label">Palavras</div>
              <strong style={{ fontSize: 22 }}>{wordCount}</strong>
            </div>
            <div className="sub-card">
              <div className="input-label">Tokens gerados</div>
              <strong style={{ fontSize: 22, color: 'var(--accent-coral)' }}>{tokens.length}</strong>
            </div>
            <div className="sub-card">
              <div className="input-label">Razão tokens / palavra</div>
              <strong style={{ fontSize: 22, color: 'var(--accent-green)' }}>
                {wordCount > 0 ? (tokens.length / wordCount).toFixed(2) : '0.00'}×
              </strong>
            </div>
          </div>

          <div className="sub-card" style={{ marginTop: 16 }}>
            <div className="input-label" style={{ marginBottom: 10 }}>
              Peças coloridas + IDs no vocabulário
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {tokens.map((tok, i) => (
                <div
                  key={`${tok.text}-${i}`}
                  style={{
                    display: 'inline-flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    borderRadius: 10,
                    overflow: 'hidden',
                    border: '1px solid rgba(0,0,0,0.22)',
                  }}
                >
                  <span
                    style={{
                      background: tok.color,
                      color: '#241e30',
                      fontWeight: 700,
                      padding: '6px 10px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 14,
                    }}
                  >
                    {tok.text}
                  </span>
                  <span
                    style={{
                      background: 'var(--surface-3)',
                      color: 'var(--text-muted)',
                      width: '100%',
                      textAlign: 'center',
                      fontSize: 10.5,
                      padding: '2px 6px',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    {tok.id}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {tab === 'context' && (
        <section className="card">
          <h2 className="card-title">Simulador da Mesa de Trabalho (Janela de Contexto)</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: 0 }}>
            Escolha o tamanho da janela e ative ou remova blocos para ver o que cabe ao mesmo
            tempo na mesa do modelo:
          </p>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
            {[2048, 4096, 8192].map((limit) => (
              <button
                key={limit}
                type="button"
                className={`btn ${windowLimit === limit ? 'primary' : ''}`}
                onClick={() => setWindowLimit(limit)}
              >
                Janela de {limit.toLocaleString('pt-BR')} tokens
              </button>
            ))}
          </div>

          <div className="sub-card" style={{ marginBottom: 16 }}>
            <div className="progress-header">
              <span>Ocupação da mesa de trabalho</span>
              <strong style={{ color: overflow ? 'var(--accent-coral)' : 'var(--accent-green)' }}>
                {usedTokens.toLocaleString('pt-BR')} / {windowLimit.toLocaleString('pt-BR')} tokens ({usagePct}%)
              </strong>
            </div>
            <div className="progress-track" style={{ height: 10 }}>
              <div
                className="progress-fill"
                style={{
                  width: `${usagePct}%`,
                  background: overflow
                    ? 'var(--accent-coral)'
                    : 'linear-gradient(90deg, var(--accent-green), var(--accent-blue))',
                }}
              />
            </div>
            {overflow && (
              <div className="callout danger" style={{ marginTop: 12, marginBottom: 0 }}>
                <strong>Mesa lotada (+{(usedTokens - windowLimit).toLocaleString('pt-BR')} tokens): </strong>
                Sem resumir o histórico antigo ou enxugar anexos, a requisição falhará ou cortará informações iniciais.
              </div>
            )}
          </div>

          <div className="grid-2">
            {CONTEXT_BLOCKS.map((block) => {
              const on = Boolean(activeBlocks[block.id]);
              return (
                <button
                  key={block.id}
                  type="button"
                  className={`sub-card interactive ${on ? 'selected' : ''}`}
                  onClick={() =>
                    setActiveBlocks((prev) => ({ ...prev, [block.id]: !prev[block.id] }))
                  }
                  style={{ textAlign: 'left', color: 'var(--text)' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 11,
                        color: block.color,
                        textTransform: 'uppercase',
                      }}
                    >
                      {block.priority} • {on ? 'NA MESA' : 'FORA DA MESA'}
                    </span>
                    <strong style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                      {block.tokens} tok
                    </strong>
                  </div>
                  <div style={{ fontWeight: 600, marginTop: 6 }}>{block.label}</div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {tab === 'search' && (
        <section className="card">
          <h2 className="card-title">Comparador: Palavra-Chave vs. Busca Semântica</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: 0 }}>
            Selecione uma consulta abaixo e compare quantas palavras exatas batem versus a
            pontuação semântica (proximidade no espaço de embeddings):
          </p>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
            {SEMANTIC_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                className={`btn ${searchScenario.id === sc.id ? 'primary' : ''}`}
                onClick={() => setSearchScenarioId(sc.id)}
              >
                “{sc.query}”
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {searchScenario.results.map((item, idx) => (
              <div className="sub-card" key={item.title}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                  <div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-dim)' }}>
                      #{idx + 1} NO RANKING SEMÂNTICO
                    </span>
                    <div style={{ fontWeight: 700, fontSize: 16, marginTop: 2 }}>{item.title}</div>
                    <div style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 4 }}>{item.note}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span className="pill">Palavras exatas: {item.keywords}</span>
                    <span
                      className={`pill ${item.semantic >= 0.8 ? 'green' : ''}`}
                      style={{ fontWeight: 700 }}
                    >
                      Match semântico: {Math.round(item.semantic * 100)}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {tab === 'tools' && (
        <section className="card">
          <h2 className="card-title">Fluxo Passo a Passo: Tool Calling via MCP</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: 0 }}>
            Escolha uma pergunta do usuário e avance etapa por etapa para ver a fronteira entre
            decisão do modelo e execução segura na aplicação:
          </p>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
            {TOOL_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                className={`btn ${toolScenario.id === sc.id ? 'primary' : ''}`}
                onClick={() => {
                  setToolScenarioId(sc.id);
                  setToolStep(1);
                }}
              >
                {sc.userPrompt}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
            {[1, 2, 3, 4].map((step) => (
              <button
                key={step}
                type="button"
                className={`btn ${toolStep === step ? 'primary' : ''}`}
                onClick={() => setToolStep(step)}
              >
                Etapa {step}
              </button>
            ))}
            <button
              type="button"
              className="btn"
              onClick={() => setToolStep((s) => (s < 4 ? s + 1 : 1))}
            >
              <span>{toolStep < 4 ? 'Avançar passo' : 'Reiniciar fluxo'}</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid-2">
            <div className={`sub-card ${toolStep >= 1 ? 'selected' : ''}`}>
              <div className="input-label">
                <Cpu size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                1. Modelo analisa o pedido
              </div>
              <p style={{ margin: '8px 0 0', fontSize: 14.5 }}>{toolScenario.thought}</p>
            </div>

            <div className={`sub-card ${toolStep >= 2 ? 'selected' : ''}`} style={{ opacity: toolStep >= 2 ? 1 : 0.45 }}>
              <div className="input-label">
                <Wrench size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                2. Chamada estruturada ({toolScenario.toolName})
              </div>
              <pre style={{ margin: '8px 0 0', fontSize: 12.5, overflowX: 'auto' }}>
                {toolScenario.argsJson}
              </pre>
            </div>

            <div className={`sub-card ${toolStep >= 3 ? 'selected' : ''}`} style={{ opacity: toolStep >= 3 ? 1 : 0.45 }}>
              <div className="input-label">
                <Plug size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                3. Servidor MCP / App executa e devolve
              </div>
              <pre style={{ margin: '8px 0 0', fontSize: 12.5, overflowX: 'auto' }}>
                {toolScenario.toolOutput}
              </pre>
            </div>

            <div className={`sub-card ${toolStep >= 4 ? 'selected' : ''}`} style={{ opacity: toolStep >= 4 ? 1 : 0.45 }}>
              <div className="input-label">
                <Sparkles size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                4. Resposta fundamentada ao usuário
              </div>
              <p style={{ margin: '8px 0 0', fontSize: 14.5 }}>{toolScenario.finalAnswer}</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

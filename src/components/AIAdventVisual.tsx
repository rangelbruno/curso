import {
  ArrowRight,
  BookOpen,
  Calendar,
  Cpu,
  Database,
  FileText,
  FolderOpen,
  Gauge,
  Layers,
  MessageSquare,
  Plug,
  Search,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react';
import type { AIAdventVisualKind } from '../data/aiAdventData';

interface AIAdventVisualProps {
  kind: AIAdventVisualKind;
}

export function AIAdventVisual({ kind }: AIAdventVisualProps) {
  return (
    <div className="card ai-visual-card">
      <div className="ai-visual-header">
        <span className="ai-visual-dot" />
        <span>Diagrama Conceitual Interativo — Em Português</span>
      </div>

      {kind === 'ai-rag' && (
        <div
          className="concept-visual visual-rag"
          aria-label="Diagrama mostrando uma pergunta sendo combinada com um manual confiável para gerar uma resposta fundamentada"
        >
          <div className="visual-label">a resposta é montada com evidências</div>
          <div className="rag-source rag-source-back">
            <FileText size={20} />
            <span>políticas</span>
          </div>
          <div className="rag-source rag-source-front">
            <BookOpen size={20} />
            <span>manual interno</span>
            <small>fonte confiável</small>
          </div>
          <div className="rag-question">
            <Search size={17} />
            <span>“licença parental?”</span>
          </div>
          <div className="rag-route route-one" />
          <div className="rag-route route-two" />
          <div className="rag-answer">
            <Sparkles size={19} />
            <strong>12 semanas</strong>
            <span>encontrado no manual</span>
          </div>
          <span className="visual-orbit orbit-rag" />
        </div>
      )}

      {kind === 'ai-inference' && (
        <div
          className="concept-visual visual-inference"
          aria-label="Diagrama mostrando uma entrada passando por um modelo treinado para produzir uma previsão"
        >
          <div className="visual-label">padrões aprendidos em ação</div>
          <div className="inference-input">
            <span className="mono">ENTRADA</span>
            <strong>“Há previsão de chuva…”</strong>
            <Zap size={19} />
          </div>
          <div className="inference-arrow">
            <ArrowRight size={20} />
          </div>
          <div className="inference-engine">
            <Cpu size={34} />
            <span>modelo</span>
            <div className="engine-pulses">
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className="inference-arrow">
            <ArrowRight size={20} />
          </div>
          <div className="inference-output">
            <span className="mono">PREVISÃO</span>
            <strong>leve um guarda-chuva</strong>
            <span className="inference-confidence">confiança 0.91</span>
          </div>
        </div>
      )}

      {kind === 'ai-embeddings' && (
        <div
          className="concept-visual visual-embeddings"
          aria-label="Mapa mostrando palavras relacionadas agrupadas próximas por significado"
        >
          <div className="visual-label">significado vira localização</div>
          <div className="embedding-axis axis-x" />
          <div className="embedding-axis axis-y" />
          <span className="embedding-line line-a" />
          <span className="embedding-line line-b" />
          <span className="embedding-line line-c" />
          <div className="embedding-cluster cluster-refund">
            <span className="embedding-point point-main" />
            <b>reembolso</b>
            <small>devolver dinheiro</small>
          </div>
          <div className="embedding-cluster cluster-return">
            <span className="embedding-point" />
            <b>devolução</b>
            <small>enviar de volta</small>
          </div>
          <div className="embedding-cluster cluster-pizza">
            <span className="embedding-point" />
            <b>pizza</b>
            <small>comida</small>
          </div>
          <div className="embedding-cluster cluster-sunset">
            <span className="embedding-point" />
            <b>pôr do sol</b>
            <small>fim de tarde</small>
          </div>
          <span className="embedding-distance">próximos em significado</span>
        </div>
      )}

      {kind === 'ai-context' && (
        <div
          className="concept-visual visual-context"
          aria-label="Diagrama mostrando a mesa de trabalho do modelo com uma moldura limitada sobre a conversa"
        >
          <div className="visual-label">o modelo só enxerga dentro da moldura</div>
          <div className="context-paper paper-back">
            <span />
            <span />
            <span />
          </div>
          <div className="context-paper paper-middle">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="context-conversation">
            <div className="context-bubble bubble-user">Pode comparar esses dois planos?</div>
            <div className="context-bubble bubble-ai">Aqui estão as principais diferenças…</div>
            <div className="context-bubble bubble-user">E quanto ao custo mensal?</div>
          </div>
          <div className="context-frame">
            <span className="frame-handle" />
            <strong>janela de contexto</strong>
            <small>visível agora</small>
          </div>
          <div className="context-counter">
            <span>2.048</span>
            <small>tokens disponíveis</small>
          </div>
        </div>
      )}

      {kind === 'ai-tokens' && (
        <div
          className="concept-visual visual-tokens"
          aria-label="Uma palavra dividida em pedaços menores chamados tokens que a IA lê"
        >
          <div className="visual-label">linguagem fatiada em peças reutilizáveis</div>
          <div className="token-ruler">
            <i />
            <span>TOKENIZADOR</span>
            <i />
          </div>
          <div className="token-sentence">
            <span className="token token-coral">In</span>
            <span className="token token-gold">es</span>
            <span className="token token-teal">quec</span>
            <span className="token token-cream">ível</span>
            <span className="token token-gold">!</span>
          </div>
          <div className="token-ids">
            <span>482</span>
            <span>1.094</span>
            <span>9.021</span>
            <span>2.418</span>
            <span>0</span>
          </div>
          <div className="token-caption">
            <Sparkles size={17} />
            <span>5 tokens, não 1 palavra</span>
          </div>
        </div>
      )}

      {kind === 'ai-search' && (
        <div
          className="concept-visual visual-search"
          aria-label="Diagrama de busca semântica encontrando resultados pela intenção"
        >
          <div className="visual-label">as palavras mudam; a intenção permanece</div>
          <div className="search-query">
            <Search size={18} />
            <span>“lugar silencioso para trabalhar”</span>
          </div>
          <div className="search-radar radar-one" />
          <div className="search-radar radar-two" />
          <div className="search-result result-cafe">
            <span className="result-dot" />
            <strong>café calmo</strong>
            <small>0.94 match</small>
          </div>
          <div className="search-result result-library">
            <span className="result-dot" />
            <strong>mesa na biblioteca</strong>
            <small>0.88 match</small>
          </div>
          <div className="search-result result-office">
            <span className="result-dot" />
            <strong>escritório agitado</strong>
            <small>0.31 match</small>
          </div>
          <div className="search-target">
            <MessageSquare size={22} />
            <span>significado</span>
          </div>
        </div>
      )}

      {kind === 'ai-mcp' && (
        <div
          className="concept-visual visual-mcp"
          aria-label="Diagrama mostrando um cliente de IA conectado a várias ferramentas via protocolo MCP"
        >
          <div className="visual-label">um protocolo, muitas conexões</div>
          <div className="mcp-hub">
            <Cpu size={29} />
            <strong>Cliente IA</strong>
            <small>MCP</small>
          </div>
          <div className="mcp-line mcp-line-one" />
          <div className="mcp-line mcp-line-two" />
          <div className="mcp-line mcp-line-three" />
          <div className="mcp-tool tool-calendar">
            <Calendar size={19} />
            <span>agenda</span>
          </div>
          <div className="mcp-tool tool-files">
            <FolderOpen size={19} />
            <span>arquivos</span>
          </div>
          <div className="mcp-tool tool-server">
            <Database size={19} />
            <span>banco de dados</span>
          </div>
          <div className="mcp-plug">
            <Plug size={16} />
            <span>regras compartilhadas</span>
          </div>
        </div>
      )}

      {kind === 'ai-models' && (
        <div
          className="concept-visual visual-models"
          aria-label="Comparação entre modelos pequeno, equilibrado e grande"
        >
          <div className="visual-label">escolha o motor certo</div>
          <div className="model-row">
            <div className="model-card model-small">
              <span className="model-icon">
                <Zap size={18} />
              </span>
              <strong>pequeno</strong>
              <small>rápido · baixo custo</small>
              <i />
              <i />
            </div>
            <div className="model-card model-balanced">
              <span className="model-icon">
                <Gauge size={18} />
              </span>
              <strong>equilibrado</strong>
              <small>qualidade · agilidade</small>
              <i />
              <i />
              <i />
            </div>
            <div className="model-card model-large">
              <span className="model-icon">
                <Layers size={19} />
              </span>
              <strong>grande</strong>
              <small>profundo · mais lento</small>
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className="model-scale">
            <span>resposta rápida</span>
            <span>raciocínio complexo</span>
          </div>
        </div>
      )}

      {kind === 'ai-tool-calling' && (
        <div
          className="concept-visual visual-tool-calling"
          aria-label="Diagrama mostrando a IA decidindo chamar uma ferramenta de agenda e devolvendo a resposta"
        >
          <div className="visual-label">o modelo pede; a aplicação executa</div>
          <div className="tool-step step-thought">
            <Cpu size={21} />
            <span>“checar sexta”</span>
            <small>modelo decide</small>
          </div>
          <div className="tool-connector connector-one">
            <ArrowRight size={18} />
          </div>
          <div className="tool-step step-request">
            <Wrench size={21} />
            <span>agenda.buscar</span>
            <small>{'{ data: "sexta" }'}</small>
          </div>
          <div className="tool-connector connector-two">
            <ArrowRight size={18} />
          </div>
          <div className="tool-step step-result">
            <Calendar size={21} />
            <span>14h00 livre</span>
            <small>ferramenta retorna</small>
          </div>
          <div className="tool-return">
            <ArrowRight size={17} />
            <span>responder ao usuário</span>
          </div>
        </div>
      )}
    </div>
  );
}

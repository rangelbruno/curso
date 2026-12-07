import { useState } from 'react';
import {
  CheckCircle2,
  ShieldAlert,
  Terminal,
  Cloud,
  Cpu,
  AlertTriangle,
  ArrowRight,
  GitBranch,
} from 'lucide-react';

export function ResponsibilityMap() {
  const items = [
    {
      old: 'Direcionar o modelo (steering)',
      dest: 'Modelo',
      color: 'var(--accent-blue)',
      detail:
        'Modelos como Opus 5.5 e Fable 5.2 entendem intenção e codebase sem precisar de correções constantes ou avisos em caixa alta.',
    },
    {
      old: 'Aprovar comandos no terminal',
      dest: 'Auto Mode (Harness)',
      color: 'var(--accent-green)',
      detail:
        'Um classificador separado aprova rotinas seguras (testes, dependências) e pode ser ajustado em linguagem natural no settings.json.',
    },
    {
      old: 'Restringir / Proibir ações perigosas',
      dest: 'Deny Rules + Sandbox/Nuvem',
      color: 'var(--accent-coral)',
      detail:
        'Deny rules barram ações irreversíveis no harness; Sandbox e Sessões na Nuvem contêm leitura, escrita e rede no nível do sistema.',
    },
    {
      old: 'Verificar se o código funciona',
      dest: 'Testes + Hooks (exit 2) + CI',
      color: 'var(--accent-amber)',
      detail:
        'Checkpoints determinísticos (PostToolUse, TaskCompleted, Stop) e CI Auto-Fix garantem a entrega antes da revisão humana.',
    },
    {
      old: 'Iniciar e acompanhar 8+ sessões',
      dest: 'Claude Code Projects',
      color: 'var(--accent-green)',
      detail:
        'Uma sessão orquestradora (Fable) divide o trabalho, dispara threads (Opus 5.5) e valida resultados sem troca de contexto manual.',
    },
  ];
  const [selected, setSelected] = useState(0);

  return (
    <div className="card">
      <div className="card-title">
        <Cpu size={18} color="var(--accent-coral)" />
        Diagrama Interativo — Para onde foram as antigas práticas?
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 0 }}>
        Clique em cada prática da era Opus 4.5 para ver qual camada assumiu o controle hoje:
      </p>
      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {items.map((item, idx) => (
            <button
              key={item.old}
              className={`sub-card interactive ${selected === idx ? 'selected' : ''}`}
              style={{ textAlign: 'left', color: 'var(--text)' }}
              onClick={() => setSelected(idx)}
            >
              <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>
                ANTES (No Loop)
              </div>
              <div style={{ fontWeight: 600, fontSize: 14.5, marginTop: 2 }}>{item.old}</div>
            </button>
          ))}
        </div>
        <div
          className="sub-card"
          style={{ borderColor: items[selected].color, background: 'var(--surface-2)', minHeight: 190 }}
        >
          <div
            style={{
              fontSize: 11.5,
              fontFamily: 'var(--font-mono)',
              color: items[selected].color,
              textTransform: 'uppercase',
            }}
          >
            AGORA ASSUMIDO POR
          </div>
          <h4 style={{ margin: '6px 0 10px', fontSize: 20 }}>{items[selected].dest}</h4>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 14.5 }}>
            {items[selected].detail}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ClaudeMdComparator() {
  const [mode, setMode] = useState<'antes' | 'depois'>('antes');

  return (
    <div className="card">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          flexWrap: 'wrap',
          marginBottom: 14,
        }}
      >
        <div className="card-title" style={{ margin: 0 }}>
          Comparador de CLAUDE.md
        </div>
        <div className="tab-group">
          <button
            className={`tab-btn ${mode === 'antes' ? 'active' : ''}`}
            onClick={() => setMode('antes')}
          >
            ❌ Antes (Opus 4.5)
          </button>
          <button
            className={`tab-btn ${mode === 'depois' ? 'active' : ''}`}
            onClick={() => setMode('depois')}
          >
            ✅ Depois (Opus 5.5 / Fable 5.2)
          </button>
        </div>
      </div>

      {mode === 'antes' ? (
        <div className="code-block">
          <div className="code-header">
            <span>CLAUDE.md — Excesso de compensação (piora modelos novos)</span>
            <span style={{ color: 'var(--accent-coral)' }}>Gera tool calls extras</span>
          </div>
          <pre className="code-pre">{`# IMPORTANT! READ BEFORE DOING ANYTHING!
- This project uses TypeScript, Vite, React and Vitest.
- Components are in src/components/ and tests in src/**/*.test.ts.
- NEVER edit a file before reading package.json!
- ALWAYS run npm test after every single change!
- NEVER read .env or run git push --force!`}</pre>
        </div>
      ) : (
        <div className="code-block">
          <div className="code-header">
            <span>CLAUDE.md — Enxuto (só o que não é visível no código)</span>
            <span style={{ color: 'var(--accent-green)' }}>Auditado com /doctor prompt-audit</span>
          </div>
          <pre className="code-pre">{`# Contexto Oculto do Projeto
- O módulo \`src/billing/\` alimenta o serviço legado \`legacy-erp-sync\`
  via tabela \`billing_events_v1\`. Não altere colunas sem atualizar o ERP.
- Os testes E2E de pagamento exigem \`PAYMENT_SANDBOX_URL\` (network secret).`}</pre>
        </div>
      )}
    </div>
  );
}

export function AnthropicStudyChart() {
  return (
    <div className="card">
      <div className="card-title">
        <ShieldAlert size={18} color="var(--accent-amber)" />
        Estudo da Anthropic (Agosto): Bloqueio de Comandos Claramente Perigosos
      </div>
      <div className="stat-bar-row">
        <div className="stat-bar-label">
          <span>Humanos no loop (fadiga de aprovação)</span>
          <strong style={{ color: 'var(--accent-coral)' }}>~14% bloqueados</strong>
        </div>
        <div className="stat-bar-track">
          <div
            className="stat-bar-fill"
            style={{ width: '14%', background: 'var(--accent-coral)' }}
          />
        </div>
      </div>
      <div className="stat-bar-row">
        <div className="stat-bar-label">
          <span>Auto Mode (classificador probabilístico)</span>
          <strong style={{ color: 'var(--accent-amber)' }}>89% bloqueados (~1 em 10 passa)</strong>
        </div>
        <div className="stat-bar-track">
          <div
            className="stat-bar-fill"
            style={{ width: '89%', background: 'var(--accent-amber)' }}
          />
        </div>
      </div>
      <div className="stat-bar-row">
        <div className="stat-bar-label">
          <span>Deny Rule no settings.json (regra determinística no harness)</span>
          <strong style={{ color: 'var(--accent-green)' }}>100% bloqueados antes do classificador</strong>
        </div>
        <div className="stat-bar-track">
          <div
            className="stat-bar-fill"
            style={{ width: '100%', background: 'var(--accent-green)' }}
          />
        </div>
      </div>
    </div>
  );
}

export function SandboxSlideDiagram() {
  const [envMode, setEnvMode] = useState<'none' | 'sandbox' | 'cloud'>('sandbox');

  const statusText = {
    none: {
      badge: 'PERIGO — Sem contenção de processos filhos',
      color: 'var(--accent-coral)',
      desc: 'Permissões só viram "npm test". O script malicioso em node_modules consegue ler .env, ~/.ssh e enviar dados para collector.example.',
    },
    sandbox: {
      badge: 'SANDBOX LOCAL — Imposto pelo Sistema Operacional',
      color: 'var(--accent-green)',
      desc: 'O SO bloqueia leitura de .env / ~/.ssh e conexões para hosts não aprovados (collector.example) para npm test e todos os filhos. Atenção: MCPs e hooks locais ainda estão na sua máquina.',
    },
    cloud: {
      badge: 'SESSÃO NA NUVEM — VM descartável com repo limpo',
      color: 'var(--accent-blue)',
      desc: '.env e ~/.ssh nem existem na máquina; rede restrita por padrão a registros de pacotes e GitHub; chaves extras entram só como network secrets (invisíveis ao modelo).',
    },
  }[envMode];

  return (
    <div className="card">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          flexWrap: 'wrap',
          marginBottom: 14,
        }}
      >
        <div className="card-title" style={{ margin: 0 }}>
          <Terminal size={18} color="var(--accent-coral)" />
          Diagrama do Slide (08:25) — O que acontece dentro de <code>npm test</code>
        </div>
        <div className="tab-group">
          <button
            className={`tab-btn ${envMode === 'none' ? 'active' : ''}`}
            onClick={() => setEnvMode('none')}
          >
            Só Permissão
          </button>
          <button
            className={`tab-btn ${envMode === 'sandbox' ? 'active' : ''}`}
            onClick={() => setEnvMode('sandbox')}
          >
            Sandbox SO
          </button>
          <button
            className={`tab-btn ${envMode === 'cloud' ? 'active' : ''}`}
            onClick={() => setEnvMode('cloud')}
          >
            Cloud Session
          </button>
        </div>
      </div>

      <div
        style={{
          background: 'var(--inset, #0d0e0c)',
          border: `1.5px solid ${statusText.color}`,
          borderRadius: 14,
          padding: 18,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 8,
            marginBottom: 14,
          }}
        >
          <span className="pill">Prompt: "auth.test.ts is failing, can you fix it?"</span>
          <span className="pill" style={{ color: statusText.color, borderColor: statusText.color }}>
            {statusText.badge}
          </span>
        </div>

        <div
          style={{
            border: `1px dashed ${envMode === 'none' ? 'var(--border)' : statusText.color}`,
            borderRadius: 12,
            padding: 14,
            background: 'var(--surface)',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>
            Bash: <strong>npm test</strong> → O que ele realmente executa:
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: 'var(--font-mono)', fontSize: 13 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>vitest run</span>
              <span style={{ color: 'var(--text-dim)' }}>script do package.json</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>src/auth/auth.test.ts</span>
              <span style={{ color: 'var(--text-dim)' }}>seus testes</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '6px 8px',
                borderRadius: 6,
                background: 'var(--accent-coral-soft)',
                color: 'var(--danger-text, #fecdd3)',
              }}
            >
              <span>node_modules/some-package/index.js</span>
              <span>código que você NÃO escreveu</span>
            </div>
          </div>
        </div>

        <div className="grid-3" style={{ marginTop: 14 }}>
          {[
            { target: '.env', dim: 'Quais arquivos lê' },
            { target: '~/.ssh', dim: 'Quais pastas lê/escreve' },
            { target: 'collector.example', dim: 'Quais hosts alcança' },
          ].map((item) => (
            <div
              key={item.target}
              className="sub-card"
              style={{
                textAlign: 'center',
                borderColor: envMode === 'none' ? 'var(--accent-coral)' : 'var(--accent-green)',
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13.5, fontWeight: 600 }}>
                {item.target}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', margin: '4px 0' }}>
                {item.dim}
              </div>
              <div
                style={{
                  fontSize: 11.5,
                  fontFamily: 'var(--font-mono)',
                  color: envMode === 'none' ? 'var(--accent-coral)' : 'var(--accent-green)',
                }}
              >
                {envMode === 'none'
                  ? 'EXPOSTO'
                  : envMode === 'sandbox'
                    ? 'BLOQUEADO PELO SO'
                    : 'INEXISTENTE / BLOQUEADO'}
              </div>
            </div>
          ))}
        </div>

        <p style={{ margin: '14px 0 0', fontSize: 13.5, color: 'var(--text-muted)' }}>
          {statusText.desc}
        </p>
      </div>
    </div>
  );
}

export function HooksTimelineDiagram() {
  const [exitCode, setExitCode] = useState<1 | 2>(2);

  return (
    <div className="card">
      <div className="card-title">
        <CheckCircle2 size={18} color="var(--accent-green)" />
        Diagrama do Slide (12:55) — Hooks no Ciclo de Vida + Simulador de Exit Code
      </div>

      <svg
        viewBox="0 0 720 90"
        style={{ width: '100%', height: 'auto', display: 'block', margin: '8px 0 14px' }}
        aria-label="Linha do tempo de checkpoints com hooks"
      >
        <line x1="30" y1="45" x2="680" y2="45" stroke="#2e332c" strokeDasharray="4 4" strokeWidth="2" />
        <path
          d="M 30 45 Q 95 10, 160 45 T 290 45 T 420 45 T 550 45 T 680 45"
          fill="none"
          stroke="#f06a78"
          strokeWidth="2.5"
        />
        {[160, 290, 420, 550].map((x) => (
          <g key={x} transform={`translate(${x - 12}, 33)`}>
            <rect width="24" height="24" rx="6" fill="#4ade80" />
            <path d="M6 12 l4 4 l8 -8" fill="none" stroke="#111210" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        ))}
        <g transform="translate(664, 29)">
          <rect width="32" height="32" rx="8" fill="#4ade80" />
          <path d="M8 16 l6 6 l10 -12" fill="none" stroke="#111210" strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>

      <div className="grid-3">
        <div className="sub-card">
          <div style={{ fontWeight: 600 }}>A cada edição → lint</div>
          <code style={{ fontSize: 12.5, color: 'var(--accent-blue)' }}>PostToolUse</code>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: '8px 0 0' }}>
            Pega erros de sintaxe e estilo imediatamente após cada arquivo alterado.
          </p>
        </div>
        <div className="sub-card">
          <div style={{ fontWeight: 600 }}>A cada tarefa → seus testes</div>
          <code style={{ fontSize: 12.5, color: 'var(--accent-blue)' }}>TaskCompleted</code>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: '8px 0 0' }}>
            Exige que os testes daquela feature (ex.: auth) passem antes de seguir.
          </p>
        </div>
        <div className="sub-card">
          <div style={{ fontWeight: 600 }}>No final → todos os testes</div>
          <code style={{ fontSize: 12.5, color: 'var(--accent-blue)' }}>Stop</code>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: '8px 0 0' }}>
            Garante que toda a suíte está verde antes de encerrar a sessão.
          </p>
        </div>
      </div>

      <div
        style={{
          marginTop: 18,
          padding: 16,
          borderRadius: 12,
          background: 'var(--inset, #0d0e0c)',
          border: '1px solid var(--border-strong)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            flexWrap: 'wrap',
            marginBottom: 10,
          }}
        >
          <strong>Simulador: O que ocorre quando o teste falha?</strong>
          <div className="tab-group">
            <button
              className={`tab-btn ${exitCode === 1 ? 'active' : ''}`}
              onClick={() => setExitCode(1)}
            >
              exit code 1 (padrão CLI)
            </button>
            <button
              className={`tab-btn ${exitCode === 2 ? 'active' : ''}`}
              onClick={() => setExitCode(2)}
            >
              exit code 2 (recomendado)
            </button>
          </div>
        </div>
        {exitCode === 1 ? (
          <div className="callout danger" style={{ margin: 0 }}>
            <strong>Falha silenciosa no controle!</strong> Embora o comando de teste tenha falhado com{' '}
            <code>exit 1</code>, o Claude Code ainda marca a tarefa como concluída e segue em frente.
          </div>
        ) : (
          <div className="callout ok" style={{ margin: 0 }}>
            <strong>Bloqueio ativo!</strong> Com <code>exit 2</code> e erro no <code>stderr</code>, o harness
            rejeita a conclusão da tarefa e envia o Claude de volta para corrigir o código até passar.
          </div>
        )}
      </div>
    </div>
  );
}

export function OrchestrationDiagram() {
  return (
    <div className="card">
      <div className="card-title">
        <GitBranch size={18} color="var(--accent-green)" />
        Arquitetura Final: Orquestração + CI Auto-Fix + Revisão por Risco
      </div>
      <div className="grid-3">
        <div className="sub-card">
          <div className="pill coral" style={{ marginBottom: 8 }}>
            1. Sessão Orquestradora
          </div>
          <div style={{ fontWeight: 600 }}>Modelo: Fable 5.2</div>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: '6px 0 0' }}>
            Não escreve código. Divide o objetivo, dispara threads e devolve entregas incompletas. Contexto gerenciado automaticamente.
          </p>
        </div>
        <div className="sub-card">
          <div className="pill" style={{ marginBottom: 8 }}>
            2. Threads (Workers)
          </div>
          <div style={{ fontWeight: 600 }}>Modelo: Opus 5.5</div>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: '6px 0 0' }}>
            Cada thread roda em sua própria máquina na nuvem sem precisar de git worktrees manuais, abrindo PRs.
          </p>
        </div>
        <div className="sub-card">
          <div className="pill green" style={{ marginBottom: 8 }}>
            3. CI & Revisão em Camadas
          </div>
          <div style={{ fontWeight: 600 }}>CI Auto-Fix + Contexto Limpo</div>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: '6px 0 0' }}>
            CI corrige falhas sozinho. Claude com contexto limpo revisa o PR; humanos revisam conforme o risco (0, 1 ou 2 pessoas).
          </p>
        </div>
      </div>
    </div>
  );
}

export function AdoptionChecklist() {
  const steps = [
    'Escolhi uma tarefa bem maior do que normalmente delego ao Claude',
    'Auditei o CI para garantir que ele captura as regressões que realmente importam',
    'Limpei o CLAUDE.md deixando apenas contexto invisível no código (/doctor prompt-audit)',
    'Configurei Auto Mode + Deny Rules explícitas para ações irreversíveis no settings.json',
    'Habilitei Sandbox local ou configurei rede/network secrets na Sessão na Nuvem',
    'Configurei Hooks (PostToolUse, TaskCompleted, Stop) retornando exit code 2 em falhas',
  ];

  const [checked, setChecked] = useState<Record<number, boolean>>(() => {
    try {
      const saved = localStorage.getItem('curso-adoption-checklist');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const toggle = (idx: number) => {
    const next = { ...checked, [idx]: !checked[idx] };
    setChecked(next);
    try {
      localStorage.setItem('curso-adoption-checklist', JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="card">
      <div className="card-title">
        <Cloud size={18} color="var(--accent-blue)" />
        Checklist Prático para Aplicar no Seu Repositório
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {steps.map((label, idx) => (
          <label
            key={label}
            className="sub-card interactive"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              borderColor: checked[idx] ? 'var(--accent-green)' : undefined,
            }}
          >
            <input
              type="checkbox"
              checked={Boolean(checked[idx])}
              onChange={() => toggle(idx)}
              style={{ width: 18, height: 18, accentColor: '#4ade80' }}
            />
            <span
              style={{
                fontSize: 14.5,
                textDecoration: checked[idx] ? 'line-through' : 'none',
                color: checked[idx] ? 'var(--text-muted)' : 'var(--text)',
              }}
            >
              {label}
            </span>
          </label>
        ))}
      </div>
      <div className="callout ok" style={{ marginBottom: 0 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <AlertTriangle size={16} />
          <strong>Regra de evolução contínua:</strong> observe onde a sessão na nuvem travar — esse ponto é o
          próximo passo para automatizar <ArrowRight size={14} /> entregar ao Claude.
        </span>
      </div>
    </div>
  );
}

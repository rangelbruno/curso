import { useState } from 'react';
import { Copy, Check, FlaskConical, FileCode2 } from 'lucide-react';
import { DECISION_SCENARIOS, TEMPLATES } from '../data/courseData';

const CHOICES = [
  { id: 'claudemd', label: 'CLAUDE.md' },
  { id: 'automode', label: 'Auto Mode' },
  { id: 'deny', label: 'Deny Rule' },
  { id: 'sandbox', label: 'Sandbox / Nuvem' },
  { id: 'hook', label: 'Hook (exit 2)' },
  { id: 'remover', label: 'Remover / Não colocar' },
] as const;

export function DecisionLabView() {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const correctCount = DECISION_SCENARIOS.filter((s) => answers[s.id] === s.answer).length;

  return (
    <div>
      <div className="top-meta">
        <span className="pill coral">
          <FlaskConical size={13} /> Laboratório Interativo
        </span>
        <span className="pill">
          Acertos: {correctCount}/{DECISION_SCENARIOS.length}
        </span>
      </div>
      <h1 className="module-title">Onde Colocar Cada Regra?</h1>
      <p className="module-lead">
        Classifique cada situação abaixo escolhendo a camada correta segundo o framework de Lydia Hallie
        (Modelo, CLAUDE.md, Auto Mode, Deny Rule, Sandbox/Nuvem ou Hook).
      </p>

      {DECISION_SCENARIOS.map((item, idx) => {
        const picked = answers[item.id];
        const isCorrect = picked === item.answer;

        return (
          <div className="card" key={item.id}>
            <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>
              CENÁRIO 0{idx + 1}
            </div>
            <p style={{ fontSize: 16, fontWeight: 500, margin: '6px 0 14px' }}>{item.scenario}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {CHOICES.map((c) => {
                const active = picked === c.id;
                let cls = 'btn';
                if (active && isCorrect) cls += ' success';
                return (
                  <button
                    key={c.id}
                    className={cls}
                    style={
                      active && !isCorrect
                        ? { borderColor: 'var(--accent-coral)', background: 'var(--accent-coral-soft)' }
                        : undefined
                    }
                    onClick={() => setAnswers((prev) => ({ ...prev, [item.id]: c.id }))}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
            {picked && (
              <div className={`callout ${isCorrect ? 'ok' : 'danger'}`} style={{ marginBottom: 0 }}>
                <strong>{isCorrect ? 'Correto! ' : 'Quase lá — '}</strong>
                {item.explanation}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function TemplatesView() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div>
      <div className="top-meta">
        <span className="pill green">
          <FileCode2 size={13} /> Arquivos Prontos
        </span>
      </div>
      <h1 className="module-title">Templates de Configuração</h1>
      <p className="module-lead">
        Copie e adapte estes arquivos para aplicar imediatamente as práticas da palestra no seu repositório.
        Todos também estão salvos na pasta <code>templates/</code> do projeto.
      </p>

      {TEMPLATES.map((tpl) => (
        <div className="card" key={tpl.id}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              flexWrap: 'wrap',
              marginBottom: 8,
            }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: 18, fontFamily: 'var(--font-mono)' }}>{tpl.filename}</h3>
              <span style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>{tpl.subtitle}</span>
            </div>
            <button className="btn" onClick={() => handleCopy(tpl.id, tpl.code)}>
              {copiedId === tpl.id ? (
                <>
                  <Check size={15} color="var(--accent-green)" /> Copiado
                </>
              ) : (
                <>
                  <Copy size={15} /> Copiar código
                </>
              )}
            </button>
          </div>
          <div className="code-block" style={{ marginBottom: 0 }}>
            <pre className="code-pre">{tpl.code}</pre>
          </div>
        </div>
      ))}
    </div>
  );
}

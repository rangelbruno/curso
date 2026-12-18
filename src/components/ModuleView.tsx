import { useState } from 'react';
import {
  type LucideIcon,
  ArrowLeft,
  ArrowRight,
  Bot,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  FlaskConical,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import type { CourseModule } from '../data/courseData';
import {
  buildClassroomUrl,
  generateClassroomFromModules,
  type ClassroomJobProgress,
} from '../lib/openmaic';
import {
  AdoptionChecklist,
  AnthropicStudyChart,
  ClaudeMdComparator,
  HooksTimelineDiagram,
  OrchestrationDiagram,
  ResponsibilityMap,
  SandboxSlideDiagram,
} from './Diagrams';
import { AIAdventVisual } from './AIAdventVisual';
import { SD11Diagram } from './SD11Visual';
import { OverTheWireDiagram } from './OverTheWireVisual';
import { GoogleLLMDiagram } from './GoogleLLMVisual';
import { AISkillsDiagram } from './AISkillsVisual';

interface ModuleViewProps {
  trackIcon: LucideIcon;
  module: CourseModule;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  onOpenInStudio?: (moduleId: string) => void;
  onOpenLab?: () => void;
}

export function ModuleView({
  trackIcon: TrackIcon,
  module,
  isCompleted,
  onToggleComplete,
  onPrev,
  onNext,
  onOpenInStudio,
  onOpenLab,
}: ModuleViewProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [maicLoading, setMaicLoading] = useState(false);
  const [maicPhase, setMaicPhase] = useState<string | null>(null);
  const [maicJob, setMaicJob] = useState<ClassroomJobProgress | null>(null);
  const [maicError, setMaicError] = useState<string | null>(null);

  const handleGenerateOpenMAIC = async () => {
    if (maicLoading) return;
    setMaicLoading(true);
    setMaicError(null);
    setMaicJob(null);
    setMaicPhase('Enviando conteúdo do módulo para o OpenMAIC...');
    try {
      const result = await generateClassroomFromModules({
        modules: [module],
        onPhase: (phase) => setMaicPhase(phase),
        onProgress: (progress) => {
          setMaicJob(progress);
          setMaicPhase(progress.message);
        },
      });
      if (result.status === 'failed') {
        setMaicError(result.error || 'Falha ao gerar sala de aula no OpenMAIC.');
      }
    } catch (err) {
      setMaicError(
        err instanceof Error
          ? err.message
          : 'OpenMAIC offline ou indisponível. Verifique se o servidor está rodando na porta 3200.',
      );
    } finally {
      setMaicLoading(false);
    }
  };

  const renderDiagram = () => {
    switch (module.diagram) {
      case 'responsibility':
        return <ResponsibilityMap />;
      case 'claudemd':
        return <ClaudeMdComparator />;
      case 'study':
        return <AnthropicStudyChart />;
      case 'sandbox':
        return <SandboxSlideDiagram />;
      case 'hooks':
        return <HooksTimelineDiagram />;
      case 'orchestration':
        return <OrchestrationDiagram />;
      case 'checklist':
        return <AdoptionChecklist />;
      case 'ai-rag':
      case 'ai-inference':
      case 'ai-embeddings':
      case 'ai-context':
      case 'ai-tokens':
      case 'ai-search':
      case 'ai-mcp':
      case 'ai-models':
      case 'ai-tool-calling':
        return <AIAdventVisual kind={module.diagram} />;
      default:
        if (module.diagram?.startsWith('sd11-')) return <SD11Diagram id={module.diagram} />;
        if (module.diagram?.startsWith('otw-')) return <OverTheWireDiagram id={module.diagram} />;
        if (module.diagram?.startsWith('llm-')) return <GoogleLLMDiagram id={module.diagram} />;
        if (module.diagram?.startsWith('ais-')) return <AISkillsDiagram id={module.diagram} />;
        return null;
    }
  };

  const metaLabel = module.sourceLabel
    ? `${module.sourceLabel}: ${module.timestamp}`
    : `Palestra: ${module.timestamp}`;

  return (
    <article key={module.id}>
      <header className="lesson-cover">
        <div className="lesson-symbol" aria-hidden="true"><TrackIcon strokeWidth={1.25} /></div>
      <div className="top-meta">
        <span className="pill coral">Módulo {module.number}</span>
        <span className="pill">
          <Clock size={13} /> {module.duration}
        </span>
        <span className="pill">
          <PlayCircle size={13} /> {metaLabel}
        </span>
        {isCompleted && (
          <span className="pill green">
            <CheckCircle2 size={13} /> Concluído
          </span>
        )}
      </div>

      <h1 className="module-title">{module.title}</h1>
      <p className="module-lead">{module.lead}</p>
      </header>

      {module.quote && (
        <blockquote className="quote-box">
          “{module.quote.text}”
          <span className="quote-author">— {module.quote.author}</span>
        </blockquote>
      )}

      {renderDiagram()}

      {module.heroDiagram && (
        <div className="card">
          <div className="diagram-frame">
            <img
              src={module.heroDiagram.src}
              alt={module.heroDiagram.alt}
              className="diagram-img"
              loading="lazy"
            />
          </div>
          <p className="diagram-caption">{module.heroDiagram.caption}</p>
        </div>
      )}

      {module.sections.map((section) => (
        <section className="card" key={section.title}>
          <h2 className="card-title">{section.title}</h2>
          {section.paragraphs.map((p, idx) => (
            <p className="lesson-paragraph" key={idx} style={{ color: 'var(--reading-text, #dedbd3)', marginTop: 0 }}>
              {p}
            </p>
          ))}
          {section.diagramImage && (
            <div style={{ margin: '16px 0' }}>
              <div className="diagram-frame">
                <img
                  src={section.diagramImage.src}
                  alt={section.diagramImage.alt}
                  className="diagram-img"
                  loading="lazy"
                />
              </div>
              <p className="diagram-caption">{section.diagramImage.caption}</p>
            </div>
          )}
          {section.table && (
            <div className="table-wrap" style={{ marginTop: 14 }}>
              <table>
                <thead>
                  <tr>
                    {section.table.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} style={cIdx === 0 ? { fontWeight: 600, color: 'var(--text)' } : { color: 'var(--reading-text, #dedbd3)' }}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {section.bullets && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
              {section.bullets.map((b, idx) => (
                <div className="sub-card" key={idx}>
                  {b.label && (
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 12,
                        color: 'var(--accent-coral)',
                        marginBottom: 4,
                      }}
                    >
                      {b.label}
                    </div>
                  )}
                  <div style={{ fontSize: 14.5, color: 'var(--reading-text, #e6e3db)' }}>{b.text}</div>
                </div>
              ))}
            </div>
          )}
          {section.callout && (
            <div className={`callout ${section.callout.tone}`} style={{ marginBottom: 0 }}>
              <strong>{section.callout.title}: </strong>
              {section.callout.text}
            </div>
          )}
        </section>
      ))}

      {onOpenLab && (
        <section className="card sd11-lab-cta">
          <div>
            <div className="sd11-cta-label">
              <FlaskConical size={13} /> Laboratório
            </div>
            <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>
              Mexa nos números deste conceito num simulador interativo.
            </div>
          </div>
          <button className="btn primary" onClick={onOpenLab}>
            <FlaskConical size={14} /> Praticar no laboratório
          </button>
        </section>
      )}

      <section className="card">
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11.5,
            color: 'var(--text-dim)',
            textTransform: 'uppercase',
            marginBottom: 6,
          }}
        >
          Verificação de Aprendizado
        </div>
        <h3 style={{ margin: '0 0 14px', fontSize: 17 }}>{module.quiz.question}</h3>
        <div>
          {module.quiz.options.map((opt, idx) => {
            let cls = 'quiz-option';
            if (selectedOption !== null) {
              if (idx === module.quiz.correctIndex) cls += ' correct';
              else if (idx === selectedOption) cls += ' wrong';
            }
            return (
              <button
                key={opt}
                className={cls}
                onClick={() => {
                  setSelectedOption(idx);
                  if (idx === module.quiz.correctIndex && !isCompleted) {
                    onToggleComplete();
                  }
                }}
              >
                {opt}
              </button>
            );
          })}
        </div>
        {selectedOption !== null && (
          <div
            className={`callout ${
              selectedOption === module.quiz.correctIndex ? 'ok' : 'warn'
            }`}
            style={{ marginBottom: 0 }}
          >
            {module.quiz.explanation}
          </div>
        )}
      </section>

      <section className="card">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11.5,
                color: 'var(--accent-coral)',
                textTransform: 'uppercase',
                marginBottom: 4,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Bot size={13} /> OpenMAIC • Tutor Multi-Agente
            </div>
            <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>
              Gere uma aula interativa deste módulo com professor IA, colegas de sala, quadro branco
              e quiz no OpenMAIC.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {onOpenInStudio && (
              <button className="btn" onClick={() => onOpenInStudio(module.id)}>
                <Sparkles size={14} /> Abrir no Studio
              </button>
            )}
            <button
              className="btn primary"
              onClick={() => void handleGenerateOpenMAIC()}
              disabled={maicLoading}
            >
              {maicLoading ? <Loader2 size={14} className="spin" /> : <Bot size={14} />}
              {maicLoading ? 'Gerando Aula...' : 'Gerar Aula Multi-Agente'}
            </button>
          </div>
        </div>

        {(maicPhase || maicJob || maicError) && (
          <div className="sub-card" style={{ marginTop: 14 }}>
            {maicJob && (
              <>
                <div className="progress-header">
                  <span>
                    {maicJob.step}
                    {maicJob.totalScenes
                      ? ` (${maicJob.scenesGenerated ?? 0}/${maicJob.totalScenes} cenas)`
                      : ''}
                  </span>
                  <strong>{maicJob.progress}%</strong>
                </div>
                <div className="progress-track" style={{ marginBottom: 8 }}>
                  <div className="progress-fill" style={{ width: `${maicJob.progress}%` }} />
                </div>
              </>
            )}
            {maicPhase && (
              <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>{maicPhase}</div>
            )}
            {maicError && (
              <div className="callout danger" style={{ marginTop: 10, marginBottom: 0 }}>
                {maicError}
              </div>
            )}
            {maicJob?.result?.classroomId && (
              <div style={{ marginTop: 10 }}>
                <a
                  className="btn success"
                  href={buildClassroomUrl(maicJob.result.classroomId)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={14} /> Abrir Sala de Aula no OpenMAIC
                </a>
              </div>
            )}
          </div>
        )}
      </section>

      <div className="footer-nav">
        <div style={{ display: 'flex', gap: 10 }}>
          {onPrev && (
            <button className="btn" onClick={onPrev}>
              <ArrowLeft size={15} /> Anterior
            </button>
          )}
          <button
            className={`btn ${isCompleted ? 'success' : ''}`}
            onClick={onToggleComplete}
          >
            <CheckCircle2 size={15} />
            {isCompleted ? 'Módulo concluído' : 'Marcar como concluído'}
          </button>
        </div>
        {onNext && (
          <button className="btn primary" onClick={onNext}>
            Próximo módulo <ArrowRight size={15} />
          </button>
        )}
      </div>
    </article>
  );
}

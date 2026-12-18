import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  ExternalLink,
  Layers,
  Loader2,
  Play,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Square,
  Trash2,
  Tv,
} from 'lucide-react';
import {
  buildClassroomUrl,
  checkOpenMAICHealth,
  COURSE_CATALOG,
  defaultRequirementForModules,
  discardGenerationRun,
  generateClassroomFromModules,
  getOpenMAICWebUrl,
  listActiveGenerationRuns,
  listOpenMAICStages,
  pollClassroomJobUntilDone,
  retryGenerationRun,
  type ActiveGenerationRun,
  type ClassroomJobProgress,
  type CourseTrackId,
  type OpenMAICHealth,
  type OpenMAICStageSummary,
} from '../lib/openmaic';

interface OpenMAICViewProps {
  initialModuleId?: string | null;
}

const TRACK_LABELS: { id: CourseTrackId; label: string }[] = [
  { id: 'claude-code', label: 'Claude Code' },
  { id: 'system-design', label: 'Roadmap HLD' },
  { id: 'sd-notes', label: '28 Casos Práticos' },
  { id: 'ossu-cs-br', label: 'Ciência da Computação (OSSU)' },
  { id: 'ai-advent', label: 'Calendário da IA (9 Janelas)' },
  { id: 'google-llm', label: 'Introdução a LLMs (Google)' },
  { id: 'ai-skills', label: 'Playbook de Habilidades em IA' },
];

export function OpenMAICView({ initialModuleId }: OpenMAICViewProps) {
  const initialItem = useMemo(
    () => COURSE_CATALOG.find((item) => item.module.id === initialModuleId) ?? COURSE_CATALOG[0],
    [initialModuleId],
  );

  const [activeTrack, setActiveTrack] = useState<CourseTrackId>(initialItem.track);
  const [selectedIds, setSelectedIds] = useState<string[]>([initialItem.module.id]);
  const [requirement, setRequirement] = useState<string>(() =>
    defaultRequirementForModules([initialItem.module]),
  );
  const [requirementEdited, setRequirementEdited] = useState(false);

  const [health, setHealth] = useState<OpenMAICHealth | null>(null);
  const [healthError, setHealthError] = useState<string | null>(null);
  const [checkingHealth, setCheckingHealth] = useState(false);

  const [stages, setStages] = useState<OpenMAICStageSummary[]>([]);
  const [activeRuns, setActiveRuns] = useState<ActiveGenerationRun[]>([]);
  const [loadingStages, setLoadingStages] = useState(false);

  const [phaseMessage, setPhaseMessage] = useState<string | null>(null);
  const [job, setJob] = useState<ClassroomJobProgress | null>(null);
  const [genError, setGenError] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);

  const [embeddedClassroomId, setEmbeddedClassroomId] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const openmaicUrl = getOpenMAICWebUrl();

  const selectedModules = useMemo(
    () =>
      selectedIds
        .map((id) => COURSE_CATALOG.find((item) => item.module.id === id)?.module)
        .filter((m): m is NonNullable<typeof m> => Boolean(m)),
    [selectedIds],
  );

  useEffect(() => {
    if (!initialModuleId) return;
    const found = COURSE_CATALOG.find((item) => item.module.id === initialModuleId);
    if (found) {
      setActiveTrack(found.track);
      setSelectedIds([found.module.id]);
      setRequirement(defaultRequirementForModules([found.module]));
      setRequirementEdited(false);
    }
  }, [initialModuleId]);

  useEffect(() => {
    if (!requirementEdited && selectedModules.length > 0) {
      setRequirement(defaultRequirementForModules(selectedModules));
    }
  }, [selectedModules, requirementEdited]);

  const refreshStatus = useCallback(async () => {
    setCheckingHealth(true);
    setLoadingStages(true);
    setHealthError(null);
    try {
      const [h, s, runs] = await Promise.all([
        checkOpenMAICHealth(),
        listOpenMAICStages().catch(() => [] as OpenMAICStageSummary[]),
        listActiveGenerationRuns().catch(() => [] as ActiveGenerationRun[]),
      ]);
      setHealth(h);
      setStages(s);
      setActiveRuns(runs);
    } catch (err) {
      setHealth(null);
      setHealthError(
        err instanceof Error
          ? err.message
          : 'Não foi possível conectar ao servidor OpenMAIC na porta 3200.',
      );
    } finally {
      setCheckingHealth(false);
      setLoadingStages(false);
    }
  }, []);

  useEffect(() => {
    void refreshStatus();
  }, [refreshStatus]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const toggleModuleSelection = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      if (prev.length >= 5) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const handleGenerate = async () => {
    if (selectedModules.length === 0 || generating) return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setGenerating(true);
    setGenError(null);
    setJob(null);
    setPhaseMessage('Preparando materiais do curso...');

    try {
      const finalJob = await generateClassroomFromModules({
        modules: selectedModules,
        requirement,
        signal: controller.signal,
        onPhase: (msg) => setPhaseMessage(msg),
        onProgress: (progress) => {
          setJob(progress);
          setPhaseMessage(progress.message);
        },
      });

      if (finalJob.status === 'failed') {
        setGenError(finalJob.error || 'A geração falhou no OpenMAIC.');
        void refreshStatus();
      } else if (finalJob.result?.classroomId) {
        setEmbeddedClassroomId(finalJob.result.classroomId);
        void refreshStatus();
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setPhaseMessage('Monitoramento interrompido no navegador (o job continua no servidor).');
      } else {
        setGenError(err instanceof Error ? err.message : 'Erro ao gerar aula no OpenMAIC.');
      }
      void refreshStatus();
    } finally {
      setGenerating(false);
    }
  };

  const trackRun = async (runId: string) => {
    if (generating) return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setGenerating(true);
    setGenError(null);
    setPhaseMessage(`Acompanhando execução ${runId}...`);
    try {
      const finalJob = await pollClassroomJobUntilDone({
        jobId: runId,
        signal: controller.signal,
        onProgress: (progress) => {
          setJob(progress);
          setPhaseMessage(progress.message);
        },
      });
      if (finalJob.status === 'failed') {
        setGenError(finalJob.error || 'A geração falhou no OpenMAIC.');
      } else if (finalJob.result?.classroomId) {
        setEmbeddedClassroomId(finalJob.result.classroomId);
      }
      void refreshStatus();
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setPhaseMessage('Monitoramento interrompido no navegador (o job continua no servidor).');
      } else {
        setGenError(err instanceof Error ? err.message : 'Erro ao acompanhar job.');
      }
    } finally {
      setGenerating(false);
    }
  };

  const handleRetryRun = async (runId: string) => {
    try {
      setGenError(null);
      await retryGenerationRun(runId);
      await refreshStatus();
      void trackRun(runId);
    } catch (err) {
      setGenError(err instanceof Error ? err.message : 'Falha ao retomar execução.');
    }
  };

  const handleDiscardRun = async (runId: string) => {
    try {
      await discardGenerationRun(runId);
      await refreshStatus();
    } catch (err) {
      setGenError(err instanceof Error ? err.message : 'Falha ao descartar execução.');
    }
  };

  const handleStopPolling = () => {
    abortRef.current?.abort();
  };

  const trackItems = COURSE_CATALOG.filter((item) => item.track === activeTrack);

  return (
    <article>
      <div className="top-meta">
        <span className="pill coral">
          <Bot size={13} /> OpenMAIC • Sala Multi-Agente
        </span>
        {health ? (
          <span className="pill green">
            <CheckCircle2 size={13} /> Online (v{health.version})
          </span>
        ) : (
          <span className="pill">
            <AlertTriangle size={13} /> {checkingHealth ? 'Verificando...' : 'Offline'}
          </span>
        )}
        {health?.capabilities?.tts && <span className="pill">TTS ativo</span>}
        {health?.capabilities?.imageGeneration && <span className="pill">Imagens ativas</span>}
        {health?.capabilities?.webSearch && <span className="pill">Web Search ativo</span>}
      </div>

      <h1 className="module-title">OpenMAIC Studio</h1>
      <p className="module-lead">
        Transforme qualquer módulo das quatro trilhas em uma sala de aula interativa multi-agente
        (professor + colegas IA, quadro branco, slides e quiz) com o OpenMAIC integrado à plataforma.
      </p>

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
            <h2 className="card-title" style={{ marginBottom: 4 }}>
              <Sparkles size={18} color="var(--accent-coral)" /> Conexão com o Servidor OpenMAIC
            </h2>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-muted)' }}>
              Endpoint web: <code style={{ color: 'var(--accent-blue)' }}>{openmaicUrl}</code> •
              Provedor padrão configurado em <code>openmaic/openmaic.yml</code>
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button className="btn" onClick={() => void refreshStatus()} disabled={checkingHealth}>
              <RefreshCw size={14} /> Atualizar
            </button>
            <a className="btn" href={openmaicUrl} target="_blank" rel="noreferrer">
              <ExternalLink size={14} /> Abrir OpenMAIC
            </a>
            <a
              className="btn primary"
              href={`${openmaicUrl}/workspace`}
              target="_blank"
              rel="noreferrer"
            >
              <Bot size={14} /> Agent Workbench
            </a>
          </div>
        </div>

        {healthError && (
          <div className="callout warn" style={{ marginTop: 14, marginBottom: 0 }}>
            <strong>OpenMAIC ainda não respondeu em {openmaicUrl}.</strong>
            <div style={{ marginTop: 6 }}>
              {healthError} — Para iniciar juntos a plataforma e o OpenMAIC, execute{' '}
              <code>./start.sh</code> na raiz do projeto ou <code>./openmaic/start-openmaic.sh</code>.
            </div>
          </div>
        )}
      </section>

      <section className="card">
        <h2 className="card-title">
          <Layers size={18} color="var(--accent-blue)" /> 1. Selecione os Módulos do Curso (até 5)
        </h2>
        <p style={{ marginTop: 0, fontSize: 14, color: 'var(--text-muted)' }}>
          O Markdown original de cada módulo selecionado é enviado automaticamente à base de
          materiais do OpenMAIC antes de gerar a aula.
        </p>

        <div className="tab-group" style={{ marginBottom: 14 }}>
          {TRACK_LABELS.map((t) => (
            <button
              key={t.id}
              className={`tab-btn ${activeTrack === t.id ? 'active' : ''}`}
              onClick={() => setActiveTrack(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="sdn-chip-grid">
          {trackItems.map((item) => {
            const isSelected = selectedIds.includes(item.module.id);
            return (
              <button
                key={item.module.id}
                className={`sdn-chip ${isSelected ? 'active' : ''}`}
                onClick={() => toggleModuleSelection(item.module.id)}
                type="button"
              >
                <span className="nav-num" style={{ marginTop: 0 }}>
                  {item.module.number}
                </span>
                <span style={{ textAlign: 'left', flex: 1 }}>{item.module.shortTitle}</span>
                {isSelected && <CheckCircle2 size={14} color="var(--accent-coral)" />}
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: 18 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 6,
            }}
          >
            <label className="input-label" htmlFor="openmaic-requirement">
              Objetivo / Instrução da Aula ({selectedModules.length} módulo(s) selecionado(s))
            </label>
            {requirementEdited && (
              <button
                type="button"
                className="btn"
                style={{ padding: '4px 10px', fontSize: 12 }}
                onClick={() => {
                  setRequirementEdited(false);
                  setRequirement(defaultRequirementForModules(selectedModules));
                }}
              >
                Restaurar padrão
              </button>
            )}
          </div>
          <textarea
            id="openmaic-requirement"
            className="num-input"
            rows={3}
            style={{ width: '100%', fontFamily: 'var(--font-sans)', resize: 'vertical' }}
            value={requirement}
            onChange={(e) => {
              setRequirementEdited(true);
              setRequirement(e.target.value);
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
          <button
            className="btn primary"
            onClick={() => void handleGenerate()}
            disabled={generating || !health || selectedModules.length === 0}
          >
            {generating ? <Loader2 size={15} className="spin" /> : <Play size={15} />}
            {generating ? 'Gerando Sala de Aula...' : 'Gerar Aula no OpenMAIC'}
          </button>
          {generating && (
            <button className="btn" onClick={handleStopPolling}>
              <Square size={14} /> Parar acompanhamento
            </button>
          )}
        </div>

        {(phaseMessage || job || genError) && (
          <div className="sub-card" style={{ marginTop: 16 }}>
            {job && (
              <>
                <div className="progress-header">
                  <span>
                    Status: <strong>{job.step}</strong>
                    {job.totalScenes
                      ? ` (${job.scenesGenerated ?? 0}/${job.totalScenes} cenas)`
                      : ''}
                  </span>
                  <strong>{job.progress}%</strong>
                </div>
                <div className="progress-track" style={{ marginBottom: 10 }}>
                  <div className="progress-fill" style={{ width: `${job.progress}%` }} />
                </div>
              </>
            )}
            {phaseMessage && (
              <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>{phaseMessage}</div>
            )}
            {genError && (
              <div className="callout danger" style={{ marginTop: 10, marginBottom: 0 }}>
                {genError}
              </div>
            )}
            {job?.result?.classroomId && (
              <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
                <a
                  className="btn success"
                  href={buildClassroomUrl(job.result.classroomId)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={14} /> Abrir Sala de Aula Gerada
                </a>
                <button
                  className="btn"
                  onClick={() => setEmbeddedClassroomId(job.result?.classroomId ?? null)}
                >
                  <Tv size={14} /> Visualizar Abaixo
                </button>
              </div>
            )}
          </div>
        )}

        {activeRuns.length > 0 && (
          <div style={{ marginTop: 16 }}>
            <div className="input-label" style={{ marginBottom: 8 }}>
              Execuções no Servidor ({activeRuns.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {activeRuns.map((run) => (
                <div
                  key={run.id}
                  className="sub-card"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ flex: 1, minWidth: 220 }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                      {run.id} • <strong>{run.state}</strong>
                      {run.step ? ` (${run.step})` : ''}
                      {run.progress?.scenesTotal
                        ? ` • ${run.progress.scenesCompleted}/${run.progress.scenesTotal} cenas`
                        : ''}
                    </div>
                    {run.error?.message && (
                      <div style={{ fontSize: 12.5, color: 'var(--danger-text, var(--accent-coral))', marginTop: 4 }}>
                        {run.error.message}
                      </div>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {run.state === 'paused' ? (
                      <button className="btn primary" onClick={() => void handleRetryRun(run.id)} disabled={generating}>
                        <RotateCcw size={13} /> Retomar
                      </button>
                    ) : (
                      <button className="btn" onClick={() => void trackRun(run.id)} disabled={generating}>
                        <Play size={13} /> Acompanhar
                      </button>
                    )}
                    {!run.stageId && (
                      <button className="btn" onClick={() => void handleDiscardRun(run.id)}>
                        <Trash2 size={13} /> Descartar
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="card">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 10,
            marginBottom: 12,
          }}
        >
          <h2 className="card-title" style={{ margin: 0 }}>
            <Tv size={18} color="var(--accent-green)" /> 2. Salas de Aula Salvas no OpenMAIC
          </h2>
          <span className="pill">{stages.length} sala(s)</span>
        </div>

        {loadingStages ? (
          <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Carregando salas...</p>
        ) : stages.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 0 }}>
            Nenhuma sala de aula salva ainda. Selecione um módulo acima e clique em{' '}
            <strong>Gerar Aula no OpenMAIC</strong> ou crie uma no{' '}
            <a
              href={`${openmaicUrl}/workspace`}
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--accent-blue)' }}
            >
              Agent Workbench
            </a>
            .
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {stages.map((stage) => (
              <div
                key={stage.id}
                className="sub-card"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ minWidth: 220, flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{stage.name}</div>
                  {stage.description && (
                    <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
                      {stage.description}
                    </div>
                  )}
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11.5,
                      color: 'var(--text-dim)',
                      marginTop: 4,
                    }}
                  >
                    ID: {stage.id}
                    {typeof stage.sceneCount === 'number' ? ` • ${stage.sceneCount} cenas` : ''}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button className="btn" onClick={() => setEmbeddedClassroomId(stage.id)}>
                    <Tv size={14} /> Incorporar aqui
                  </button>
                  <a
                    className="btn primary"
                    href={buildClassroomUrl(stage.id)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink size={14} /> Abrir Sala
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {embeddedClassroomId && (
        <section className="card">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 10,
              marginBottom: 12,
              flexWrap: 'wrap',
            }}
          >
            <h2 className="card-title" style={{ margin: 0 }}>
              Sala Interativa Incorporada ({embeddedClassroomId})
            </h2>
            <div style={{ display: 'flex', gap: 8 }}>
              <a
                className="btn"
                href={buildClassroomUrl(embeddedClassroomId)}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={14} /> Tela Cheia
              </a>
              <button className="btn" onClick={() => setEmbeddedClassroomId(null)}>
                Fechar preview
              </button>
            </div>
          </div>
          <iframe
            title={`OpenMAIC Classroom ${embeddedClassroomId}`}
            src={buildClassroomUrl(embeddedClassroomId)}
            style={{
              width: '100%',
              height: '680px',
              border: '1px solid var(--border-strong)',
              borderRadius: 12,
              background: 'var(--inset, #0b0c0a)',
            }}
          />
        </section>
      )}
    </article>
  );
}

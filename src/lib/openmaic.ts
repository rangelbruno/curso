import { COURSE_MODULES, type CourseModule } from '../data/courseData';
import { SD_MODULES } from '../data/systemDesignData';
import { SDN_MODULES } from '../data/sdNotesData';
import { OSSU_MODULES } from '../data/ossuCsData';
import { AI_ADVENT_MODULES } from '../data/aiAdventData';
import { GOOGLE_LLM_MODULES } from '../data/googleLlmData';
import { AI_SKILLS_MODULES } from '../data/aiSkillsData';

export type CourseTrackId =
  | 'claude-code'
  | 'system-design'
  | 'sd-notes'
  | 'ossu-cs-br'
  | 'ai-advent'
  | 'google-llm'
  | 'ai-skills';

export interface CourseCatalogItem {
  track: CourseTrackId;
  trackLabel: string;
  module: CourseModule;
  markdownPath: string;
  filename: string;
}

export const OPENMAIC_API_BASE = '/openmaic-api';

export function getOpenMAICWebUrl(): string {
  const configured = import.meta.env.VITE_OPENMAIC_URL;
  if (configured && configured.trim()) {
    return configured.trim().replace(/\/+$/, '');
  }
  if (typeof window !== 'undefined' && window.location.hostname) {
    return `${window.location.protocol}//${window.location.hostname}:3200`;
  }
  return 'http://localhost:3200';
}

export function buildClassroomUrl(classroomId: string): string {
  return `${getOpenMAICWebUrl()}/classroom/${encodeURIComponent(classroomId)}`;
}

const MODULE_MARKDOWN_FILES: Record<string, string> = {
  'modulo-01': '../../modulos/01-introducao-e-novo-modelo-mental.md',
  'modulo-02': '../../modulos/02-enxugando-o-claudemd-e-prompt-audit.md',
  'modulo-03': '../../modulos/03-auto-mode-vs-deny-rules.md',
  'modulo-04': '../../modulos/04-sandbox-e-sessoes-na-nuvem.md',
  'modulo-05': '../../modulos/05-verificacao-checkpoints-e-hooks.md',
  'modulo-06': '../../modulos/06-ci-revisao-e-orquestracao.md',
  'modulo-07': '../../modulos/07-guia-pratico-de-adocao.md',
  'sd-modulo-01': '../../modulos/system-design/01-fundamentos-de-engenharia.md',
  'sd-modulo-02': '../../modulos/system-design/02-principios-e-estimativas.md',
  'sd-modulo-03': '../../modulos/system-design/03-blocos-de-construcao.md',
  'sd-modulo-04': '../../modulos/system-design/04-sistemas-distribuidos.md',
  'sd-modulo-05': '../../modulos/system-design/05-resiliencia-e-producao.md',
  'sd-modulo-06': '../../modulos/system-design/06-padroes-de-arquitetura.md',
  'sd-modulo-07': '../../modulos/system-design/07-problemas-e-solucoes.md',
  'sd-modulo-08': '../../modulos/system-design/08-preparacao-entrevistas-e-referencia.md',
  'sdn-mod-01': '../../modulos/system-design-notes/01-escala-estimativas-e-framework.md',
  'sdn-mod-02': '../../modulos/system-design-notes/02-blocos-centrais.md',
  'sdn-mod-03': '../../modulos/system-design-notes/03-sistemas-web-classicos.md',
  'sdn-mod-04': '../../modulos/system-design-notes/04-tempo-real-busca-e-midia.md',
  'sdn-mod-05': '../../modulos/system-design-notes/05-geo-e-mensageria.md',
  'sdn-mod-06': '../../modulos/system-design-notes/06-observabilidade-dados-reservas-s3.md',
  'sdn-mod-07': '../../modulos/system-design-notes/07-reservas-storage-e-fintech.md',
  'ossu-mod-00': '../../modulos/ossu-cs-br/00-fundamentos-e-metodo-de-estudo.md',
  'ossu-mod-01': '../../modulos/ossu-cs-br/01-etapa-01-bases-computacao-e-matematica.md',
  'ossu-mod-02': '../../modulos/ossu-cs-br/02-etapa-02-calculo-estruturas-e-poo.md',
  'ossu-mod-03': '../../modulos/ossu-cs-br/03-etapa-03-grafos-arquitetura-e-paradigma-funcional.md',
  'ossu-mod-04': '../../modulos/ossu-cs-br/04-etapa-04-algoritmos-bd-arquitetura-e-logica.md',
  'ossu-mod-05': '../../modulos/ossu-cs-br/05-etapa-05-redes-engenharia-so-e-grafica.md',
  'ossu-mod-06': '../../modulos/ossu-cs-br/06-etapa-06-automatos-ia-distribuidos-e-calculo-iii.md',
  'ossu-mod-07': '../../modulos/ossu-cs-br/07-etapa-07-teoria-deep-learning-compiladores-e-quantica.md',
  'ossu-mod-08': '../../modulos/ossu-cs-br/08-especializacoes-eletivas-e-proximo-passo.md',
  'ai-mod-01': '../../modulos/ai-advent/01-rag.md',
  'ai-mod-02': '../../modulos/ai-advent/02-inference.md',
  'ai-mod-03': '../../modulos/ai-advent/03-embeddings.md',
  'ai-mod-04': '../../modulos/ai-advent/04-context-window.md',
  'ai-mod-05': '../../modulos/ai-advent/05-tokens.md',
  'ai-mod-06': '../../modulos/ai-advent/06-semantic-search.md',
  'ai-mod-07': '../../modulos/ai-advent/07-mcp.md',
  'ai-mod-08': '../../modulos/ai-advent/08-models.md',
  'ai-mod-09': '../../modulos/ai-advent/09-tool-calling.md',
  'llm-01': '../../modulos/google-llm/01-o-que-sao-llms.md',
  'llm-02': '../../modulos/google-llm/02-pre-treino-e-fine-tuning.md',
  'llm-03': '../../modulos/google-llm/03-casos-de-uso-praticos.md',
  'llm-04': '../../modulos/google-llm/04-prompt-design-e-parametros.md',
  'llm-05': '../../modulos/google-llm/05-prompt-tuning-e-petm.md',
  'llm-06': '../../modulos/google-llm/06-google-cloud-e-vertex-ai.md',
  'ais-01': '../../modulos/ai-skills/01-estrategia-e-panorama.md',
  'ais-02': '../../modulos/ai-skills/02-passo-01-linha-de-base.md',
  'ais-03': '../../modulos/ai-skills/03-passo-02-ia-no-fluxo.md',
  'ais-04': '../../modulos/ai-skills/04-passo-03-confianca.md',
  'ais-05': '../../modulos/ai-skills/05-passo-04-ensino-flexivel.md',
  'ais-06': '../../modulos/ai-skills/06-passo-05-marcos-e-badges.md',
};

const markdownLoaders = import.meta.glob('../../modulos/**/*.md', {
  query: '?raw',
  import: 'default',
}) as Record<string, () => Promise<string>>;

export const COURSE_CATALOG: CourseCatalogItem[] = [
  ...COURSE_MODULES.map((module) => ({
    track: 'claude-code' as const,
    trackLabel: 'Claude Code',
    module,
    markdownPath: MODULE_MARKDOWN_FILES[module.id] ?? '',
    filename: `${module.id}.md`,
  })),
  ...SD_MODULES.map((module) => ({
    track: 'system-design' as const,
    trackLabel: 'Roadmap HLD',
    module,
    markdownPath: MODULE_MARKDOWN_FILES[module.id] ?? '',
    filename: `${module.id}.md`,
  })),
  ...SDN_MODULES.map((module) => ({
    track: 'sd-notes' as const,
    trackLabel: '28 Casos Práticos',
    module,
    markdownPath: MODULE_MARKDOWN_FILES[module.id] ?? '',
    filename: `${module.id}.md`,
  })),
  ...OSSU_MODULES.map((module) => ({
    track: 'ossu-cs-br' as const,
    trackLabel: 'Ciência da Computação (OSSU)',
    module,
    markdownPath: MODULE_MARKDOWN_FILES[module.id] ?? '',
    filename: `${module.id}.md`,
  })),
  ...AI_ADVENT_MODULES.map((module) => ({
    track: 'ai-advent' as const,
    trackLabel: 'Calendário da IA (9 Janelas)',
    module,
    markdownPath: MODULE_MARKDOWN_FILES[module.id] ?? '',
    filename: `${module.id}.md`,
  })),
  ...GOOGLE_LLM_MODULES.map((module) => ({
    track: 'google-llm' as const,
    trackLabel: 'Introdução a LLMs (Google)',
    module,
    markdownPath: MODULE_MARKDOWN_FILES[module.id] ?? '',
    filename: `${module.id}.md`,
  })),
  ...AI_SKILLS_MODULES.map((module) => ({
    track: 'ai-skills' as const,
    trackLabel: 'Playbook de Habilidades em IA',
    module,
    markdownPath: MODULE_MARKDOWN_FILES[module.id] ?? '',
    filename: `${module.id}.md`,
  })),
];

function serializeModuleFallback(module: CourseModule): string {
  const lines: string[] = [`# ${module.title}`, '', module.lead, ''];
  for (const section of module.sections) {
    lines.push(`## ${section.title}`, '');
    for (const p of section.paragraphs) {
      lines.push(p, '');
    }
    if (section.bullets?.length) {
      for (const b of section.bullets) {
        lines.push(`- ${b.label ? `**${b.label}**: ` : ''}${b.text}`);
      }
      lines.push('');
    }
    if (section.table) {
      lines.push(`| ${section.table.headers.join(' | ')} |`);
      lines.push(`| ${section.table.headers.map(() => '---').join(' | ')} |`);
      for (const row of section.table.rows) {
        lines.push(`| ${row.join(' | ')} |`);
      }
      lines.push('');
    }
  }
  return lines.join('\n');
}

export async function loadModuleMarkdown(module: CourseModule): Promise<{
  filename: string;
  content: string;
}> {
  const path = MODULE_MARKDOWN_FILES[module.id];
  const loader = path ? markdownLoaders[path] : undefined;
  const filename = path ? path.split('/').pop() || `${module.id}.md` : `${module.id}.md`;
  if (loader) {
    const content = await loader();
    return { filename, content };
  }
  return { filename, content: serializeModuleFallback(module) };
}

export interface OpenMAICHealth {
  status: string;
  version: string;
  accessCodeConfigured?: boolean;
  capabilities?: {
    webSearch?: boolean;
    imageGeneration?: boolean;
    videoGeneration?: boolean;
    tts?: boolean;
  };
}

export interface OpenMAICStageSummary {
  id: string;
  name: string;
  description?: string;
  sceneCount?: number;
  createdAt?: number;
  updatedAt?: number;
}

export interface ClassroomJobProgress {
  jobId: string;
  status: 'queued' | 'running' | 'succeeded' | 'failed';
  step: string;
  progress: number;
  message: string;
  pollIntervalMs?: number;
  scenesGenerated?: number;
  totalScenes?: number;
  error?: string;
  done: boolean;
  result?: {
    classroomId: string;
    url: string;
    scenesCount?: number;
    warning?: string;
  };
}

export interface ActiveGenerationRun {
  id: string;
  state: string;
  step: string | null;
  progress: {
    scenesTotal: number;
    scenesCompleted: number;
  };
  error?: {
    step?: string;
    message?: string;
    errorCode?: string;
  } | null;
  stageId?: string | null;
  updatedAt?: string;
}

async function parseJsonResponse<T>(res: Response): Promise<T> {
  const text = await res.text();
  let data: unknown;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new Error(`Resposta inesperada do OpenMAIC (HTTP ${res.status})`);
  }
  if (!res.ok) {
    const errObj = data as { error?: string | { message?: string }; message?: string };
    const msg =
      typeof errObj.error === 'string'
        ? errObj.error
        : errObj.error?.message || errObj.message || `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return data as T;
}

export async function checkOpenMAICHealth(): Promise<OpenMAICHealth> {
  const res = await fetch(`${OPENMAIC_API_BASE}/health`, { credentials: 'include' });
  const payload = await parseJsonResponse<{ data?: OpenMAICHealth } & OpenMAICHealth>(res);
  return payload.data ?? payload;
}

export async function listOpenMAICStages(): Promise<OpenMAICStageSummary[]> {
  const res = await fetch(`${OPENMAIC_API_BASE}/stages`, { credentials: 'include' });
  const payload = await parseJsonResponse<{ stages?: OpenMAICStageSummary[] }>(res);
  return Array.isArray(payload.stages) ? payload.stages : [];
}

export async function listActiveGenerationRuns(): Promise<ActiveGenerationRun[]> {
  const res = await fetch(`${OPENMAIC_API_BASE}/generation-runs?active=1`, {
    credentials: 'include',
  });
  const payload = await parseJsonResponse<{
    data?: { runs?: ActiveGenerationRun[] };
    runs?: ActiveGenerationRun[];
  }>(res);
  const runs = payload.data?.runs ?? payload.runs;
  return Array.isArray(runs) ? runs : [];
}

export async function retryGenerationRun(runId: string): Promise<void> {
  const commandId =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `retry-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const res = await fetch(
    `${OPENMAIC_API_BASE}/generation-runs/${encodeURIComponent(runId)}/retry`,
    {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ commandId }),
    },
  );
  await parseJsonResponse<unknown>(res);
}

export async function discardGenerationRun(runId: string): Promise<void> {
  const res = await fetch(`${OPENMAIC_API_BASE}/generation-runs/${encodeURIComponent(runId)}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  await parseJsonResponse<unknown>(res);
}

export async function uploadModuleMaterial(
  module: CourseModule,
  signal?: AbortSignal,
): Promise<{ materialId: string; filename: string }> {
  const { filename, content } = await loadModuleMarkdown(module);
  const res = await fetch(`${OPENMAIC_API_BASE}/materials`, {
    method: 'POST',
    credentials: 'include',
    signal,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'X-Material-Filename': encodeURIComponent(filename),
    },
    body: content,
  });
  const payload = await parseJsonResponse<{ materialId: string }>(res);
  return { materialId: payload.materialId, filename };
}

export async function startClassroomGeneration(
  requirement: string,
  materialIds: string[],
  signal?: AbortSignal,
): Promise<ClassroomJobProgress> {
  const res = await fetch(`${OPENMAIC_API_BASE}/generate-classroom`, {
    method: 'POST',
    credentials: 'include',
    signal,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      requirement,
      ...(materialIds.length > 0 ? { materialIds } : {}),
    }),
  });
  const payload = await parseJsonResponse<{ data?: ClassroomJobProgress } & ClassroomJobProgress>(
    res,
  );
  return payload.data ?? payload;
}

export async function pollClassroomJob(
  jobId: string,
  signal?: AbortSignal,
): Promise<ClassroomJobProgress> {
  const res = await fetch(`${OPENMAIC_API_BASE}/generate-classroom/${encodeURIComponent(jobId)}`, {
    credentials: 'include',
    signal,
  });
  const payload = await parseJsonResponse<{ data?: ClassroomJobProgress } & ClassroomJobProgress>(
    res,
  );
  return payload.data ?? payload;
}

export function defaultRequirementForModules(modules: CourseModule[]): string {
  if (modules.length === 1) {
    const m = modules[0];
    return (
      `Crie uma aula interativa multi-agente em Português do Brasil baseada no material enviado ` +
      `sobre "${m.title}". Estruture com slides claros, explicações didáticas com exemplos práticos, ` +
      `diagramas no quadro branco e um quiz de fixação ao final.`
    );
  }
  const titles = modules.map((m) => m.shortTitle).join(', ');
  return (
    `Crie uma aula interativa multi-agente em Português do Brasil integrando os seguintes tópicos ` +
    `dos materiais enviados: ${titles}. Inclua slides didáticos, trade-offs práticos e quiz de revisão.`
  );
}

export async function pollClassroomJobUntilDone(options: {
  jobId: string;
  onProgress?: (progress: ClassroomJobProgress) => void;
  signal?: AbortSignal;
}): Promise<ClassroomJobProgress> {
  const { jobId, onProgress, signal } = options;
  let job = await pollClassroomJob(jobId, signal);
  onProgress?.(job);

  while (!job.done) {
    if (signal?.aborted) {
      throw new DOMException('Geração cancelada no navegador', 'AbortError');
    }
    const waitMs = Math.max(2000, Math.min(job.pollIntervalMs ?? 4000, 6000));
    await new Promise<void>((resolve, reject) => {
      const timer = window.setTimeout(resolve, waitMs);
      signal?.addEventListener(
        'abort',
        () => {
          window.clearTimeout(timer);
          reject(new DOMException('Geração cancelada no navegador', 'AbortError'));
        },
        { once: true },
      );
    });
    job = await pollClassroomJob(job.jobId, signal);
    onProgress?.(job);
  }

  return job;
}

export async function generateClassroomFromModules(options: {
  modules: CourseModule[];
  requirement?: string;
  onProgress?: (progress: ClassroomJobProgress) => void;
  onPhase?: (phase: string) => void;
  signal?: AbortSignal;
}): Promise<ClassroomJobProgress> {
  const { modules, requirement, onProgress, onPhase, signal } = options;
  const materialIds: string[] = [];

  for (let i = 0; i < modules.length; i += 1) {
    const mod = modules[i];
    onPhase?.(`Enviando material ${i + 1}/${modules.length}: ${mod.shortTitle}...`);
    const uploaded = await uploadModuleMaterial(mod, signal);
    materialIds.push(uploaded.materialId);
  }

  onPhase?.('Iniciando geração multi-agente no OpenMAIC...');
  const finalRequirement = requirement?.trim() || defaultRequirementForModules(modules);
  const initialJob = await startClassroomGeneration(finalRequirement, materialIds, signal);
  onProgress?.(initialJob);

  if (initialJob.done) return initialJob;
  return pollClassroomJobUntilDone({ jobId: initialJob.jobId, onProgress, signal });
}

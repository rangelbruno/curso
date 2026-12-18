import { useLayoutEffect, useState } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, AudioLines, Award, BookOpen,
  Bot,
  BrainCircuit,
  Calendar,
  CheckCircle2,
  Download,
  Compass,
  Cpu,
  FileCode2,
  FlaskConical,
  Gamepad2,
  GraduationCap,
  Layers,
  Map as MapIcon,
  Menu,
  Mic,
  ClipboardCheck,
  Moon,
  Sun,
  Network,
  Database,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { COURSE_MODULES } from './data/courseData';
import { SD_MODULES } from './data/systemDesignData';
import { SDN_MODULES } from './data/sdNotesData';
import { OSSU_MODULES } from './data/ossuCsData';
import { AI_ADVENT_MODULES } from './data/aiAdventData';
import { SD11_META, SD11_MODULES, type SD11LabTab } from './data/sd11Data';
import { HTS_MODULES } from './data/howToSpeakData';
import { OTW_MODULES } from './data/overTheWireData';
import { GOOGLE_LLM_MODULES } from './data/googleLlmData';
import { AI_SKILLS_MODULES } from './data/aiSkillsData';
import { ModuleView } from './components/ModuleView';
import { DecisionLabView, TemplatesView } from './components/DecisionLab';
import { SystemDesignLabView } from './components/SystemDesignLab';
import { ProblemsCatalogView, StudyReferenceView } from './components/SystemDesignReference';
import { SDNotesExplorerView } from './components/SDNotesExplorer';
import {
  OssuCurriculumExplorerView,
  OssuSpecializationsView,
} from './components/OssuCurriculumExplorer';
import { AIAdventCalendarView } from './components/AIAdventCalendarView';
import { AIAdventLabView } from './components/AIAdventLab';
import { OpenMAICView } from './components/OpenMAICView';
import { SD11LabView } from './components/SD11Lab';
import { SD11OverviewView, SD11ReferencesView } from './components/SD11Reference';
import { HowToSpeakPracticeView } from './components/HowToSpeakPractice';
import { OverTheWireHubView } from './components/OverTheWireHub';
import { OverTheWireLabView } from './components/OverTheWireLab';
import { GoogleLLMLabView } from './components/GoogleLLMLab';
import { AISkillsLabView } from './components/AISkillsLab';

type TrackId = 'claude-code' | 'system-design' | 'sd-notes' | 'ossu-cs-br' | 'ai-advent' | 'sd-11' | 'como-falar' | 'overthewire' | 'google-llm' | 'ai-skills';
type ActiveRoute = string;

const TRACK_META: Record<
  TrackId,
  {
    badge: string;
    title: string;
    subtitle: string;
    mobileTitle: string;
    modulesLabel: string;
    firstRoute: string;
    nextAfterModules: string;
  }
> = {
  'claude-code': {
    badge: 'AI Engineer CODE 2026 • PT-BR',
    title: 'Repensando o Claude Code',
    subtitle: 'Baseado na palestra de Lydia Hallie (Anthropic)',
    mobileTitle: 'Claude Code — Boas Práticas',
    modulesLabel: 'Módulos — Claude Code',
    firstRoute: COURSE_MODULES[0].id,
    nextAfterModules: 'lab',
  },
  'system-design': {
    badge: 'Engineering Atlas • CC BY-NC-SA 4.0',
    title: 'System Design (Roadmap)',
    subtitle: 'Baseado em One-stop System Design Resource',
    mobileTitle: 'System Design — Roadmap',
    modulesLabel: 'Partes I–VIII — Roadmap HLD',
    firstRoute: SD_MODULES[0].id,
    nextAfterModules: 'sd-lab',
  },
  'sd-notes': {
    badge: 'System Design Notes • Vol. 1 & 2',
    title: '28 Casos Práticos',
    subtitle: 'Baseado em liquidslr/system-design-notes',
    mobileTitle: 'System Design — 28 Casos',
    modulesLabel: 'Módulos — 28 Capítulos',
    firstRoute: SDN_MODULES[0].id,
    nextAfterModules: 'sdn-explorer',
  },
  'ossu-cs-br': {
    badge: 'OSSU CS BR • UBL (MIT)',
    title: 'Ciência da Computação',
    subtitle: 'Baseado em ossu/computer-science-br',
    mobileTitle: 'Ciência da Computação — OSSU BR',
    modulesLabel: 'Etapas — Currículo UBL',
    firstRoute: OSSU_MODULES[0].id,
    nextAfterModules: 'ossu-grade',
  },
  'ai-advent': {
    badge: 'Calendário da IA • PT-BR',
    title: 'Fundamentos de IA em 9 Janelas',
    subtitle: 'Inspirado no AI Advent Calendar — conceitos essenciais com analogias e visuais',
    mobileTitle: 'Calendário da IA — 9 Janelas',
    modulesLabel: 'Janelas 01–09 — Conceitos',
    firstRoute: 'ai-advent-calendar',
    nextAfterModules: 'ai-advent-lab',
  },
  'sd-11': {
    badge: 'DDIA 2ª ed. • Kleppmann & Riccomini',
    title: '11 Conceitos de System Design',
    subtitle: 'Do diagrama ao motor do banco — básico ao avançado',
    mobileTitle: 'System Design — 11 Conceitos',
    modulesLabel: 'Conceitos 01–11',
    firstRoute: 'sd11-overview',
    nextAfterModules: 'sd11-refs',
  },
  'como-falar': {
    badge: 'MIT OpenCourseWare • CC BY-NC-SA 4.0',
    title: 'Como Falar',
    subtitle: 'Baseado na aula How To Speak, de Patrick Winston (MIT)',
    mobileTitle: 'Como Falar — Winston',
    modulesLabel: 'Módulos 01–07 — A aula',
    firstRoute: HTS_MODULES[0].id,
    nextAfterModules: 'hts-pratica',
  },
  overthewire: {
    badge: 'OverTheWire • PT-BR',
    title: 'OverTheWire Wargames',
    subtitle: 'Baseado em overthewire.org/wargames — Linux, Web, Cripto e Binários',
    mobileTitle: 'OverTheWire — PT-BR',
    modulesLabel: 'Módulos 01–08 — Wargames',
    firstRoute: 'otw-hub',
    nextAfterModules: 'otw-lab',
  },
  'google-llm': {
    badge: 'Google Skills · Course 539 • PT-BR',
    title: 'Introdução a LLMs',
    subtitle: 'Baseado em Google Skills (Trilha 118: Introduction to Generative AI)',
    mobileTitle: 'Google Skills — LLMs',
    modulesLabel: 'Módulos 01–06 — LLMs',
    firstRoute: GOOGLE_LLM_MODULES[0].id,
    nextAfterModules: 'llm-lab',
  },
  'ai-skills': {
    badge: 'Google Cloud · AI Skills Playbook • PT-BR',
    title: 'Playbook de Habilidades em IA',
    subtitle: 'Baseado em The AI skills playbook (Google Cloud)',
    mobileTitle: 'AI Skills Playbook',
    modulesLabel: 'Módulos 01–06 — 5 Passos',
    firstRoute: AI_SKILLS_MODULES[0].id,
    nextAfterModules: 'ais-lab',
  },
};

export function App() {
  const [lightTheme, setLightTheme] = useState(() => {
    try {
      return localStorage.getItem('curso-tema') === 'claro';
    } catch {
      return false;
    }
  });

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = lightTheme ? 'light' : 'dark';
    try {
      localStorage.setItem('curso-tema', lightTheme ? 'claro' : 'escuro');
    } catch {
      // A preferência continua válida para a sessão.
    }
  }, [lightTheme]);

  const themeButton = (
    <button className="btn theme-toggle" aria-label="Tema claro" aria-pressed={lightTheme}
      title={lightTheme ? 'Ativar tema escuro' : 'Ativar tema claro'}
      onClick={() => setLightTheme(value => !value)}>
      {lightTheme ? <Moon size={17} /> : <Sun size={17} />}
      <span>Tema {lightTheme ? 'escuro' : 'claro'}</span>
    </button>
  );
  const [home, setHome] = useState(true);
  const [track, setTrack] = useState<TrackId>('claude-code');
  const [active, setActive] = useState<ActiveRoute>(COURSE_MODULES[0].id);
  const [studioModuleId, setStudioModuleId] = useState<string | null>(null);
  const [sd11Tab, setSd11Tab] = useState<SD11LabTab>('diagrama');
  const [menuOpen, setMenuOpen] = useState(false);
  const [completed, setCompleted] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('curso-claude-code-completed');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const toggleComplete = (id: string) => {
    const next = { ...completed, [id]: !completed[id] };
    setCompleted(next);
    try {
      localStorage.setItem('curso-claude-code-completed', JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const allModules = [
    ...COURSE_MODULES,
    ...SD_MODULES,
    ...SDN_MODULES,
    ...OSSU_MODULES,
    ...AI_ADVENT_MODULES,
    ...SD11_MODULES,
    ...HTS_MODULES,
    ...OTW_MODULES,
    ...GOOGLE_LLM_MODULES,
    ...AI_SKILLS_MODULES,
  ];
  const trackModules =
    track === 'claude-code'
      ? COURSE_MODULES
      : track === 'system-design'
        ? SD_MODULES
        : track === 'sd-notes'
          ? SDN_MODULES
          : track === 'ossu-cs-br'
            ? OSSU_MODULES
            : track === 'sd-11'
              ? SD11_MODULES
              : track === 'como-falar'
                ? HTS_MODULES
                : track === 'overthewire'
                  ? OTW_MODULES
                  : track === 'google-llm'
                    ? GOOGLE_LLM_MODULES
                    : track === 'ai-skills'
                      ? AI_SKILLS_MODULES
                      : AI_ADVENT_MODULES;

  const trackCompletedCount = trackModules.filter((m) => completed[m.id]).length;
  const trackPct = Math.round((trackCompletedCount / trackModules.length) * 100);
  const totalCompletedCount = allModules.filter((m) => completed[m.id]).length;

  const currentIndex = trackModules.findIndex((m) => m.id === active);
  const currentModule = currentIndex >= 0 ? trackModules[currentIndex] : null;
  const meta = TRACK_META[track];
  const TrackIcon = { "claude-code": Cpu, "system-design": Network, "sd-notes": Layers, "ossu-cs-br": GraduationCap, "ai-advent": Sparkles, "sd-11": Database, "como-falar": Mic, overthewire: Terminal, "google-llm": BrainCircuit, "ai-skills": Award }[track];

  const navigate = (route: ActiveRoute) => {
    setActive(route);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchTrack = (nextTrack: TrackId) => {
    setHome(false);
    setTrack(nextTrack);
    setActive(TRACK_META[nextTrack].firstRoute);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (home) {
    const tracks = [
      ['claude-code', Cpu, 'Claude Code', 'Agentes e automação', COURSE_MODULES.length],
      ['system-design', Network, 'System Design', 'Arquitetura de sistemas', SD_MODULES.length],
      ['sd-notes', Layers, '28 Casos Práticos', 'Estudos de arquitetura', SDN_MODULES.length],
      ['ossu-cs-br', GraduationCap, 'Ciência da Computação', 'Currículo OSSU BR', OSSU_MODULES.length],
      ['ai-advent', Sparkles, 'Fundamentos de IA', 'Inteligência artificial', AI_ADVENT_MODULES.length],
      ['sd-11', Database, '11 Conceitos de System Design', 'Sistemas distribuídos', SD11_MODULES.length],
      ['como-falar', Mic, 'Como Falar', 'Comunicação e oratória', HTS_MODULES.length],
      ['overthewire', Terminal, 'OverTheWire Wargames', 'Segurança, Linux, Web e CTF', OTW_MODULES.length],
      ['google-llm', BrainCircuit, 'Introdução a LLMs (Google)', 'Modelos grandes, prompts e Vertex AI', GOOGLE_LLM_MODULES.length],
      ['ai-skills', Award, 'Playbook de Habilidades em IA', 'Estratégia em 5 passos para equipes prontas para IA', AI_SKILLS_MODULES.length],
    ] as const;
    return <div className="campus">
      <header className="campus-top"><strong><AudioLines /> Atlas<span> / </span>Academia</strong>{themeButton}</header>
      <main className="campus-main">
        <section className="campus-hero">
          <div className="terrain" aria-hidden="true"><Terrain /></div>
          <div className="hero-copy"><span className="campus-label">ATLAS DE HABILIDADES</span>
            <h1>Habilidades<br/><em>na prática.</em></h1>
            <p>Aprenda a abrir uma palestra, comunicar ideias com clareza, projetar sistemas e trabalhar com IA.</p>
            <a href="#trilhas">Explorar trilhas <ArrowRight size={17}/></a>
          </div>
        </section>
        <section id="trilhas"><header className="catalog-head"><h2>Trilhas de estudo</h2><small>{tracks.length} trilhas · {allModules.length} módulos</small></header>
        <div className="catalog-grid">{tracks.map(([id, Icon, title, description, count], index) =>
          <button className="catalog-card" key={id} onClick={() => switchTrack(id)}>
            <div className="card-top"><Icon size={25}/><ArrowUpRight size={18}/></div>
            <small>TRILHA {String(index + 1).padStart(2, '0')}</small><h3>{title}</h3><p>{description}</p>
            <span className="card-count"><BookOpen size={14}/>{count} módulos</span>
          </button>)}</div></section>
        <section id="jogos"><header className="catalog-head"><h2>Área de Jogos</h2><small>aprender jogando · feito com Game-Anything</small></header>
        <div className="catalog-grid games">
          <a className="catalog-card game-card" href="/jogos/vila-das-palavras/index.html">
            <div className="card-top"><Gamepad2 size={25}/><ArrowUpRight size={18}/></div>
            <small>JOGO 01 · 7 A 10 ANOS</small><h3>Word Village · Vila das Palavras</h3>
            <p>RPG em pixel art para aprender inglês: explore a vila, ajude os moradores e vença as Bagunças com palavras.</p>
            <span className="card-count"><BookOpen size={14}/>30 palavras · 5 missões</span>
          </a>
        </div></section>
        <SiteFooter />
      </main></div>;
  }

  return (
    <>
      <header className="mobile-bar">
        <span style={{ fontFamily: 'var(--font-serif)', fontSize: 20 }}>{meta.mobileTitle}</span>
        {themeButton}
        <button className="btn" onClick={() => setMenuOpen((o) => !o)} aria-expanded={menuOpen} aria-controls="course-menu" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}>
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>

      <div className="app-shell" data-track={track}>
        <aside id="course-menu" className={`sidebar ${menuOpen ? 'open' : ''}`}>
          <div className="sidebar-tools">
            <button className="back-to-catalog" onClick={() => { setHome(true); setMenuOpen(false); window.scrollTo(0, 0); }}>
              <ArrowLeft size={16} /> Página inicial
            </button>
            {themeButton}
          </div>
          <section className="sidebar-summary" aria-label="Resumo da trilha">
            <div className="sidebar-heading">
              <span className="course-symbol"><TrackIcon size={23} /></span>
              <h2 className="brand-title">{meta.title}</h2>
            </div>
            <div className="sidebar-progress">
              <span>{trackCompletedCount} de {trackModules.length} módulos concluídos</span>
              <strong>{trackPct}%</strong>
            </div>
            <div className="progress-track" role="progressbar" aria-label="Progresso da trilha" aria-valuenow={trackPct} aria-valuemin={0} aria-valuemax={100}>
              <div className="progress-fill" style={{ width: `${trackPct}%` }} />
            </div>
          </section>

          <div>
            <div className="nav-section-label">{meta.modulesLabel}</div>
            <nav className="nav-list module-index" aria-label="Módulos da trilha">
              {trackModules.map((m) => (
                <div key={m.id} style={{ display: 'contents' }}>
                {track === 'sd-11' &&
                  SD11_META.find((x) => x.moduleId === m.id && (x.number === '01' || x.number === '04' || x.number === '08')) && (
                    <div className="sd11-nav-level">
                      {SD11_META.find((x) => x.moduleId === m.id)?.level}
                    </div>
                  )}
                <button
                  key={m.id}
                  className={`nav-item ${active === m.id ? 'active' : ''}`}
                  aria-current={active === m.id ? "page" : undefined}
                  onClick={() => navigate(m.id)}
                >
                  <span className="nav-num">{m.number}</span>
                  <span className="nav-item-text">{m.shortTitle}</span>
                  {completed[m.id] && (
                    <CheckCircle2
                      size={15}
                      color="var(--accent-green)"
                      style={{ flexShrink: 0, marginTop: 2 }}
                    />
                  )}
                </button>
                </div>
              ))}
            </nav>
          </div>

          <div>
            <div className="nav-section-label">
              {track === 'claude-code' ? 'Prática & Código' : 'Prática & Referência'}
            </div>
            {track === 'claude-code' && (
              <nav className="nav-list">
                <button
                  className={`nav-item ${active === 'lab' ? 'active' : ''}`}
                  onClick={() => navigate('lab')}
                >
                  <FlaskConical size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span className="nav-item-text">Laboratório de Decisões</span>
                </button>
                <button
                  className={`nav-item ${active === 'templates' ? 'active' : ''}`}
                  onClick={() => navigate('templates')}
                >
                  <FileCode2 size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span className="nav-item-text">Templates Copiáveis</span>
                </button>
              </nav>
            )}
            {track === 'system-design' && (
              <nav className="nav-list">
                <button
                  className={`nav-item ${active === 'sd-lab' ? 'active' : ''}`}
                  onClick={() => navigate('sd-lab')}
                >
                  <FlaskConical size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span className="nav-item-text">Calculadoras & Decisões</span>
                </button>
                <button
                  className={`nav-item ${active === 'sd-problems' ? 'active' : ''}`}
                  onClick={() => navigate('sd-problems')}
                >
                  <Layers size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span className="nav-item-text">Catálogo de 76 Problemas</span>
                </button>
                <button
                  className={`nav-item ${active === 'sd-reference' ? 'active' : ''}`}
                  onClick={() => navigate('sd-reference')}
                >
                  <BookOpen size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span className="nav-item-text">Planos, Números & Glossário</span>
                </button>
              </nav>
            )}
            {track === 'sd-notes' && (
              <nav className="nav-list">
                <button
                  className={`nav-item ${active === 'sdn-explorer' ? 'active' : ''}`}
                  onClick={() => navigate('sdn-explorer')}
                >
                  <Layers size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span className="nav-item-text">Explorador dos 28 Capítulos</span>
                </button>
                <button
                  className={`nav-item ${active === 'sd-lab' ? 'active' : ''}`}
                  onClick={() => navigate('sd-lab')}
                >
                  <FlaskConical size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span className="nav-item-text">Calculadoras & Decisões</span>
                </button>
              </nav>
            )}
            {track === 'ossu-cs-br' && (
              <nav className="nav-list">
                <button
                  className={`nav-item ${active === 'ossu-grade' ? 'active' : ''}`}
                  onClick={() => navigate('ossu-grade')}
                >
                  <GraduationCap size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span className="nav-item-text">Grade & Pré-requisitos (35)</span>
                </button>
                <button
                  className={`nav-item ${active === 'ossu-specs' ? 'active' : ''}`}
                  onClick={() => navigate('ossu-specs')}
                >
                  <Compass size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span className="nav-item-text">Especializações & Extras</span>
                </button>
              </nav>
            )}
            {track === 'sd-11' && (
              <nav className="nav-list">
                <button
                  className={`nav-item ${active === 'sd11-overview' ? 'active' : ''}`}
                  onClick={() => navigate('sd11-overview')}
                >
                  <MapIcon size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span className="nav-item-text">Mapa da trilha</span>
                </button>
                <button
                  className={`nav-item ${active === 'sd11-lab' ? 'active' : ''}`}
                  onClick={() => navigate('sd11-lab')}
                >
                  <FlaskConical size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span className="nav-item-text">Laboratório (11 simuladores)</span>
                </button>
                <button
                  className={`nav-item ${active === 'sd11-refs' ? 'active' : ''}`}
                  onClick={() => navigate('sd11-refs')}
                >
                  <BookOpen size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span className="nav-item-text">Bibliografia comentada</span>
                </button>
              </nav>
            )}
            {track === 'como-falar' && (
              <nav className="nav-list">
                <button
                  className={`nav-item ${active === 'hts-pratica' ? 'active' : ''}`}
                  onClick={() => navigate('hts-pratica')}
                >
                  <ClipboardCheck size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span className="nav-item-text">Checklist do Palestrante</span>
                </button>
              </nav>
            )}
            {track === 'overthewire' && (
              <nav className="nav-list">
                <button
                  className={`nav-item ${active === 'otw-hub' ? 'active' : ''}`}
                  onClick={() => navigate('otw-hub')}
                >
                  <MapIcon size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span className="nav-item-text">Explorador de Wargames</span>
                </button>
                <button
                  className={`nav-item ${active === 'otw-lab' ? 'active' : ''}`}
                  onClick={() => navigate('otw-lab')}
                >
                  <FlaskConical size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span className="nav-item-text">Bancada SSH & Cifras</span>
                </button>
              </nav>
            )}
            {track === 'google-llm' && (
              <nav className="nav-list">
                <button
                  className={`nav-item ${active === 'llm-lab' ? 'active' : ''}`}
                  onClick={() => navigate('llm-lab')}
                >
                  <FlaskConical size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span className="nav-item-text">Laboratório de Prompts & Ajuste</span>
                </button>
              </nav>
            )}
            {track === 'ai-skills' && (
              <nav className="nav-list">
                <button
                  className={`nav-item ${active === 'ais-lab' ? 'active' : ''}`}
                  onClick={() => navigate('ais-lab')}
                >
                  <FlaskConical size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span className="nav-item-text">Diagnóstico, Cursos & Checklist</span>
                </button>
              </nav>
            )}
            {track === 'ai-advent' && (
              <nav className="nav-list">
                <button
                  className={`nav-item ${active === 'ai-advent-calendar' ? 'active' : ''}`}
                  onClick={() => navigate('ai-advent-calendar')}
                >
                  <Calendar size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span className="nav-item-text">Casa das 9 Janelas</span>
                </button>
                <button
                  className={`nav-item ${active === 'ai-advent-lab' ? 'active' : ''}`}
                  onClick={() => navigate('ai-advent-lab')}
                >
                  <FlaskConical size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span className="nav-item-text">Laboratório de IA</span>
                </button>
              </nav>
            )}
          </div>

          <div>
            <div className="nav-section-label">IA & Sala Multi-Agente</div>
            <nav className="nav-list">
              <button
                className={`nav-item ${active === 'openmaic' ? 'active' : ''}`}
                onClick={() => navigate('openmaic')}
              >
                <Bot size={15} style={{ marginTop: 2, flexShrink: 0, color: 'var(--accent-coral)' }} />
                <span className="nav-item-text">OpenMAIC Studio</span>
              </button>
            </nav>
          </div>
          <details key={track} className="sidebar-about">
            <summary>Sobre a trilha</summary>
            <p>{meta.subtitle}</p>
            <small>{meta.badge}</small>
            <p>Progresso geral: {totalCompletedCount}/{allModules.length} módulos</p>
          </details>
        </aside>

        <main className="main-area">
          {currentModule && (
            <ModuleView
              key={currentModule.id}
              trackIcon={TrackIcon}
              module={currentModule}
              isCompleted={Boolean(completed[currentModule.id])}
              onToggleComplete={() => toggleComplete(currentModule.id)}
              onPrev={
                currentIndex > 0
                  ? () => navigate(trackModules[currentIndex - 1].id)
                  : undefined
              }
              onNext={
                currentIndex < trackModules.length - 1
                  ? () => navigate(trackModules[currentIndex + 1].id)
                  : () => navigate(meta.nextAfterModules)
              }
              onOpenInStudio={(modId) => {
                setStudioModuleId(modId);
                navigate('openmaic');
              }}
              onOpenLab={
                track === 'sd-11'
                  ? () => {
                      const tab = SD11_META.find((x) => x.moduleId === currentModule.id)?.labTab;
                      if (tab) setSd11Tab(tab);
                      navigate('sd11-lab');
                    }
                  : track === 'overthewire'
                    ? () => navigate('otw-lab')
                    : track === 'google-llm'
                      ? () => navigate('llm-lab')
                      : track === 'ai-skills'
                        ? () => navigate('ais-lab')
                        : undefined
              }
            />
          )}
          {active === 'lab' && <DecisionLabView />}
          {active === 'templates' && <TemplatesView />}
          {active === 'sd-lab' && <SystemDesignLabView />}
          {active === 'sd-problems' && <ProblemsCatalogView />}
          {active === 'sd-reference' && <StudyReferenceView />}
          {active === 'sdn-explorer' && <SDNotesExplorerView />}
          {active === 'ossu-grade' && <OssuCurriculumExplorerView />}
          {active === 'ossu-specs' && <OssuSpecializationsView />}
          {active === 'ai-advent-calendar' && (
            <AIAdventCalendarView
              completed={completed}
              onOpenModule={(moduleId) => navigate(moduleId)}
              onOpenLab={() => navigate('ai-advent-lab')}
            />
          )}
          {active === 'ai-advent-lab' && (
            <AIAdventLabView onBackToCalendar={() => navigate('ai-advent-calendar')} />
          )}
          {active === 'openmaic' && <OpenMAICView initialModuleId={studioModuleId} />}
          {active === 'sd11-overview' && (
            <SD11OverviewView
              completed={completed}
              onOpenModule={(id) => navigate(id)}
              onOpenLab={() => navigate('sd11-lab')}
              onOpenRefs={() => navigate('sd11-refs')}
            />
          )}
          {active === 'sd11-lab' && <SD11LabView key={sd11Tab} initialTab={sd11Tab} />}
          {active === 'sd11-refs' && <SD11ReferencesView />}
          {active === 'hts-pratica' && <HowToSpeakPracticeView onOpenModule={(id) => navigate(id)} />}
          {active === 'otw-hub' && (
            <OverTheWireHubView
              onOpenModule={(id) => navigate(id)}
              onOpenLab={() => navigate('otw-lab')}
            />
          )}
          {active === 'otw-lab' && <OverTheWireLabView onBackToHub={() => navigate('otw-hub')} />}
          {active === 'llm-lab' && (
            <GoogleLLMLabView onBackToModules={() => navigate(GOOGLE_LLM_MODULES[0].id)} />
          )}
          {active === 'ais-lab' && (
            <AISkillsLabView onBackToModules={() => navigate(AI_SKILLS_MODULES[0].id)} />
          )}

          {track === 'system-design' && (
            <footer className="course-attribution">
              Conteúdo e diagramas da trilha System Design (Roadmap) adaptados de{' '}
              <a
                href="https://github.com/abhishekgoyal17/one-stop-system-design-resource"
                target="_blank"
                rel="noreferrer"
              >
                One-stop System Design Resource
              </a>{' '}
              por{' '}
              <a href="https://engineering-atlas.in/" target="_blank" rel="noreferrer">
                Engineering Atlas
              </a>{' '}
              sob licença{' '}
              <a
                href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
                target="_blank"
                rel="noreferrer"
              >
                CC BY-NC-SA 4.0
              </a>{' '}
              (uso educacional não comercial com atribuição).
            </footer>
          )}

          {track === 'sd-notes' && (
            <footer className="course-attribution">
              Trilha 28 Casos Práticos adaptada de{' '}
              <a
                href="https://github.com/liquidslr/system-design-notes"
                target="_blank"
                rel="noreferrer"
              >
                liquidslr/system-design-notes
              </a>{' '}
              (notas de estudo baseadas em <em>System Design Interview — Vol. 1 & 2</em> de Alex Xu).
            </footer>
          )}

          {track === 'ossu-cs-br' && (
            <footer className="course-attribution">
              Trilha Ciência da Computação integrada a partir de{' '}
              <a
                href="https://github.com/ossu/computer-science-br"
                target="_blank"
                rel="noreferrer"
              >
                ossu/computer-science-br
              </a>{' '}
              e{' '}
              <a
                href="https://github.com/Universidade-Livre/ciencia-da-computacao"
                target="_blank"
                rel="noreferrer"
              >
                Universidade Brasileira Livre (UBL)
              </a>{' '}
              sob licença MIT.
            </footer>
          )}

          {track === 'sd-11' && (
            <footer className="course-attribution">
              Trilha 11 Conceitos baseada em{' '}
              <a
                href="https://martin.kleppmann.com/2026/03/24/designing-data-intensive-applications-2e.html"
                target="_blank"
                rel="noreferrer"
              >
                Designing Data-Intensive Applications, 2ª ed.
              </a>{' '}
              (Martin Kleppmann e Chris Riccomini, O'Reilly, 2026). Páginas citadas da edição em português,{' '}
              <em>Projetando Aplicações com Uso Intensivo de Dados</em> (Novatec). Texto, diagramas e simuladores
              são material original de estudo.
            </footer>
          )}

          {track === 'como-falar' && (
            <footer className="course-attribution">
              Trilha Como Falar baseada na aula{' '}
              <a href="https://ocw.mit.edu/courses/res-tll-005-how-to-speak-january-iap-2018/" target="_blank" rel="noreferrer">
                How To Speak
              </a>
              , de Patrick Winston, publicada pelo MIT OpenCourseWare sob licença{' '}
              <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noreferrer">
                CC BY-NC-SA 4.0
              </a>
              . Texto em PT-BR próprio, com citações traduzidas da transcrição.
            </footer>
          )}

          {track === 'ai-advent' && (
            <footer className="course-attribution">
              Trilha Fundamentos de IA em 9 Janelas adaptada para Português do Brasil a partir da
              ideia do{' '}
              <a
                href="https://ai-advent-calendar.replit.app/"
                target="_blank"
                rel="noreferrer"
              >
                AI Advent Calendar
              </a>
              , com laboratórios interativos de Tokenização, Contexto, Busca Semântica e Tool Calling.
            </footer>
          )}

          {track === 'overthewire' && (
            <footer className="course-attribution">
              Guia de estudo e interface em PT-BR baseados nos{' '}
              <a href="https://overthewire.org/wargames/" target="_blank" rel="noreferrer">
                OverTheWire Wargames
              </a>
              . Os servidores, desafios e conteúdos originais pertencem à comunidade OverTheWire e aos respectivos autores.
              Respeitando as{' '}
              <a href="https://overthewire.org/rules/" target="_blank" rel="noreferrer">
                regras da comunidade
              </a>
              , este curso não publica senhas de níveis nem spoilers diretos.
            </footer>
          )}

          {track === 'google-llm' && (
            <footer className="course-attribution">
              Trilha em PT-BR baseada no curso{' '}
              <a
                href="https://www.skills.google/paths/118/course_templates/539"
                target="_blank"
                rel="noreferrer"
              >
                Introduction to Large Language Models
              </a>{' '}
              do Google Skills (trilha <em>Beginner: Introduction to Generative AI</em>). Texto didático, diagramas,
              exemplos e simulador desenvolvidos originalmente em Português do Brasil para fins educacionais.
            </footer>
          )}

          {track === 'ai-skills' && (
            <footer className="course-attribution">
              Trilha em PT-BR baseada no guia{' '}
              <a
                href="https://services.google.com/fh/files/misc/the-ai-skills-playbook.pdf"
                target="_blank"
                rel="noreferrer"
              >
                The AI skills playbook
              </a>{' '}
              do Google Cloud (<em>Your guide to building an AI-ready workforce</em>), com links para os 10 cursos no{' '}
              <a href="https://www.skills.google/" target="_blank" rel="noreferrer">
                Google Skills
              </a>{' '}
              e{' '}
              <a href="https://grow.google/certificates/data-analytics/" target="_blank" rel="noreferrer">
                Grow with Google
              </a>
              . Texto didático, diagramas e laboratório desenvolvidos em Português do Brasil para fins educacionais.
            </footer>
          )}

          <SiteFooter />
        </main>
      </div>
    </>
  );
}

export default App;

function SiteFooter() {
  return (
    <footer className="site-footer">
      <a href="https://github.com/rangelbruno/curso" target="_blank" rel="noreferrer">
        <Download size={15} aria-hidden="true" /> Baixe o código no GitHub
      </a>
      <a href="https://prtecnologia.com.br/" target="_blank" rel="noreferrer">
        PR Tecnologia
      </a>
    </footer>
  );
}

function Terrain() {
  const point = (x: number, y: number) => {
    const peak = (cx: number, cy: number, spread: number) => Math.exp(-((x-cx)**2 + (y-cy)**2) / spread);
    const z = 2.9 * peak(0, 0, 1.8) + 1.4 * peak(2, -1, 0.7) + 1.1 * peak(-2, 1, 0.9);
    return `${285 + (x-y)*42},${220 + (x+y)*14 - z*51}`;
  };
  const axes = Array.from({length: 47}, (_, i) => (i-23)/7);
  return <svg viewBox="0 0 570 350" focusable="false">{axes.flatMap((a,i) =>
    [false,true].map(flip => <polyline key={i+String(flip)} points={axes.map(b => flip ? point(a,b) : point(b,a)).join(' ')} fill="none" stroke="currentColor" strokeWidth=".85"/>))}</svg>;
}

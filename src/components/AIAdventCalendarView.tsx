import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Compass,
  Cpu,
  FlaskConical,
  Layers,
  Plug,
  RotateCcw,
  Search,
  Sparkles,
  Star,
  Wrench,
  Zap,
} from 'lucide-react';
import { AI_ADVENT_WINDOWS, type AIAdventWindowMeta } from '../data/aiAdventData';

const OPENED_STORAGE_KEY = 'curso-ai-advent-opened';

function WindowIcon({ slug, size = 24 }: { slug: string; size?: number }) {
  switch (slug) {
    case 'rag':
      return <BookOpen size={size} strokeWidth={1.6} />;
    case 'inferencia':
      return <Zap size={size} strokeWidth={1.6} />;
    case 'embeddings':
      return <Compass size={size} strokeWidth={1.6} />;
    case 'janela-de-contexto':
      return <Layers size={size} strokeWidth={1.6} />;
    case 'tokens':
      return <Sparkles size={size} strokeWidth={1.6} />;
    case 'busca-semantica':
      return <Search size={size} strokeWidth={1.6} />;
    case 'mcp':
      return <Plug size={size} strokeWidth={1.6} />;
    case 'modelos':
      return <Cpu size={size} strokeWidth={1.6} />;
    default:
      return <Wrench size={size} strokeWidth={1.6} />;
  }
}

interface AIAdventCalendarViewProps {
  completed: Record<string, boolean>;
  onOpenModule: (moduleId: string) => void;
  onOpenLab: () => void;
}

export function AIAdventCalendarView({
  completed,
  onOpenModule,
  onOpenLab,
}: AIAdventCalendarViewProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const animRef = useRef<Animation | null>(null);

  const [opened, setOpened] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(OPENED_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [enteringSlug, setEnteringSlug] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      animRef.current?.cancel();
    };
  }, []);

  const persistOpened = (next: string[]) => {
    setOpened(next);
    try {
      localStorage.setItem(OPENED_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const handleOpenWindow = (win: AIAdventWindowMeta, event: React.MouseEvent<HTMLButtonElement>) => {
    if (enteringSlug) return;
    const stage = stageRef.current;
    const stageRect = stage?.getBoundingClientRect();
    const btnRect = event.currentTarget.getBoundingClientRect();

    if (stage && stageRect) {
      const centerX = btnRect.left + btnRect.width / 2;
      const centerY = btnRect.top + btnRect.height / 2;
      const originX = centerX - stageRect.left;
      const originY = centerY - stageRect.top;
      const deltaX = stageRect.left + stageRect.width / 2 - centerX;
      const deltaY = stageRect.top + stageRect.height / 2 - centerY;
      const scale = Math.min(4.8, Math.max(stageRect.width / btnRect.width, 2.8));

      stage.getAnimations().forEach((a) => a.cancel());
      stage.style.transformOrigin = `${originX}px ${originY}px`;
      animRef.current = stage.animate(
        [
          { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 },
          { transform: `translate3d(${deltaX * 0.45}px, ${deltaY * 0.45}px, 0) scale(${scale})`, opacity: 0.15 },
        ],
        {
          duration: 680,
          easing: 'cubic-bezier(.38, .12, .18, 1)',
          fill: 'forwards',
        },
      );
    }

    const nextOpened = opened.includes(win.slug) ? opened : [...opened, win.slug];
    persistOpened(nextOpened);
    setEnteringSlug(win.slug);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    timerRef.current = window.setTimeout(
      () => {
        setEnteringSlug(null);
        animRef.current?.cancel();
        onOpenModule(win.moduleId);
      },
      reducedMotion ? 30 : 620,
    );
  };

  const handleReset = () => {
    persistOpened([]);
  };

  const isWindowOpened = (win: AIAdventWindowMeta) =>
    opened.includes(win.slug) || Boolean(completed[win.moduleId]);

  const openedCount = AI_ADVENT_WINDOWS.filter(isWindowOpened).length;

  return (
    <div>
      <header className="lesson-cover" style={{ marginBottom: 24 }}>
        <div className="cover-art" aria-hidden="true">
          <div className="bot-screen">
            <i />
            <i />
          </div>
          <span>✦</span>
        </div>
        <div className="top-meta">
          <span className="pill coral">Calendário da IA • 9 Janelas</span>
          <span className="pill">
            <Calendar size={13} /> {openedCount}/9 janelas abertas
          </span>
        </div>
        <h1 className="module-title">Fundamentos de IA em 9 Janelas</h1>
        <p className="module-lead">
          Uma casa interativa inspirada no AI Advent Calendar, adaptada para o Português do Brasil:
          abra cada janela para descobrir um conceito essencial de IA com analogias simples,
          diagramas visuais e exemplos reais.
        </p>
      </header>

      <section className="advent-stage-card">
        <div className="advent-toolbar">
          <div className="advent-dots" aria-label={`${openedCount} de 9 janelas abertas`}>
            {AI_ADVENT_WINDOWS.map((win) => (
              <span
                key={win.slug}
                title={`${win.number} — ${win.title}`}
                className={isWindowOpened(win) ? 'is-opened' : ''}
              />
            ))}
            <span className="advent-dots-label">{openedCount}/9 abertas</span>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn" onClick={onOpenLab}>
              <FlaskConical size={15} />
              <span>Laboratório Interativo</span>
            </button>
            <button
              type="button"
              className="btn"
              onClick={handleReset}
              title="Fechar todas as janelas novamente"
            >
              <RotateCcw size={15} />
              <span>Reiniciar Janelas</span>
            </button>
          </div>
        </div>

        <div
          ref={stageRef}
          className={`advent-house-stage ${enteringSlug ? 'calendar-opening' : ''}`}
        >
          <div className="advent-atmosphere" aria-hidden="true">
            {Array.from({ length: 24 }).map((_, idx) => (
              <span
                key={idx}
                className="advent-snowflake"
                style={{
                  left: `${(idx * 37) % 100}%`,
                  animationDelay: `${-((idx * 0.53) % 7)}s`,
                  animationDuration: `${6 + (idx % 5) * 0.85}s`,
                  transform: `scale(${0.6 + (idx % 4) * 0.16})`,
                }}
              />
            ))}
          </div>

          <div className="house-scene" aria-label="Casa interativa com 9 janelas de conceitos de IA">
            <div className="house-chimney chimney-left">
              <div className="chimney-smoke" />
            </div>
            <div className="house-chimney chimney-right">
              <div className="chimney-smoke" style={{ animationDelay: '1.8s' }} />
            </div>

            <div className="house-roof" aria-hidden="true">
              <div className="roof-cap" />
              <div className="roof-line" />
            </div>

            <div className="house-shell">
              <div className="house-top-detail" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>

              <div className="house-window-grid">
                {AI_ADVENT_WINDOWS.map((win) => {
                  const openState = isWindowOpened(win);
                  const entering = enteringSlug === win.slug;
                  return (
                    <button
                      key={win.slug}
                      type="button"
                      onClick={(e) => handleOpenWindow(win, e)}
                      className={`advent-window shape-${win.shape} ${openState ? 'is-opened' : ''} ${
                        entering ? 'is-entering' : ''
                      }`}
                      aria-label={`Abrir janela ${win.number}: ${win.title}`}
                    >
                      <span className="advent-window-number">{win.number}</span>
                      {win.decor === 'awning' && <span className="advent-awning" />}
                      {win.decor === 'wreath' && <span className="advent-wreath" />}
                      {win.decor === 'garland' && <span className="advent-garland" />}

                      <div className="advent-window-pane">
                        <div
                          className="advent-window-glow"
                          style={{
                            background: `radial-gradient(circle at center, ${win.color} 0%, transparent 78%)`,
                          }}
                        />
                        <div className="advent-window-art" style={{ color: win.color }}>
                          <WindowIcon slug={win.slug} size={25} />
                        </div>
                        <div className="advent-mullions" />
                        <div className={`advent-shutter-cover cover-${win.cover}`} />
                        {openState && (
                          <span className="advent-window-check" title="Janela explorada">
                            <CheckCircle2 size={13} />
                          </span>
                        )}
                      </div>

                      <span className="advent-window-caption">{win.title}</span>
                    </button>
                  );
                })}
              </div>

              <div className="grand-door-wrap">
                <div className={`grand-door ${openedCount === 9 ? 'is-unlocked' : ''}`}>
                  <div className="door-arch">
                    <div className="door-glow-core">
                      <Star size={26} />
                    </div>
                    <div className="door-leaf left" />
                    <div className="door-leaf right" />
                  </div>
                  <div className="door-step" />
                </div>
                <div className="grand-door-note">
                  {openedCount === 9
                    ? 'Todas as 9 janelas abertas! A porta do Laboratório está destrancada.'
                    : `Abra todas as 9 janelas para destrancar a porta (${openedCount}/9)`}
                </div>
              </div>
            </div>

            <div className="snow-ground" aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="card" style={{ marginTop: 22 }}>
        <h2 className="card-title">Mapa Rápido das 9 Janelas</h2>
        <p style={{ color: 'var(--text-muted)', marginTop: 0, fontSize: 14.5 }}>
          Prefere navegar direto por tema? Escolha qualquer conceito abaixo para abrir a lição
          completa, o diagrama visual e o quiz de fixação:
        </p>
        <div className="grid-3">
          {AI_ADVENT_WINDOWS.map((win) => {
            const done = Boolean(completed[win.moduleId]);
            const seen = isWindowOpened(win);
            return (
              <button
                key={win.slug}
                type="button"
                className="sub-card interactive"
                onClick={() => onOpenModule(win.moduleId)}
                style={{
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  color: 'var(--text)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11.5,
                      color: win.color,
                      fontWeight: 600,
                    }}
                  >
                    JANELA {win.number} • {win.eyebrow.toUpperCase()}
                  </span>
                  {done ? (
                    <CheckCircle2 size={15} color="var(--accent-green)" />
                  ) : seen ? (
                    <Sparkles size={14} color={win.color} />
                  ) : null}
                </div>
                <strong style={{ fontSize: 17 }}>{win.title}</strong>
                <span style={{ fontSize: 13.5, color: 'var(--text-muted)', lineHeight: 1.45 }}>
                  {win.short}
                </span>
                <span
                  style={{
                    marginTop: 'auto',
                    paddingTop: 6,
                    fontSize: 12,
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text-dim)',
                  }}
                >
                  “{win.takeaway}”
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

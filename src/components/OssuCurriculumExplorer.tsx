import { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Compass,
  ExternalLink,
  GitBranch,
  GraduationCap,
  Layers,
  Lock,
  PlayCircle,
  Search,
  Unlock,
} from 'lucide-react';
import {
  OSSU_ELECTIVES,
  OSSU_EXTRA_BOOKS,
  OSSU_EXTRA_COURSES,
  OSSU_PREP_COURSES,
  OSSU_SPECIALIZATIONS,
  OSSU_SUBJECTS,
  type OssuSubject,
} from '../data/ossuCsCatalog';

const STORAGE_KEY = 'curso-ossu-subjects-done';

export function OssuCurriculumExplorerView() {
  const [selectedId, setSelectedId] = useState<string>(OSSU_SUBJECTS[0].id);
  const [stageFilter, setStageFilter] = useState<string>('Todas');
  const [areaFilter, setAreaFilter] = useState<string>('Todas');
  const [onlyUnlocked, setOnlyUnlocked] = useState<boolean>(false);
  const [query, setQuery] = useState<string>('');
  const [showGraph, setShowGraph] = useState<boolean>(false);
  const [doneSubjects, setDoneSubjects] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const subjectById = useMemo(() => {
    const map: Record<string, OssuSubject> = {};
    for (const s of OSSU_SUBJECTS) map[s.id] = s;
    return map;
  }, []);

  const unlocksById = useMemo(() => {
    const map: Record<string, OssuSubject[]> = {};
    for (const s of OSSU_SUBJECTS) map[s.id] = [];
    for (const s of OSSU_SUBJECTS) {
      for (const preId of s.prerequisites) {
        if (map[preId]) map[preId].push(s);
      }
    }
    return map;
  }, []);

  const isUnlocked = (s: OssuSubject) =>
    s.prerequisites.every((preId) => Boolean(doneSubjects[preId]));

  const toggleDone = (id: string) => {
    const next = { ...doneSubjects, [id]: !doneSubjects[id] };
    setDoneSubjects(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const areas = useMemo(
    () => ['Todas', ...Array.from(new Set(OSSU_SUBJECTS.map((s) => s.area)))],
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OSSU_SUBJECTS.filter((s) => {
      if (stageFilter !== 'Todas' && String(s.stage) !== stageFilter) return false;
      if (areaFilter !== 'Todas' && s.area !== areaFilter) return false;
      if (onlyUnlocked && (!isUnlocked(s) || doneSubjects[s.id])) return false;
      if (q) {
        const bookText = s.books.map((b) => `${b.title} ${b.authors}`).join(' ');
        const haystack = `${s.number} ${s.title} ${s.summary} ${s.area} ${s.topics.join(' ')} ${bookText}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [stageFilter, areaFilter, onlyUnlocked, query, doneSubjects]);

  const doneCount = OSSU_SUBJECTS.filter((s) => doneSubjects[s.id]).length;
  const donePct = Math.round((doneCount / OSSU_SUBJECTS.length) * 100);
  const current = subjectById[selectedId] ?? OSSU_SUBJECTS[0];
  const currentUnlocked = isUnlocked(current);
  const currentUnlocks = unlocksById[current.id] ?? [];

  return (
    <div>
      <div className="top-meta">
        <span className="pill coral">
          <GraduationCap size={13} /> Grade Curricular OSSU / UBL
        </span>
        <span className="pill green">
          <CheckCircle2 size={13} /> {doneCount}/{OSSU_SUBJECTS.length} disciplinas ({donePct}%)
        </span>
      </div>

      <h1 className="module-title">Explorador da Grade & Pré-requisitos</h1>
      <p className="module-lead">
        Navegue pelas 35 disciplinas obrigatórias das 7 etapas de Ciência da Computação, marque o que já concluiu para
        desbloquear as próximas matérias no grafo e acesse playlists em vídeo e bibliografias recomendadas.
      </p>

      <div className="card">
        <div className="progress-header">
          <span>Progresso no núcleo obrigatório (35 disciplinas)</span>
          <strong>
            {doneCount}/35 ({donePct}%)
          </strong>
        </div>
        <div className="progress-track" style={{ marginBottom: 14 }}>
          <div className="progress-fill" style={{ width: `${donePct}%` }} />
        </div>

        <div className="grid-3" style={{ alignItems: 'end', marginBottom: 12 }}>
          <label className="input-card">
            <span className="input-label">
              <Search size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Buscar disciplina, tópico ou livro
            </span>
            <input
              type="text"
              placeholder="Ex.: Grafos, Sipser, Haskell, TCP..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="num-input"
            />
          </label>
          <label className="input-card">
            <span className="input-label">Etapa</span>
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="num-input"
            >
              <option value="Todas">Todas as etapas (1ª–7ª)</option>
              {[1, 2, 3, 4, 5, 6, 7].map((st) => (
                <option key={st} value={String(st)}>
                  {st}ª Etapa
                </option>
              ))}
            </select>
          </label>
          <label className="input-card">
            <span className="input-label">Área</span>
            <select
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value)}
              className="num-input"
            >
              {areas.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              className={`btn ${onlyUnlocked ? 'primary' : ''}`}
              onClick={() => setOnlyUnlocked((v) => !v)}
            >
              <Unlock size={14} /> {onlyUnlocked ? 'Mostrando desbloqueadas' : 'Filtrar desbloqueadas agora'}
            </button>
            <button className="btn" onClick={() => setShowGraph((v) => !v)}>
              <GitBranch size={14} /> {showGraph ? 'Ocultar grafo oficial' : 'Ver grafo de dependências'}
            </button>
          </div>
          <span style={{ fontSize: 13, color: 'var(--text-dim)' }}>
            Exibindo {filtered.length} de {OSSU_SUBJECTS.length} disciplinas
          </span>
        </div>

        {showGraph && (
          <div style={{ marginTop: 14 }}>
            <div className="diagram-frame">
              <img
                src="/diagrams/ossu/grafo-dependencias.png"
                alt="Grafo de dependências oficial da Universidade Brasileira Livre"
                className="diagram-img"
              />
            </div>
            <p className="diagram-caption">
              Grafo oficial de dependências entre disciplinas (Universidade-Livre / OSSU CS BR).
            </p>
          </div>
        )}
      </div>

      <div className="card">
        <h2 className="card-title" style={{ marginBottom: 12 }}>
          Selecione uma Disciplina
        </h2>
        <div className="sdn-chip-grid">
          {filtered.map((s) => {
            const active = s.id === current.id;
            const done = Boolean(doneSubjects[s.id]);
            const unlocked = isUnlocked(s);
            return (
              <button
                key={s.id}
                className={`sdn-chip ${active ? 'active' : ''} ${done ? 'studied' : ''}`}
                onClick={() => setSelectedId(s.id)}
                title={`${s.stage}ª Etapa • ${s.title}${done ? ' (Concluída)' : unlocked ? ' (Disponível)' : ' (Pré-requisitos pendentes)'}`}
              >
                <span className="sdn-chip-num">E{s.stage}·{s.number}</span>
                <span className="sdn-chip-title">{s.title}</span>
                {done ? (
                  <CheckCircle2 size={13} color="var(--accent-green)" style={{ flexShrink: 0 }} />
                ) : !unlocked ? (
                  <Lock size={12} style={{ opacity: 0.65, flexShrink: 0 }} />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <div className="top-meta" style={{ marginBottom: 8 }}>
              <span className="pill coral">{current.stage}ª Etapa • #{current.number}</span>
              <span className="pill">{current.area}</span>
              {doneSubjects[current.id] ? (
                <span className="pill green">
                  <CheckCircle2 size={13} /> Concluída
                </span>
              ) : currentUnlocked ? (
                <span className="pill green">
                  <Unlock size={13} /> Liberada para cursar
                </span>
              ) : (
                <span className="pill">
                  <Lock size={13} /> Requer pré-requisitos
                </span>
              )}
            </div>
            <h2 className="card-title" style={{ fontSize: 22, marginBottom: 6 }}>
              {current.title}
            </h2>
            <p style={{ margin: 0, color: 'var(--reading-text, #dedbd3)' }}>{current.summary}</p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              className={`btn ${doneSubjects[current.id] ? 'success' : 'primary'}`}
              onClick={() => toggleDone(current.id)}
            >
              <CheckCircle2 size={15} />
              {doneSubjects[current.id] ? 'Concluída' : 'Marcar concluída'}
            </button>
            <a className="btn" href={current.videoUrl} target="_blank" rel="noreferrer">
              <PlayCircle size={15} /> Aulas em Vídeo <ExternalLink size={13} />
            </a>
            {current.altVideoUrl && (
              <a className="btn" href={current.altVideoUrl} target="_blank" rel="noreferrer">
                {current.altVideoLabel ?? 'Alternativa'} <ExternalLink size={13} />
              </a>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 14 }}>
          {current.topics.map((t) => (
            <span key={t} className="pill">
              {t}
            </span>
          ))}
        </div>

        <div className="grid-2" style={{ marginTop: 16 }}>
          <div className="sub-card">
            <div className="input-label" style={{ marginBottom: 8 }}>
              Pré-requisitos ({current.prerequisites.length})
            </div>
            {current.prerequisites.length === 0 ? (
              <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
                Sem pré-requisitos — pode ser iniciada imediatamente.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {current.prerequisites.map((preId) => {
                  const pre = subjectById[preId];
                  if (!pre) return null;
                  const preDone = Boolean(doneSubjects[pre.id]);
                  return (
                    <button
                      key={pre.id}
                      className="btn"
                      style={{ justifyContent: 'space-between', width: '100%' }}
                      onClick={() => setSelectedId(pre.id)}
                    >
                      <span>
                        {pre.stage}ª Etapa — {pre.title}
                      </span>
                      {preDone ? (
                        <CheckCircle2 size={14} color="var(--accent-green)" />
                      ) : (
                        <span style={{ fontSize: 11.5, color: 'var(--text-dim)' }}>Pendente</span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="sub-card">
            <div className="input-label" style={{ marginBottom: 8 }}>
              Desbloqueia ({currentUnlocks.length})
            </div>
            {currentUnlocks.length === 0 ? (
              <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
                Disciplina terminal no núcleo obrigatório — prepara diretamente para especializações e eletivas.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {currentUnlocks.map((nextSub) => (
                  <button
                    key={nextSub.id}
                    className="btn"
                    style={{ justifyContent: 'space-between', width: '100%' }}
                    onClick={() => setSelectedId(nextSub.id)}
                  >
                    <span>
                      {nextSub.stage}ª Etapa — {nextSub.title}
                    </span>
                    <span style={{ fontSize: 11.5, color: 'var(--text-dim)' }}>Abrir →</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div style={{ marginTop: 18 }}>
          <div className="input-label" style={{ marginBottom: 8 }}>
            <BookOpen size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            Leituras Recomendadas ({current.books.length})
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Título</th>
                  <th>Autores</th>
                  <th>Edição / Ano</th>
                  <th>ISBN / Acesso</th>
                </tr>
              </thead>
              <tbody>
                {current.books.map((b, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 600, color: 'var(--text)' }}>{b.title}</td>
                    <td style={{ color: 'var(--reading-text, #dedbd3)' }}>{b.authors}</td>
                    <td style={{ color: 'var(--text-muted)' }}>
                      {[b.edition, b.year].filter(Boolean).join(' • ') || '—'}
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5 }}>
                      {b.onlineUrl ? (
                        <a href={b.onlineUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--accent-blue)' }}>
                          Ler online <ExternalLink size={12} style={{ verticalAlign: 'middle' }} />
                        </a>
                      ) : (
                        b.isbn ?? '—'
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OssuSpecializationsView() {
  const [selectedSpecId, setSelectedSpecId] = useState<string>(OSSU_SPECIALIZATIONS[0].id);
  const spec = OSSU_SPECIALIZATIONS.find((s) => s.id === selectedSpecId) ?? OSSU_SPECIALIZATIONS[0];

  return (
    <div>
      <div className="top-meta">
        <span className="pill coral">
          <Compass size={13} /> Especializações, Eletivas & Extras
        </span>
        <span className="pill green">8 Trilhas de Carreira</span>
      </div>

      <h1 className="module-title">Especializações, Preparatório & Biblioteca Extra</h1>
      <p className="module-lead">
        Todo o ecossistema complementar do repositório <em>ossu/computer-science-br</em> / <em>Universidade-Livre</em>:
        técnicas de estudo, Git, 8 especializações, 4 eletivas, cursos extras e livros recomendados.
      </p>

      <div className="card">
        <h2 className="card-title">Antes de Começar: Método de Estudo & Git/GitHub</h2>
        <div className="grid-2">
          {OSSU_PREP_COURSES.map((c) => (
            <div key={c.title} className="sub-card">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--accent-coral)', marginBottom: 4 }}>
                {c.category}
              </div>
              <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{c.title}</div>
              <div style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 8 }}>
                {c.contents} {c.note ? `(${c.note})` : ''}
              </div>
              <a className="btn" href={c.url} target="_blank" rel="noreferrer">
                Acessar curso <ExternalLink size={13} />
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">Especializações Pós-Núcleo (8 Áreas)</h2>
        <p style={{ color: 'var(--text-muted)', marginTop: 0 }}>
          Escolha uma área para explorar a grade completa de cursos gratuitos curados pela Universidade Brasileira Livre.
        </p>

        <div className="sdn-chip-grid" style={{ marginBottom: 16 }}>
          {OSSU_SPECIALIZATIONS.map((s) => (
            <button
              key={s.id}
              className={`sdn-chip ${s.id === spec.id ? 'active' : ''}`}
              onClick={() => setSelectedSpecId(s.id)}
            >
              <span className="sdn-chip-num">{s.status === 'Ativa' ? `${s.courses.length}c` : 'WIP'}</span>
              <span className="sdn-chip-title">{s.title}</span>
            </button>
          ))}
        </div>

        <div className="sub-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, flexWrap: 'wrap' }}>
            <div>
              <div className="top-meta" style={{ marginBottom: 6 }}>
                <span className={`pill ${spec.status === 'Ativa' ? 'green' : ''}`}>{spec.status}</span>
                {spec.courses.length > 0 && <span className="pill coral">{spec.courses.length} cursos</span>}
              </div>
              <h3 style={{ margin: '0 0 6px', fontSize: 19 }}>{spec.title}</h3>
              <p style={{ margin: 0, color: 'var(--reading-text, #dedbd3)', fontSize: 14.5 }}>{spec.description}</p>
            </div>
            <a className="btn" href={spec.sourceUrl} target="_blank" rel="noreferrer">
              Ver no GitHub <ExternalLink size={13} />
            </a>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 10, marginBottom: 14 }}>
            {spec.tags.map((tag) => (
              <span key={tag} className="pill">
                {tag}
              </span>
            ))}
          </div>

          {spec.courses.length === 0 ? (
            <div className="callout warn" style={{ marginBottom: 0 }}>
              <strong>Especialização em construção:</strong> a curadoria de cursos detalhados para esta trilha ainda está
              sendo elaborada pela comunidade UBL no GitHub.
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Curso</th>
                    <th>Duração</th>
                    <th>Dedicação</th>
                    <th>Conteúdos</th>
                  </tr>
                </thead>
                <tbody>
                  {spec.courses.map((course) => (
                    <tr key={course.title}>
                      <td>
                        <a
                          href={course.url}
                          target="_blank"
                          rel="noreferrer"
                          style={{ color: 'var(--accent-blue)', fontWeight: 600, textDecoration: 'none' }}
                        >
                          {course.title} <ExternalLink size={12} style={{ verticalAlign: 'middle' }} />
                        </a>
                        {course.note && (
                          <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>{course.note}</div>
                        )}
                      </td>
                      <td>{course.duration}</td>
                      <td>{course.dedication}</td>
                      <td>{course.contents}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">
          <Layers size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          Eletivas Documentadas
        </h2>
        <div className="grid-2">
          {OSSU_ELECTIVES.map((el) => (
            <div key={el.title} className="sub-card">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--accent-coral)', marginBottom: 4 }}>
                {el.stageHint}
              </div>
              <div style={{ fontWeight: 600, fontSize: 15.5, marginBottom: 6 }}>{el.title}</div>
              <p style={{ fontSize: 13.5, color: 'var(--reading-text, #dedbd3)', margin: '0 0 8px' }}>{el.summary}</p>
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 10 }}>
                <strong>Livros:</strong> {el.books.join(' · ')}
              </div>
              <a className="btn" href={el.url} target="_blank" rel="noreferrer">
                Playlist da Eletiva <ExternalLink size={13} />
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h2 className="card-title">Cursos Extras (extras/courses.md)</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Área</th>
                  <th>Curso</th>
                  <th>Duração</th>
                </tr>
              </thead>
              <tbody>
                {OSSU_EXTRA_COURSES.map((ec) => (
                  <tr key={ec.title}>
                    <td style={{ color: 'var(--text-muted)' }}>{ec.category}</td>
                    <td>
                      <a
                        href={ec.url}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: 'var(--accent-blue)', fontWeight: 600, textDecoration: 'none' }}
                      >
                        {ec.title} <ExternalLink size={12} style={{ verticalAlign: 'middle' }} />
                      </a>
                    </td>
                    <td>{ec.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h2 className="card-title">Livros Extras (extras/books.md)</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {OSSU_EXTRA_BOOKS.map((book) => (
              <a
                key={book.title}
                href={book.url}
                target="_blank"
                rel="noreferrer"
                className="sub-card"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                  textDecoration: 'none',
                  color: 'var(--text)',
                }}
              >
                <span style={{ fontSize: 13.5 }}>{book.title}</span>
                <ExternalLink size={13} style={{ flexShrink: 0, color: 'var(--accent-blue)' }} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

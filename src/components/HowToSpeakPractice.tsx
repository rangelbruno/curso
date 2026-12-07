import { useEffect, useState } from 'react';
import { ClipboardCheck, RotateCcw, Star } from 'lucide-react';
import { HTS_CHECKLIST, HTS_MODULES, HTS_STAR_POINTS } from '../data/howToSpeakData';

const CHECK_KEY = 'curso-hts-checklist';
const STAR_KEY = 'curso-hts-estrela';

function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? (JSON.parse(saved) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // A preferência continua válida para a sessão.
    }
  }, [key, value]);
  return [value, setValue] as const;
}

export function HowToSpeakPracticeView({ onOpenModule }: { onOpenModule: (id: string) => void }) {
  const [checked, setChecked] = useStored<Record<string, boolean>>(CHECK_KEY, {});
  const [star, setStar] = useStored<Record<string, string>>(STAR_KEY, {});

  const allItems = HTS_CHECKLIST.flatMap((g) => g.items);
  const done = allItems.filter((i) => checked[i.id]).length;
  const pct = Math.round((done / allItems.length) * 100);
  const starDone = HTS_STAR_POINTS.filter((p) => (star[p.key] ?? '').trim()).length;
  const moduleNumber = (id: string) => HTS_MODULES.find((m) => m.id === id)?.number ?? '';

  return (
    <div>
      <div className="top-meta">
        <span className="pill coral"><ClipboardCheck size={13} /> Prática</span>
        <span className="pill">Salvo neste navegador</span>
      </div>
      <h1 className="module-title">Checklist do Palestrante</h1>
      <p className="module-lead">
        Use antes da sua próxima apresentação. Cada item vem de um módulo da trilha: clique no número para rever.
      </p>

      <section className="card">
        <div className="progress-header">
          <span>Itens prontos</span>
          <strong>{done}/{allItems.length} ({pct}%)</strong>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <button className="btn" style={{ marginTop: 12 }} onClick={() => setChecked({})}>
          <RotateCcw size={14} /> Limpar checklist
        </button>
      </section>

      {HTS_CHECKLIST.map((group) => (
        <section className="card" key={group.title}>
          <h2 className="card-title">{group.title}</h2>
          <ul className="hts-checklist">
            {group.items.map((item) => (
              <li key={item.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={Boolean(checked[item.id])}
                    onChange={() => setChecked({ ...checked, [item.id]: !checked[item.id] })}
                  />
                  <span>{item.text}</span>
                </label>
                <button
                  className="hts-mod-link"
                  onClick={() => onOpenModule(item.moduleId)}
                  title="Rever o módulo"
                  aria-label={`Rever o módulo ${moduleNumber(item.moduleId)}`}
                >
                  {moduleNumber(item.moduleId)}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="card">
        <h2 className="card-title"><Star size={17} /> A estrela da sua ideia</h2>
        <p className="hts-intro">
          Preencha as cinco pontas para o seu trabalho (módulo 06). Ponta vazia é ponto fraco: a plateia pode não
          lembrar da ideia. Preenchidas: {starDone}/5.
        </p>
        <div className="hts-star-grid">
          {HTS_STAR_POINTS.map((p) => (
            <label key={p.key} className={`hts-star-point ${(star[p.key] ?? '').trim() ? 'filled' : ''}`}>
              <span className="hts-star-label">{p.label}</span>
              <span className="hts-star-hint">{p.hint}</span>
              <textarea
                rows={3}
                value={star[p.key] ?? ''}
                placeholder={`Ex. de Winston: ${p.example}`}
                onChange={(e) => setStar({ ...star, [p.key]: e.target.value })}
              />
            </label>
          ))}
        </div>
      </section>
    </div>
  );
}

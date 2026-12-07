import { useState } from 'react';
import { BookOpen, CheckCircle2, ExternalLink, Map as MapIcon } from 'lucide-react';
import { SD11_META, SD11_MODULES, SD11_REFERENCES, type SD11Level } from '../data/sd11Data';

const LEVELS: { level: SD11Level; goal: string; color: string }[] = [
  { level: 'Básico', goal: 'Ler qualquer arquitetura e dizer o que pode dar errado.', color: 'var(--accent-green)' },
  { level: 'Intermediário', goal: 'Colocar no ar, escalar e escolher o modelo de dados com segurança.', color: 'var(--accent-amber)' },
  { level: 'Avançado', goal: 'Entender o motor do banco por dentro e ligar serviços entre si.', color: 'var(--accent-coral)' },
];

export function SD11OverviewView(props: {
  completed: Record<string, boolean>;
  onOpenModule: (id: string) => void;
  onOpenLab: () => void;
  onOpenRefs: () => void;
}) {
  return (
    <div>
      <div className="top-meta">
        <span className="pill coral"><MapIcon size={13} /> Mapa da trilha</span>
        <span className="pill">11 conceitos • 3 níveis</span>
      </div>
      <h1 className="module-title">11 Conceitos de System Design</h1>
      <p className="module-lead">
        Do diagrama que todo sistema repete até o motor de armazenamento por dentro. A trilha segue o livro{' '}
        <em>Designing Data-Intensive Applications</em>, 2ª ed., de Martin Kleppmann e Chris Riccomini (em português:{' '}
        <em>Projetando Aplicações com Uso Intensivo de Dados</em>, Novatec).
      </p>

      <section className="card">
        <h2 className="card-title">Como estudar cada conceito</h2>
        <ol className="sd11-howto">
          <li>Leia o módulo: exemplo concreto, teoria e armadilhas.</li>
          <li>Abra o laboratório do conceito e mexa nos números.</li>
          <li>Responda o quiz no fim do módulo.</li>
          <li>Leia o capítulo indicado do livro-base. As páginas são da edição em português.</li>
        </ol>
        <div className="sd11-chip-row">
          <button className="btn primary" onClick={() => props.onOpenModule(SD11_MODULES[0].id)}>Começar pelo 01</button>
          <button className="btn" onClick={props.onOpenLab}>Abrir laboratório</button>
          <button className="btn" onClick={props.onOpenRefs}><BookOpen size={15} /> Bibliografia</button>
        </div>
      </section>

      {LEVELS.map((lv) => (
        <section className="card" key={lv.level}>
          <h2 className="card-title" style={{ color: lv.color }}>{lv.level}</h2>
          <p className="sd11-intro">{lv.goal}</p>
          <div className="sd11-concept-grid">
            {SD11_META.filter((m) => m.level === lv.level).map((m) => {
              const mod = SD11_MODULES.find((x) => x.id === m.moduleId)!;
              return (
                <button
                  key={m.moduleId}
                  className="sub-card interactive sd11-concept-card"
                  style={{ borderLeftColor: lv.color }}
                  onClick={() => props.onOpenModule(m.moduleId)}
                >
                  <span className="sd11-concept-num">{m.number}</span>
                  <span className="sd11-concept-title">{mod.shortTitle}</span>
                  <span className="sd11-concept-orig">{m.original}</span>
                  <span className="sd11-concept-take">{m.takeaway}</span>
                  {props.completed[m.moduleId] && (
                    <CheckCircle2 size={16} color="var(--accent-green)" className="sd11-concept-check" />
                  )}
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

type Filter = 'todos' | 'gratis' | string;

export function SD11ReferencesView() {
  const [filter, setFilter] = useState<Filter>('todos');
  const list = SD11_REFERENCES.filter((r) =>
    filter === 'todos' ? true : filter === 'gratis' ? r.free : r.concepts.includes(filter),
  );

  return (
    <div>
      <div className="top-meta">
        <span className="pill coral"><BookOpen size={13} /> Bibliografia</span>
        <span className="pill">{SD11_REFERENCES.length} referências • {SD11_REFERENCES.filter((r) => r.free).length} grátis</span>
      </div>
      <h1 className="module-title">Bibliografia comentada</h1>
      <p className="module-lead">
        Os autores-âncora são Martin Kleppmann e Chris Riccomini. As demais obras aprofundam um conceito cada. Filtre por
        conceito ou veja só o que é grátis.
      </p>

      <section className="card">
        <h2 className="card-title">Os autores-âncora</h2>
        <div className="grid-2">
          <div className="sub-card">
            <strong>Martin Kleppmann</strong>
            <p className="sd11-hint">Pesquisador de sistemas distribuídos (Cambridge). Autor do DDIA. Tem aulas grátis de sistemas distribuídos e o projeto Hermitage.</p>
          </div>
          <div className="sub-card">
            <strong>Chris Riccomini</strong>
            <p className="sd11-hint">Coautor da 2ª ed. do DDIA. Criou o Apache Samza no LinkedIn. Coautor de <em>The Missing README</em> e autor da newsletter <em>Materialized View</em>.</p>
          </div>
        </div>
      </section>

      <div className="tab-group sd11-tabs">
        <button className={`tab-btn ${filter === 'todos' ? 'active' : ''}`} onClick={() => setFilter('todos')}>Todas</button>
        <button className={`tab-btn ${filter === 'gratis' ? 'active' : ''}`} onClick={() => setFilter('gratis')}>Grátis</button>
        {SD11_META.map((m) => (
          <button key={m.number} className={`tab-btn ${filter === m.number ? 'active' : ''}`} onClick={() => setFilter(m.number)}>
            {m.number}
          </button>
        ))}
      </div>

      <section className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Obra</th>
                <th>Tipo</th>
                <th>Conceitos</th>
                <th>Por que ler</th>
              </tr>
            </thead>
            <tbody>
              {list.map((r) => (
                <tr key={r.id}>
                  <td>
                    <strong style={{ color: 'var(--text)' }}>
                      {r.url ? (
                        <a href={r.url} target="_blank" rel="noreferrer" className="sd11-link">
                          {r.title} <ExternalLink size={12} />
                        </a>
                      ) : (
                        r.title
                      )}
                    </strong>
                    <div className="sd11-hint" style={{ margin: 0 }}>{r.authors} • {r.year}</div>
                  </td>
                  <td>
                    <span className={`pill ${r.free ? 'green' : ''}`}>{r.kind}</span>
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5 }}>{r.concepts.join(' ')}</td>
                  <td style={{ color: 'var(--reading-text, #dedbd3)' }}>{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="sd11-hint">
          Capítulos e páginas do DDIA conferidos no sumário oficial da Novatec. Capítulos de <em>The Missing README</em>{' '}
          conferidos no site da editora. Nas demais obras, confira o capítulo na edição que você tiver.
        </p>
      </section>
    </div>
  );
}

import { apprenticeship as a } from "../../data/progress";
import { moduleDocs } from "../../data/docs";
import { useLang } from "../../i18n/context";

export default function Progress() {
  const { t, loc } = useLang();
  const p = t.progress;
  const percent = Math.round((a.current / a.total) * 100);

  return (
    <section className="section">
      <h2>{p.title}</h2>
      <p className="lead">{p.lead(loc(a.title), a.current, a.total)}</p>
      <div className="progress" role="progressbar" aria-label={p.aria} aria-valuemin="0" aria-valuemax="100" aria-valuenow={percent}>
        <div style={{ width: `${percent}%` }} />
      </div>
      <div className="grid">
        {a.semesters.map((s) => (
          <article key={s.number} className="card">
            <h3>{p.semester} {s.number}</h3>
            <ul className="modules">
              {s.modules.map((m) => (
                <li key={m.code}>
                  <span className="code">{m.code}</span>
                  {moduleDocs[m.code] ? (
                    <a href={moduleDocs[m.code]} target="_blank" rel="noreferrer">{loc(m.name)} ↗</a>
                  ) : (
                    <span>{loc(m.name)}</span>
                  )}
                  <span className={`status ${m.status}`}>{p.status[m.status]}</span>
                </li>
              ))}
            </ul>
            {s.links && (
              <div className="semester-links">
                <strong>{p.cheatsheet}</strong>
                <div className="actions">
                  <a className="btn" href={s.links.site} target="_blank" rel="noreferrer">{p.site} ↗</a>
                  <a className="btn ghost" href={s.links.repo} target="_blank" rel="noreferrer">{p.repo} ↗</a>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

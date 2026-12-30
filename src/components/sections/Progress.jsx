import { apprenticeship as a } from "../../data/progress";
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
      {a.semesters.map((s) => (
        <article key={s.number} className="card semester">
          <h3>{p.semester} {s.number}</h3>
          <ul className="modules">
            {s.modules.map((m) => (
              <li key={m.code}>
                <span className="code">{m.code}</span>
                <span>{loc(m.name)}</span>
                <span className={`status ${m.status}`}>{p.status[m.status]}</span>
              </li>
            ))}
          </ul>
          {s.doc && (
            <a className="doc-link" href={s.doc} target="_blank" rel="noreferrer">
              <span>
                <strong>{p.cheatsheet}</strong>
                <small>{p.cheatsheetText}</small>
              </span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </article>
      ))}
    </section>
  );
}

import { useLang } from "../../i18n/context";

export default function Offer() {
  const { t } = useLang();
  const o = t.offer;
  return (
    <section className="section">
      <h2>{o.title}</h2>
      <p className="lead">{o.lead}</p>
      <div className="grid">
        {o.items.map(([title, text]) => (
          <article key={title} className="card">
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <p className="offer-note">{o.note}</p>
      <a className="btn" href={`mailto:luethinoemi@gmail.com?subject=${encodeURIComponent(o.subject)}`}>
        {o.button}
      </a>
    </section>
  );
}

import { skills } from "../../data/skills";
import { docs } from "../../data/docs";
import { useLang } from "../../i18n/context";

export default function Skills() {
  const { t, loc } = useLang();
  return (
    <section className="section">
      <h2>{t.skills.title}</h2>
      <div className="grid">
        {skills.map(({ name, icon: Icon, text }) => (
          <a key={name} className="card skill" href={docs[name]} target="_blank" rel="noreferrer">
            <Icon className="skill-icon" aria-hidden="true" />
            <h3>{name}</h3>
            <p>{loc(text)}</p>
            <span className="card-more">Docs ↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}

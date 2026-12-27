import Portraits from "../ui/Portraits";
import { about, photo } from "../../data/about";
import { useLang } from "../../i18n/context";

export default function About() {
  const { t, loc } = useLang();
  return (
    <section className="section">
      <h2>{t.about.title}</h2>
      <div className={photo ? "about-top has-photo" : "about-top"}>
        <div className="intro">
          {loc(about.intro).map((text) => <p key={text}>{text}</p>)}
        </div>
        <Portraits />
      </div>
      <dl className="facts">
        {about.facts.map((f) => (
          <div key={loc(f.label)}>
            <dt>{loc(f.label)}</dt>
            <dd>{loc(f.value)}</dd>
          </div>
        ))}
      </dl>
      <h2 style={{ marginTop: "4rem" }}>{t.about.subtitle}</h2>
      <div className="grid">
        {about.interests.map((i) => (
          <article key={loc(i.title)} className="card lift">
            <h3>{loc(i.title)}</h3>
            <p>{loc(i.text)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

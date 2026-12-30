import { Link } from "react-router-dom";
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
        <Portraits single />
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
      <div className="grid two">
        {about.interests.map((i) => (
          <Link key={i.to} to={i.to} className="card">
            <h3>{loc(i.title)}</h3>
            <p>{loc(i.text)}</p>
            <span className="card-more">{loc(i.cta)} →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

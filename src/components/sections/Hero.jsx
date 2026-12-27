import { Link } from "react-router-dom";
import TechText from "../../effects/TechText";
import Aurora from "../../effects/Aurora";
import Portraits from "../ui/Portraits";
import Typewriter from "../ui/Typewriter";
import { photo } from "../../data/about";
import { useLang } from "../../i18n/context";
import { useTheme } from "../../theme/context";

const css = (name) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

export default function Hero() {
  const { lang, t } = useLang();
  const { theme } = useTheme();

  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true">
        <Aurora
          colorStops={[css("--accent"), "#f2a7b8", css("--accent")]}
          lightMode={theme === "light"}
          amplitude={0.7}
          blend={0.5}
          speed={0.4}
          height={0.4}
          glow={0.3}
          brightness={theme === "light" ? 0.8 : 0.4}
          opacity={0.6}
        />
      </div>
      <div className={`section hero-content ${photo ? "has-photo" : ""}`}>
      <div className="hero-text">
        <p className="eyebrow">{t.hero.role}</p>
        <h1 className="sr-only">Noemi Lüthi</h1>
        <div className="hero-name" aria-hidden="true">
          <TechText
            key={theme}
            text="Noemi Lüthi"
            fontWeight={700}
            fontSize={120}
            letterSpacing={-0.04}
            align="left"
            color={css("--text")}
            accentColor={css("--accent")}
            reveal="letter"
            dashLength={4}
            dashGap={2}
            specks={12}
            intro="none"
            clickKick
            guides={false}
          />
        </div>
        <Typewriter key={lang} phrases={t.hero.phrases} />
        <p className="claim">{t.hero.claim}</p>
        <p className="sub">{t.hero.sub}</p>
        <div className="actions">
          <Link to="/contact" className="btn">{t.hero.contact}</Link>
          <Link to="/projects" className="btn ghost">{t.hero.cta}</Link>
        </div>
      </div>
      <Portraits />
      </div>
    </section>
  );
}

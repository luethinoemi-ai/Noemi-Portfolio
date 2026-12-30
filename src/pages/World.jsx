import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { islands, links } from "../data/world";
import { useLang } from "../i18n/context";
import { useTheme } from "../theme/context";

const WorldScene = lazy(() => import("../components/three/WorldScene"));

const hasWebgl = () => {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
};

export default function World() {
  const { t } = useLang();
  const { theme } = useTheme();
  const w = t.world;
  /* Am Handy startet die Welt nah beim Garten, sonst wären die Inseln winzig */
  const [focus, setFocus] = useState(() => (window.matchMedia("(max-width: 700px)").matches ? "garden" : null));
  const [touch] = useState(() => window.matchMedia("(pointer: coarse)").matches);
  const [selected, setSelected] = useState(null);
  const [supported] = useState(hasWebgl);
  const [animate] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const link = selected && links[selected];
  /* Ohne 3D-Klick erreichbar: jede Insel öffnet ihre Infokarte */
  const main = { garden: "noemi", room: "computer", dev: "github", creative: "drawings", moto: "motorcycle", research: "research", gaming: "gaming" };

  const go = (key) => {
    setFocus(key);
    setSelected(key ? main[key] : null);
  };

  return (
    <section className="section">
      <h2>{w.title}</h2>
      <p className="lead">{supported ? w.lead : w.noWebgl}</p>

      {supported && (
        <>
          <div className="world-nav">
            {[null, ...Object.keys(islands)].map((key) => (
              <button key={key ?? "all"} type="button" aria-pressed={focus === key} onClick={() => go(key)}>
                {w.islands[key ?? "all"]}
              </button>
            ))}
          </div>

          <div className="world-stage">
            <Suspense fallback={<div className="world-loading">{w.loading}</div>}>
              <WorldScene focus={focus} onSelect={setSelected} theme={theme} animate={animate} labels={w} />
            </Suspense>

            {selected && (
              <div className="info" role="dialog" aria-labelledby="info-title">
                <button type="button" className="close" onClick={() => setSelected(null)} aria-label={w.close}>×</button>
                <h3 id="info-title">{w.items[selected][0]}</h3>
                <p>{w.items[selected][1]}</p>
                {link &&
                  (link.startsWith("http") ? (
                    <a className="btn" href={link} target="_blank" rel="noreferrer">{w.open}</a>
                  ) : (
                    <Link className="btn" to={link}>{w.open}</Link>
                  ))}
              </div>
            )}
          </div>
          <p className="hint">{touch ? w.hintTouch : w.hint}</p>
        </>
      )}
    </section>
  );
}

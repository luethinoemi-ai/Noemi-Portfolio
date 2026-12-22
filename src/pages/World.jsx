import { useState, Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../theme/context";
import { worldItems } from "../data/world";

import "./World.css";

const WorldScene = lazy(
  () => import("../components/three/WorldScene")
);

export default function World() {
  const [selectedId, setSelectedId] = useState(null);

  const selectedItem = selectedId
    ? worldItems[selectedId]
    : null;

  const { theme } = useTheme();

  return (
    <section className="world-page">

      <div className="world-header">
        <div>
          <p className="world-eyebrow">
            INTERACTIVE PORTFOLIO
          </p>

          <h1>Explore my world</h1>

          <p>
            Discover my projects, interests and creative work.
          </p>
        </div>

        <Link to="/" className="world-back">
          Back to portfolio
        </Link>
      </div>

      <div className="world-container">

        <Suspense
          fallback={
            <div className="world-loading">
              Loading 3D world...
            </div>
          }
        >
         <WorldScene
          onSelect={setSelectedId}
         theme={theme}
        />
        
        </Suspense>

        <div className="world-hint">
          Drag to rotate · Scroll to zoom · Click objects
        </div>

      </div>

      {selectedItem && (
        <div
          className="world-overlay"
          onClick={() => setSelectedId(null)}
        >
          <div
            className="world-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="world-card-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="world-close"
              aria-label="Close details"
              onClick={() => setSelectedId(null)}
            >
              ×
            </button>

            <h2 id="world-card-title">
              {selectedItem.title}
            </h2>

            <p>{selectedItem.description}</p>

            {selectedItem.link && (
              selectedItem.external ? (
                <a
                  href={selectedItem.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="world-action"
                >
                  Open GitHub ↗
                </a>
              ) : (
                <Link
                  to={selectedItem.link}
                  className="world-action"
                >
                  Explore →
                </Link>
              )
            )}
          </div>
        </div>
      )}

    </section>
  );
}
# Noemi Lüthi · Portfolio

Personal developer portfolio built with React and Vite, including an explorable 3D world made with Three.js.

## Features
- German, English and French
- Dark and light mode
- Apprenticeship progress, projects, motorcycle and drawing galleries
- 3D world with floating islands, camera flights and clickable objects
- Reduced-motion support and keyboard-accessible island navigation

## Tech stack
React · JavaScript · Vite · React Router · Three.js · React Three Fiber · Drei · CSS · React Bits

## Getting started
```bash
npm install
npm run dev
```

| Command | Purpose |
|---|---|
| `npm run build` | Production build |
| `npm run preview` | Preview the build |
| `npm run lint` | ESLint |

## Content
| What | Where |
|---|---|
| Drawings and bike photos | `src/assets/drawings`, `src/assets/motorcycle` (file name = title) |
| Projects, skills, progress, links | `src/data/` |
| Translations | `src/i18n/` |
| Colors | `src/styles/variables.css` |

## Deployment
Every push to `main` is deployed through GitHub Actions (repository settings → Pages → Source: GitHub Actions).

© Noemi Lüthi. Third-party components keep their own licenses.

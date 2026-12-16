# Noemi Lüthi | Developer Portfolio

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB) ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![Three.js](https://img.shields.io/badge/Three.js-000000?logo=threedotjs&logoColor=white) ![CSS](https://img.shields.io/badge/CSS-1572B6?logo=css&logoColor=white)

**A personal developer portfolio with an experimental interactive 3D world.**

I'm **Noemi Lüthi**, an apprentice application developer (Informatikerin EFZ) based in Switzerland. This portfolio brings together my software projects, apprenticeship journey, technical interests and creative work. Alongside a conventional, accessible-to-navigate website, I'm developing an optional Three.js experience that lets visitors discover these topics through a virtual room and floating islands.

> **Project status:** Actively developed. The conventional portfolio is the primary experience; the 3D world is an early prototype and will be refined over time.

**Live site:** Coming soon · **Source:** [GitHub repository](https://github.com/luethinoemi-ai/Noemi-Portfolio) · **Language support:** German, English and French via project translation files (coverage may vary)

---

## Contents

- [Purpose and design approach](#purpose-and-design-approach)
- [Features](#features)
- [Interactive 3D world](#interactive-3d-world)
- [Technology stack and rationale](#technology-stack-and-rationale)
- [Architecture](#architecture)
- [Getting started](#getting-started)
- [Routes](#routes)
- [Configuration and customization](#configuration-and-customization)
- [Quality, accessibility and privacy](#quality-accessibility-and-privacy)
- [Roadmap](#roadmap)
- [Documentation and references](#documentation-and-references)
- [Credits and licensing](#credits-and-licensing)
- [Contact](#contact)

## Purpose and design approach

This project serves three complementary purposes:

1. **Present my work:** Give visitors and potential employers a clear overview of projects, skills, education and interests.
2. **Document my learning:** Show how I apply React, modern JavaScript, component design, routing, internationalization and browser-based 3D graphics in a real project.
3. **Experiment responsibly:** Explore interactive storytelling without sacrificing readability, navigation or the usability of a traditional portfolio.

The visual direction is deliberately restrained: neutral surfaces, a single pink accent, clear typography and animation used with purpose. The 3D experience is an **optional exploration path**, not a requirement to access the main content.

## Features

### Traditional portfolio

- **Home:** Animated name treatment using Tech Text, an Aurora background and a typewriter tagline.
- **About:** Personal introduction with interactive reveal cards.
- **Apprenticeship:** Semester and module progress overview.
- **Skills and projects:** Content-driven sections maintained through JavaScript data files.
- **Motorcycle and drawings:** Image galleries with a circular carousel effect.
- **Contact and imprint:** Contact/social links and legal notice.
- **Navigation:** React Router routes and a responsive navigation menu.
- **Personalization:** Theme context for dark/light mode and translation files for multiple languages.

### Experimental 3D experience

- A dedicated `/world` route with a **virtual room** built from simple 3D geometry.
- **Clickable objects** such as the computer, bookshelf and artwork that open contextual information cards.
- **Floating interest islands** for topics including GitHub, research, motorcycles and gaming.
- **Orbit camera controls** for rotating and zooming around the scene.
- A centralized `world.js` content map that links interactive objects to existing portfolio routes or external resources.

**Current limitations:** The 3D environment is a functional starting point, not a finished game or polished modeled room. It uses primitive shapes, some topics have no destination yet, and mobile usability, keyboard interaction, motion preferences and theme integration in the 3D scene still need review. The world can currently be opened directly at `/#/world`; a prominent entry point from the homepage is planned.

## Interactive 3D world

The world is designed as an alternative way to navigate the same personal and technical content:

| Object or area | Topic | Intended interaction |
|---|---|---|
| Room computer | Software development | Opens details and links to projects |
| Bookshelf | Learning and skills | Opens details and links to the About page |
| Wall artwork | Creative work | Opens details and links to drawings |
| GitHub island | Open-source work | Opens details with an external GitHub link |
| Research island | Technical exploration | Displays a description; destination to be added |
| Motorcycle island | Motorcycles | Links to the motorcycle page |
| Gaming island | Games and experiments | Displays a description; destination to be added |

The interaction flow is intentionally simple: **select an object → read a short information card → follow a link when available**. React handles the information interface, while React Three Fiber renders the 3D scene and receives pointer events.

## Technology stack and rationale

| Technology | Role in this project | Why I chose it | Official documentation |
|---|---|---|---|
| **React** | Components, state and interactive UI | Keeps sections reusable and separates UI behavior from content | [React docs](https://react.dev/) |
| **JavaScript (JSX)** | Application logic and component behavior | Native language of the browser and the foundation of the React/Three.js integration | [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) |
| **Vite** | Development server and production bundling | Fast local feedback and a straightforward React workflow | [Vite guide](https://vite.dev/guide/) |
| **React Router** | Client-side page navigation | Supports separate pages and hash-based routing suitable for static hosting | [React Router docs](https://reactrouter.com/) |
| **Three.js** | Browser-based 3D graphics | Provides geometry, materials, lighting, cameras and rendering capabilities | [Three.js docs](https://threejs.org/docs/) |
| **React Three Fiber** | React renderer for Three.js | Lets the 3D scene be written as reusable React components | [R3F docs](https://r3f.docs.pmnd.rs/) |
| **Drei** | 3D helpers such as `OrbitControls`, `Float` and `Text` | Avoids reimplementing common 3D interactions and utilities | [Drei repository](https://github.com/pmndrs/drei) |
| **CSS / custom properties** | Layout, responsiveness, themes and design tokens | Gives direct control over visual design without an additional styling framework | [MDN CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) |
| **React Bits** | Tech Text, Aurora and carousel effects | Adds selected visual treatments to the conventional portfolio | [React Bits](https://reactbits.dev/) |
| **React Icons** | Interface and social icons | Provides consistent icons as React components | [React Icons](https://react-icons.github.io/react-icons/) |
| **Fontsource / Instrument Serif** | Self-hosted typography | Allows the chosen typeface to be included without relying on a third-party font CDN at runtime | [Fontsource](https://fontsource.org/fonts/instrument-serif) |
| **Git / GitHub** | Version control and project publication | Tracks incremental work and makes the project reviewable | [Git docs](https://git-scm.com/doc) · [GitHub docs](https://docs.github.com/) |

**How these pieces fit together:** Vite builds the React application. React Router chooses the page. Regular React components render portfolio content, while React Three Fiber uses Three.js to render the optional 3D scene. Drei provides reusable camera and animation helpers. Shared data files and CSS tokens keep content and styling maintainable.

## Architecture

The application separates **presentation**, **content**, **effects** and **3D scenes** rather than putting everything in one component.

```text
Noemi-Portfolio/
├── public/
│   └── images/
│       ├── drawings/
│       └── motorcycle/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/          
│   │   ├── sections/      
│   │   ├── three/          
│   │   └── ui/             
│   ├── data/               
│   ├── effects/             
│   ├── i18n/               
│   ├── pages/              
│   ├── styles/             
│   ├── theme/               
│   ├── App.jsx             
│   └── main.jsx            
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### Important files

| File | Responsibility |
|---|---|
| `src/App.jsx` | Connects the portfolio pages and `/world` route |
| `src/components/sections/Hero.jsx` | Home hero, animated name and introductory content |
| `src/components/three/WorldScene.jsx` | Three.js canvas, camera, lighting and scene composition |
| `src/components/three/Room.jsx` | Virtual room and clickable objects |
| `src/components/three/Islands.jsx` | Floating interest islands |
| `src/pages/World.jsx` | World page and React-based information cards |
| `src/data/world.js` | Metadata and navigation targets for 3D objects |
| `src/styles/variables.css` | Dark/light design tokens |
| `src/i18n/` | Language context and translation resources |

## Getting started

### Prerequisites

- **Node.js and npm**. Use a Node.js version compatible with the installed Vite version; check `package.json` and the [Vite requirements](https://vite.dev/guide/#scaffolding-your-first-vite-project).
- **Git**, if cloning the repository.
- A modern browser with WebGL support for the 3D route.

### Install and run

```bash
git clone https://github.com/luethinoemi-ai/Noemi-Portfolio.git
cd Noemi-Portfolio
npm install
npm run dev
```

Open the local URL shown by Vite, commonly `http://localhost:5173/`. If that port is occupied, Vite may choose another.

To visit the prototype world with hash routing:

```text
http://localhost:5173/#/world
```

### Available scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Run the local development server |
| `npm run build` | Build the production application into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run the configured ESLint checks |

Before merging changes, run:

```bash
npm run lint
npm run build
```

These commands check linting and production compilation; they do **not** replace manual testing of the 3D interactions or responsive layout.

## Routes

The site uses hash routing, so a path such as `/projects` appears in the browser as `/#/projects`.

| Route | Content |
|---|---|
| `/` | Home and quick links |
| `/about` | About, apprenticeship progress and skills |
| `/motorcycle` | Motorcycle gallery |
| `/drawings` | Drawings gallery |
| `/projects` | Software projects |
| `/contact` | Contact and social links |
| `/impressum` | Legal notice |
| `/world` | Experimental interactive 3D room and islands |

## Configuration and customization

### Edit portfolio content

Most text and lists are defined in `src/data/`. Update the relevant file rather than hardcoding new content inside UI components.

### Add or change a world interaction

1. Add or update an entry in `src/data/world.js` with its `id`, `title`, `description`, `link` and `external` flag.
2. Add a matching clickable object in `Room.jsx` or an island in `Islands.jsx`.
3. Call `onSelect(id)` from that object.
4. Verify that the information card opens and the destination works.

A missing `link` is intentional for topics that do not yet have a dedicated page or repository.

### Colors and themes

The conventional portfolio uses CSS custom properties in `src/styles/variables.css`.

| Token | Dark theme | Purpose |
|---|---|---|
| `--bg` | `#0B0B0D` | Page background |
| `--surface` | `#141418` | Cards and surfaces |
| `--border` | `#2A2A31` | Borders and dividers |
| `--accent` | `#E0708A` | Main pink accent |
| `--accent-light` | `#F2A7B8` | Highlights and links |
| `--text` | `#F2F2F4` | Main text |
| `--on-accent` | `#0B0B0D` | Text on accent backgrounds |

The light theme has separate values in the same file. **Note:** Some prototype 3D materials and scene backgrounds currently use fixed colors and are not yet fully theme-aware.

### Images and models

- Place drawings and motorcycle images in the corresponding `public/images/` folders.
- Reference assets using the existing data files and Vite's base-aware public paths where appropriate.
- Custom 3D models are a future enhancement; the current world is built from geometry primitives.

## Quality, accessibility and privacy

### Existing considerations

- The traditional site includes responsive layouts and keyboard-aware navigation.
- The main heading remains available as real text for assistive technology.
- Existing UI effects are intended to respect reduced-motion preferences.
- Fonts are self-hosted.
- No analytics, cookies or contact form are intentionally included in the current design.

### Work still required for the 3D prototype

- Provide keyboard-accessible alternatives for all interactive 3D objects.
- Respect `prefers-reduced-motion` in floating island animations and camera behavior.
- Check mobile and touch interactions, readable labels and contrast.
- Improve focus management and Escape-key handling for information dialogs.
- Evaluate WebGL performance and provide a usable fallback if 3D rendering is unavailable.
- Confirm consistent dark/light styling and translations for the world page.

The standard portfolio routes remain the preferred accessible way to browse content while these improvements are in progress.

## Roadmap

- [x] Build the conventional multi-page React portfolio.
- [x] Organize content into reusable data files.
- [x] Add theme and language infrastructure.
- [x] Introduce an initial 3D room, floating islands and clickable information cards.
- [ ] Add a clear **Explore my world** entry point from the home page.
- [ ] Refine the hero typography and transition into the world.
- [ ] Replace primitive objects with polished, original 3D assets.
- [ ] Improve lighting, scene composition and camera behavior.
- [ ] Connect additional objects to completed projects and repositories.
- [ ] Complete accessibility, reduced-motion and mobile improvements for 3D.
- [ ] Add robust loading and WebGL fallback states.
- [ ] Deploy and validate the live site.

Roadmap items are plans, not claims of completed functionality.

## Documentation and references

These are the primary references for learning, maintaining and extending the project:

- [React documentation](https://react.dev/): components, hooks and state.
- [Vite documentation](https://vite.dev/guide/): development, builds and deployment configuration.
- [React Router documentation](https://reactrouter.com/): navigation and routing.
- [Three.js documentation](https://threejs.org/docs/): cameras, geometry, materials and rendering.
- [React Three Fiber documentation](https://r3f.docs.pmnd.rs/): React integration for Three.js.
- [Drei](https://github.com/pmndrs/drei): scene helpers and controls.
- [MDN Web Docs](https://developer.mozilla.org/): JavaScript, CSS, browser APIs and accessibility.
- [React Bits](https://reactbits.dev/): visual effects used in the traditional site.
- [React Icons](https://react-icons.github.io/react-icons/): icon components.
- [Fontsource](https://fontsource.org/): self-hosted fonts.
- [Git documentation](https://git-scm.com/doc): version control.
- [GitHub Pages documentation](https://docs.github.com/en/pages): static site publishing.

## Deployment

The project is intended for **GitHub Pages**. The Vite `base` setting should match the repository path, for example `/Noemi-Portfolio/`, and `HashRouter` avoids relying on server-side route rewrites.

A successful `npm run build` creates a `dist/` directory. Publishing that build requires a separate GitHub Pages workflow or deployment configuration; **a production deployment is not yet claimed here**.

## Credits and licensing

- [React Bits](https://reactbits.dev/): Tech Text, Aurora and Circular Carousel. Review the applicable license and attribution requirements before redistributing these components.
- [React Icons](https://react-icons.github.io/react-icons/): icons from multiple underlying icon sets, each with its own licensing terms.
- [Instrument Serif](https://fontsource.org/fonts/instrument-serif): typeface distributed under the SIL Open Font License.
- [Three.js](https://threejs.org/), [React Three Fiber](https://r3f.docs.pmnd.rs/) and [Drei](https://github.com/pmndrs/drei): 3D technology ecosystem.

**Personal content:** Texts, photographs and drawings by Noemi Lüthi are © Noemi Lüthi, all rights reserved unless otherwise stated. Public source availability does not automatically grant permission to reuse personal assets. Third-party dependencies and components remain subject to their respective licenses.

## Contact

**Noemi Lüthi** · [GitHub: @luethinoemi-ai](https://github.com/luethinoemi-ai)

---

*Built as a personal portfolio and an ongoing learning project in application development, interactive web design and 3D graphics.*

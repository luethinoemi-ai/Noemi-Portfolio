import { L } from "../i18n/context";

const gh = "https://github.com/luethinoemi-ai";

// Nur Projekte, die auf GitHub liegen.
// soon: true = Repo ist noch leer. Sobald Code drin ist, die Zeile löschen.
export const projects = [
  {
    title: "Portfolio",
    description: L(
      "Diese Webseite: in drei Sprachen, mit Hell- und Dunkelmodus und einer begehbaren 3D-Welt.",
      "This website: three languages, light and dark mode and an explorable 3D world.",
      "Ce site : trois langues, modes clair et sombre et un monde 3D à explorer.",
    ),
    tech: ["React", "Vite", "Three.js"],
    github: `${gh}/Noemi-Portfolio`,
  },
  {
    title: "CheatSheets",
    description: L(
      "Kurze, praktische Nachschlageseiten zu Linux, Windows, Netzwerken, OOP, Git und Webentwicklung.",
      "Short, practical reference pages on Linux, Windows, networking, OOP, Git and web development.",
      "Des fiches courtes et pratiques sur Linux, Windows, les réseaux, la POO, Git et le web.",
    ),
    tech: ["Sphinx", "Markdown", "GitHub Pages"],
    github: `${gh}/Noemi-CheatSheets`,
  },
  {
    title: "GIBB-Dokumentation",
    description: L(
      "Notizen und Lernmaterial aus der Berufsschule, geordnet nach Semester und Modul.",
      "Notes and learning material from vocational school, sorted by semester and module.",
      "Notes et supports de l’école professionnelle, classés par semestre et module.",
    ),
    tech: ["Sphinx", "GitHub Pages"],
    github: `${gh}/Noemi-Gibb-Doc`,
  },
  {
    title: "TradeBot",
    description: L(
      "Discord-Assistent rund ums Trading: Marktanalyse, Paper-Trading und Watchlists.",
      "Discord trading assistant: market analysis, paper trading and watchlists.",
      "Assistant Discord pour le trading : analyse de marché, trading fictif et listes de suivi.",
    ),
    github: `${gh}/Noemi-TradeBot`,
    soon: true,
  },
  {
    title: "Research Lab",
    description: L(
      "Notizen und Experimente zu neuen Technologien, Netzwerken, Cybersecurity und KI.",
      "Notes and experiments on emerging technology, networking, cybersecurity and AI.",
      "Notes et expériences sur les nouvelles technologies, les réseaux, la cybersécurité et l’IA.",
    ),
    github: `${gh}/Noemi-Research-Lab`,
    soon: true,
  },
];

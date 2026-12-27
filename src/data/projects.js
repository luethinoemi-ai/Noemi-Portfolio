import { L } from "../i18n/context";

export const projects = [
  {
    title: "GIBB-Dokumentation",
    description: L(
      "Meine Dokumentation zu den Modulen der Berufsschule.",
      "My documentation of the vocational school modules.",
      "Ma documentation des modules de l’école professionnelle.",
    ),
    tech: ["Git", "GitHub"],
    github: "https://github.com/luethinoemi-ai/Noemi-GIBB-Doc",
  },
  {
    title: "CheatSheets",
    description: L(
      "Nachschlagewerk zu Linux, Git, Netzwerken und mehr.",
      "Reference on Linux, Git, networking and more.",
      "Aide-mémoire sur Linux, Git, les réseaux et plus.",
    ),
    tech: ["Git", "GitHub"],
    github: "https://github.com/luethinoemi-ai/Noemi-CheatSheets",
  },
  {
    title: "Portfolio",
    description: L(
      "Diese Webseite: mehrsprachig, mit Dark/Light-Modus und 3D-Welt.",
      "This website: multilingual, with dark/light mode and a 3D world.",
      "Ce site : multilingue, avec mode clair/sombre et un monde 3D.",
    ),
    tech: ["React", "Three.js", "Vite"],
    github: "https://github.com/luethinoemi-ai/Noemi-Portfolio",
  },
  {
    title: "MotoLog",
    description: L(
      "Wartungs-App für Motorräder (Modul 322).",
      "Maintenance app for motorcycles (module 322).",
      "Application d’entretien pour motos (module 322).",
    ),
    tech: ["Figma"],
    github: "",
  },
  {
    title: "CityCommute",
    description: L(
      "Ridesharing- und Schadensmelde-App (Schulprojekt im Team).",
      "Ridesharing and damage-reporting app (team school project).",
      "Application de covoiturage et de signalement de dommages (projet scolaire en équipe).",
    ),
    tech: ["React Native", "Spring Boot"],
    github: "",
  },
];

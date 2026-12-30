import { FaCss3Alt, FaGitAlt, FaGithub, FaHtml5, FaJava, FaJs, FaReact } from "react-icons/fa";
import { L } from "../i18n/context";

// Die Doku-Links stehen in docs.js (gleicher Name)
export const skills = [
  {
    name: "Java",
    icon: FaJava,
    text: L(
      "Objektorientiert programmieren: Klassen, Vererbung und Testen im Modul 320.",
      "Object-oriented programming: classes, inheritance and testing in module 320.",
      "Programmation orientée objet : classes, héritage et tests au module 320.",
    ),
  },
  {
    name: "JavaScript",
    icon: FaJs,
    text: L(
      "Macht Webseiten interaktiv. Im Einsatz auf dieser Seite, Notizen in meinen Cheatsheets.",
      "Makes websites interactive. Used on this site, with notes in my cheatsheets.",
      "Rend les sites interactifs. Utilisé sur ce site, avec des notes dans mes aide-mémoire.",
    ),
  },
  {
    name: "React",
    icon: FaReact,
    text: L(
      "Oberflächen aus wiederverwendbaren Bausteinen. Damit ist dieses Portfolio gebaut.",
      "Interfaces made of reusable building blocks. This portfolio is built with it.",
      "Des interfaces faites de composants réutilisables. Ce portfolio est construit avec.",
    ),
  },
  {
    name: "HTML",
    icon: FaHtml5,
    text: L(
      "Die Struktur jeder Webseite. Gelernt und angewendet im Modul 293.",
      "The structure of every website. Learned and applied in module 293.",
      "La structure de chaque site. Appris et appliqué au module 293.",
    ),
  },
  {
    name: "CSS",
    icon: FaCss3Alt,
    text: L(
      "Gestaltung: Layout, Hell- und Dunkelmodus und eine gute Ansicht auf dem Handy.",
      "Design: layout, light and dark mode and a good view on phones.",
      "Mise en page : modes clair et sombre et un bon affichage sur téléphone.",
    ),
  },
  {
    name: "Git",
    icon: FaGitAlt,
    text: L(
      "Versionsverwaltung für meine Projekte, mit Branches und klaren Commits.",
      "Version control for my projects, with branches and clear commits.",
      "Gestion de versions de mes projets, avec des branches et des commits clairs.",
    ),
  },
  {
    name: "GitHub",
    icon: FaGithub,
    text: L(
      "Hier liegen meine Projekte. Meine Dokus werden dort automatisch veröffentlicht.",
      "Home of my projects. My documentation sites are published there automatically.",
      "Là où vivent mes projets. Mes documentations y sont publiées automatiquement.",
    ),
  },
];

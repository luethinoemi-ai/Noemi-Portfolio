import { L } from "../i18n/context";

export const about = {
  // Jeder Eintrag ist ein Absatz
  intro: {
    de: [
      "Ich bin Noemi Jael Lüthi, komme aus der Schweiz und mache eine Lehre als Applikationsentwicklerin. Mich fasziniert, wie aus einer Idee und ein paar Zeilen Code etwas entsteht, das man wirklich benutzen kann.",
      "In Schule und Freizeit arbeite ich an eigenen Projekten: an Apps wie MotoLog, einer Wartungs-App für Motorräder, an CityCommute, einem Teamprojekt, und an dieser Webseite mit ihrer 3D-Welt. Was ich dabei lerne, halte ich in meinem Cheatsheet fest.",
      "Neugierig bin ich auch auf Netzwerke, Cybersecurity, künstliche Intelligenz und Astronomie. Ich will verstehen, wie Dinge funktionieren, und nicht nur, dass sie funktionieren.",
      "Abseits vom Bildschirm fahre ich Motorrad, zeichne, game und verbringe Zeit mit meinen zwei Katzen Oreo und Tais.",
    ],
    en: [
      "I’m Noemi Jael Lüthi, I’m from Switzerland and I’m doing an apprenticeship as an application developer. I love how an idea and a few lines of code can turn into something people can actually use.",
      "At school and in my free time I work on projects: apps such as MotoLog, a maintenance app for motorcycles, CityCommute, a team project, and this website with its 3D world. I write down what I learn in my cheatsheet.",
      "I’m also curious about networks, cybersecurity, artificial intelligence and astronomy. I want to understand how things work, not just that they work.",
      "Away from the screen I ride my motorcycle, draw, play games and spend time with my two cats, Oreo and Tais.",
    ],
    fr: [
      "Je suis Noemi Jael Lüthi, je viens de Suisse et je fais un apprentissage de développeuse d’applications. J’aime voir une idée et quelques lignes de code devenir quelque chose que l’on peut vraiment utiliser.",
      "À l’école et pendant mon temps libre, je travaille sur des projets : des applications comme MotoLog, pour l’entretien des motos, CityCommute, un projet d’équipe, et ce site avec son monde 3D. Je note ce que j’apprends dans mon aide-mémoire.",
      "Je m’intéresse aussi aux réseaux, à la cybersécurité, à l’intelligence artificielle et à l’astronomie. Je veux comprendre comment les choses fonctionnent, pas seulement qu’elles fonctionnent.",
      "Loin de l’écran, je fais de la moto, je dessine, je joue et je passe du temps avec mes deux chats, Oreo et Tais.",
    ],
  },
  facts: [
    { label: L("Name", "Name", "Nom"), value: "Noemi Jael Lüthi" },
    {
      label: L("Ausbildung", "Apprenticeship", "Formation"),
      value: L("Applikationsentwicklerin EFZ", "Application developer (EFZ)", "Développeuse d’applications CFC"),
    },
    { label: L("Ort", "Location", "Lieu"), value: L("Schweiz", "Switzerland", "Suisse") },
  ],
  interests: [
    {
      title: L("Motorrad", "Motorcycle", "Moto"),
      text: L("Unterwegs auf zwei Rädern.", "Out on two wheels.", "En route sur deux roues."),
    },
    {
      title: L("Zeichnen", "Drawing", "Dessin"),
      text: L("Ideen aufs Papier bringen.", "Putting ideas on paper.", "Mettre des idées sur papier."),
    },
    {
      title: L("Technik & Astronomie", "Tech & astronomy", "Technique et astronomie"),
      text: L("Neugierig auf alles, was man erforschen kann.", "Curious about everything there is to explore.", "Curieuse de tout ce qui s’explore."),
    },
  ],
};

// Dein Foto: als src/assets/me.jpg (oder .png / .jpeg / .webp) speichern
export const photo = Object.values(
  import.meta.glob("../assets/me.{jpg,jpeg,png,webp,JPG,JPEG,PNG}", {
    eager: true,
    query: "?url",
    import: "default",
  }),
)[0];

// Kinderfoto: src/assets/me-klein.jpg
export const childPhoto = Object.values(
  import.meta.glob("../assets/me-klein.{jpg,jpeg,png,webp,JPG,JPEG,PNG}", {
    eager: true,
    query: "?url",
    import: "default",
  }),
)[0];

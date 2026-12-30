import { L } from "../i18n/context";

export const about = {
  // Jeder Eintrag ist ein Absatz
  intro: {
    de: [
      "Ich bin Noemi Jael Lüthi, komme aus der Schweiz und mache eine Lehre als Applikationsentwicklerin. Mich fasziniert, wie aus einer Idee und ein paar Zeilen Code etwas entsteht, das man wirklich benutzen kann.",
      "In Schule und Freizeit arbeite ich an eigenen Projekten: zum Beispiel an dieser Webseite mit ihrer 3D-Welt. Was ich dabei lerne, halte ich in meinen Cheatsheets fest.",
      "Neugierig bin ich auch auf Netzwerke, Cybersecurity, künstliche Intelligenz und Astronomie. Ich will verstehen, wie Dinge funktionieren, und nicht nur, dass sie funktionieren.",
      "Abseits vom Bildschirm fahre ich Motorrad, zeichne, game und verbringe Zeit mit meinen zwei Katzen Oreo und Tais.",
    ],
    en: [
      "I’m Noemi Jael Lüthi, I’m from Switzerland and I’m doing an apprenticeship as an application developer. I love how an idea and a few lines of code can turn into something people can actually use.",
      "At school and in my free time I work on projects: for example this website with its 3D world. I write down what I learn in my cheatsheets.",
      "I’m also curious about networks, cybersecurity, artificial intelligence and astronomy. I want to understand how things work, not just that they work.",
      "Away from the screen I ride my motorcycle, draw, play games and spend time with my two cats, Oreo and Tais.",
    ],
    fr: [
      "Je suis Noemi Jael Lüthi, je viens de Suisse et je fais un apprentissage de développeuse d’applications. J’aime voir une idée et quelques lignes de code devenir quelque chose que l’on peut vraiment utiliser.",
      "À l’école et pendant mon temps libre, je travaille sur des projets : par exemple ce site avec son monde 3D. Je note ce que j’apprends dans mes aide-mémoire.",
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
  // "to" = Seite, auf die die Karte führt
  interests: [
    {
      title: L("Motorrad", "Motorcycle", "Moto"),
      text: L(
        "In meiner Freizeit bin ich gern auf zwei Rädern unterwegs. Maschinen interessieren mich, und ich zeichne sie auch gern.",
        "In my free time I love being out on two wheels. I’m into the machines, and I like drawing them too.",
        "Pendant mon temps libre, j’aime rouler sur deux roues. Les motos me passionnent, et j’aime aussi les dessiner.",
      ),
      to: "/motorcycle",
      cta: L("Zum Motorrad", "To the motorcycle", "Voir la moto"),
    },
    {
      title: L("Zeichnen", "Drawing", "Dessin"),
      text: L(
        "Beim Zeichnen bringe ich Ideen aufs Papier, am liebsten Fahrzeuge. Es ist mein kreativer Ausgleich zum Programmieren.",
        "Drawing is how I put ideas on paper, vehicles most of all. It’s my creative balance to programming.",
        "Le dessin me permet de mettre mes idées sur papier, surtout des véhicules. C’est mon équilibre créatif face au code.",
      ),
      to: "/drawings",
      cta: L("Zu den Zeichnungen", "To the drawings", "Voir les dessins"),
    },
    {
      title: L("Katzen & Gaming", "Cats & gaming", "Chats et jeux"),
      text: L(
        "Daheim warten Oreo und Tais, meine zwei Katzen. Und wenn Zeit bleibt, game ich. Beides findest du auch in meiner 3D-Welt.",
        "At home there are Oreo and Tais, my two cats. When there’s time left, I play games. You’ll find both in my 3D world.",
        "À la maison, il y a Oreo et Tais, mes deux chats. Et quand il me reste du temps, je joue. Les deux sont dans mon monde 3D.",
      ),
      to: "/world",
      cta: L("In meine Welt", "Into my world", "Vers mon monde"),
    },
    {
      title: L("Technik & Astronomie", "Tech & astronomy", "Technique et astronomie"),
      text: L(
        "Netzwerke, Cybersecurity, künstliche Intelligenz und der Sternenhimmel: Ich will verstehen, wie Dinge funktionieren.",
        "Networks, cybersecurity, artificial intelligence and the night sky: I want to understand how things work.",
        "Réseaux, cybersécurité, intelligence artificielle et ciel étoilé : je veux comprendre comment les choses fonctionnent.",
      ),
      to: "/projects",
      cta: L("Zu meinen Projekten", "To my projects", "Voir mes projets"),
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

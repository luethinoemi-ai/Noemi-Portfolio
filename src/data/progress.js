import { L } from "../i18n/context";

export const apprenticeship = {
  title: L(
    "Applikationsentwicklerin EFZ",
    "Application developer (EFZ)",
    "Développeuse d’applications CFC",
  ),
  current: 3,
  total: 8,
  semesters: [
    {
      number: 3,
      links: {
        site: "https://luethinoemi-ai.github.io/Noemi-Gibb-Doc/",
        repo: "https://github.com/luethinoemi-ai/Noemi-GIBB-Doc",
      },
      modules: [
        {
          code: "M293",
          name: L(
            "Webauftritt erstellen",
            "Create a website",
            "Créer un site web",
          ),
          status: "active",
        },
        {
          code: "M320",
          name: L(
            "Objektorientiert programmieren",
            "Object-oriented programming",
            "Programmation orientée objet",
          ),
          status: "active",
        },
        {
          code: "M322",
          name: L(
            "Benutzerschnittstellen",
            "User interfaces",
            "Interfaces utilisateur",
          ),
          status: "done",
        },
      ],
    },
  ],
};

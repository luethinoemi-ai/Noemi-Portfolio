import { projects } from "../../data/projects";
import ProjectCard from "../ui/ProjectCard";
import { useLang } from "../../i18n/context";

export default function Projects() {
  const { t, loc } = useLang();

  const grid = (list) => (
    <div className="grid">
      {list.map((p) => (
        <ProjectCard key={p.title} {...p} description={loc(p.description)} />
      ))}
    </div>
  );

  const soon = projects.filter((p) => p.soon);

  return (
    <section id="projects" className="section">
      <h2>{t.projects.title}</h2>
      {grid(projects.filter((p) => !p.soon))}
      {soon.length > 0 && (
        <>
          <h3 className="subhead">{t.projects.soon}</h3>
          {grid(soon)}
        </>
      )}
    </section>
  );
}

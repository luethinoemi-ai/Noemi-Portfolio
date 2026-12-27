import Tags from "./Tags";

export default function ProjectCard({ title, description, tech, github }) {
  return (
    <article className="card lift">
      <h3>{title}</h3>
      <p>{description}</p>
      <Tags items={tech} />
      {github && (
        <a className="card-more" href={github} target="_blank" rel="noreferrer">GitHub →</a>
      )}
    </article>
  );
}

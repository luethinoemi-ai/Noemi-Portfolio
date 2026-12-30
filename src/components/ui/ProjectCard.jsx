/* Die ganze Karte führt zum GitHub-Repo */
export default function ProjectCard({ title, description, tech, github }) {
  return (
    <a className="card" href={github} target="_blank" rel="noreferrer">
      <h3>{title}</h3>
      <p>{description}</p>
      {tech && (
        <ul className="tags">
          {tech.map((name) => (
            <li key={name}><span>{name}</span></li>
          ))}
        </ul>
      )}
      <span className="card-more">GitHub ↗</span>
    </a>
  );
}

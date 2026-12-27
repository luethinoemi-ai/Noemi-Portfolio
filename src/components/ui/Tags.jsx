import { docs } from "../../data/docs";

export default function Tags({ items }) {
  return (
    <ul className="tags">
      {items.map((name) => (
        <li key={name}>
          {docs[name] ? (
            <a href={docs[name]} target="_blank" rel="noreferrer">{name} ↗</a>
          ) : (
            <span>{name}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

import { Link } from "react-router-dom";
import { useLang } from "../../i18n/context";

const items = ["about", "motorcycle", "drawings", "projects"];

export default function QuickLinks() {
  const { t } = useLang();
  return (
    <section className="section">
      <div className="grid">
        {items.map((key) => (
          <Link key={key} to={`/${key}`} className="card">
            <h3>{t.quick[key].title}</h3>
            <p>{t.quick[key].text}</p>
            <span className="card-more">{t.quick.more}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

import { drawings } from "../../data/gallery";
import Gallery from "../ui/Gallery";
import { useLang } from "../../i18n/context";

export default function Drawings() {
  const { t } = useLang();
  return (
    <section className="section">
      <h2>{t.drawings.title}</h2>
      {drawings.length >= 4 && <p className="lead">{t.drawings.lead}</p>}
      <Gallery items={drawings} />
    </section>
  );
}

import { bikePhotos } from "../../data/gallery";
import Gallery from "../ui/Gallery";
import { useLang } from "../../i18n/context";

export default function Motorcycle() {
  const { t } = useLang();
  return (
    <section className="section">
      <h2>{t.motorcycle.title}</h2>
      <p className="lead">{t.quick.motorcycle.text}</p>
      <Gallery items={bikePhotos} />
    </section>
  );
}

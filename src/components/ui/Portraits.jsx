import { childPhoto, photo } from "../../data/about";
import { useLang } from "../../i18n/context";

/* Grosses Foto von heute, darüber klein das Kinderfoto */
export default function Portraits() {
  const { t } = useLang();
  if (!photo) return null;

  return (
    <div className="then-now">
      <figure>
        <img className="photo" src={photo} alt="Noemi Jael Lüthi" />
        <figcaption>{t.about.now}</figcaption>
      </figure>
      {childPhoto && (
        <figure className="then">
          <img className="photo" src={childPhoto} alt={t.about.thenAlt} />
          <figcaption>{t.about.then}</figcaption>
        </figure>
      )}
    </div>
  );
}

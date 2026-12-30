import { childPhoto, photo } from "../../data/about";
import { useLang } from "../../i18n/context";

/* Grosses Foto von heute; ohne "single" zusätzlich klein das Kinderfoto */
export default function Portraits({ single = false }) {
  const { t } = useLang();
  if (!photo) return null;

  return (
    <div className="then-now">
      <figure>
        <img className="photo" src={photo} alt="Noemi Jael Lüthi" />
        {!single && <figcaption>{t.about.now}</figcaption>}
      </figure>
      {!single && childPhoto && (
        <figure className="then">
          <img className="photo" src={childPhoto} alt={t.about.thenAlt} />
          <figcaption>{t.about.then}</figcaption>
        </figure>
      )}
    </div>
  );
}

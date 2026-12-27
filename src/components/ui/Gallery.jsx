import CircularCarousel from "../../effects/CircularCarousel";
import { useLang } from "../../i18n/context";

export default function Gallery({ items }) {
  const { t } = useLang();

  if (!items.length) return <p className="empty">{t.gallery.soon}</p>;

  if (items.length < 4) {
    return (
      <div className="grid">
        {items.map((i) => (
          <img key={i.src} src={i.src} alt={i.title} loading="lazy" style={{ width: "100%", borderRadius: 16 }} />
        ))}
      </div>
    );
  }

  return (
    <div className="gallery">
      <CircularCarousel
        items={items.map((i) => ({ ...i, alt: i.title }))}
        preset="cylinder"
        intro="rise"
        cardWidth={220}
        aspectRatio={1}
        speed={10}
        fadeColor="var(--bg)"
        cornerRadius={10}
        captions
      />
    </div>
  );
}

import { Link } from "react-router-dom";
import SocialLinks from "../ui/SocialLinks";
import { useLang } from "../../i18n/context";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <strong>Noemi Lüthi</strong>
          <small>© {new Date().getFullYear()} · {t.hero.role}</small>
        </div>
        <SocialLinks />
        <Link to="/impressum">{t.footer.imprint}</Link>
      </div>
    </footer>
  );
}

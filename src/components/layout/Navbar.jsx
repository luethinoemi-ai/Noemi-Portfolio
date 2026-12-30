import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaBars, FaMoon, FaSun, FaTimes } from "react-icons/fa";

import { languages, useLang } from "../../i18n/context";
import { useTheme } from "../../theme/context";

import "./Navbar.css";

const routes = [
  { to: "/", key: "home" },
  { to: "/about", key: "about" },
  { to: "/motorcycle", key: "motorcycle" },
  { to: "/drawings", key: "drawings" },
  { to: "/projects", key: "projects" },
  { to: "/world", key: "world" },
  { to: "/contact", key: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const { lang, setLang, t } = useLang();
  const { theme, toggle } = useTheme();

  const close = () => setOpen(false);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const themeLabel = theme === "dark" ? t.nav.toLight : t.nav.toDark;

  const logoSrc = `${import.meta.env.BASE_URL}images/noemi-logo-${
    theme === "light" ? "light" : "dark"
  }.png`;

  return (
    <header className="navbar">
      <div className="navbar-inner">
        {/* Personal logo */}
        <Link
          to="/"
          className="logo"
          onClick={close}
          aria-label="Noemi Lüthi - Home"
        >
          <img
            src={logoSrc}
            alt=""
            className="navbar-logo"
            width="46"
            height="46"
          />
        </Link>

        {/* Sichtbare Links am Computer */}
        <nav className="navlinks" aria-label="Main navigation">
          {routes.map(({ to, key }) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={close}>
              {t.nav[key]}
            </NavLink>
          ))}
        </nav>

        {/* Navigation tools */}
        <div className="tools">
          {/* Language selector */}
          <div className="lang" role="group" aria-label={t.nav.language}>
            {languages.map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={code === lang}
                onClick={() => setLang(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Theme toggle */}
          <button
            type="button"
            className="icon-btn"
            onClick={toggle}
            aria-label={themeLabel}
            title={themeLabel}
          >
            {theme === "dark" ? (
              <FaSun aria-hidden="true" />
            ) : (
              <FaMoon aria-hidden="true" />
            )}
          </button>

          {/* Menu toggle */}
          <button
            type="button"
            className="icon-btn burger"
            onClick={() => setOpen((previous) => !previous)}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="menu"
          >
            {open ? (
              <FaTimes aria-hidden="true" />
            ) : (
              <FaBars aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Backdrop */}
      {open && <div className="backdrop" onClick={close} aria-hidden="true" />}

      {/* Navigation menu */}
      <nav
        id="menu"
        className={`menu ${open ? "open" : ""}`}
        aria-label="Main navigation"
        aria-hidden={!open}
      >
        <ul>
          {routes.map(({ to, key }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === "/"}
                onClick={close}
                tabIndex={open ? 0 : -1}
              >
                {t.nav[key]}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

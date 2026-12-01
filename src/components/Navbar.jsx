import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

import { LANGUAGES, useLang } from "../i18n/LanguageContext";
import { useTheme } from "../theme/useTheme";

const links = [
  { href: "#services", label: { en: "Services", ms: "Perkhidmatan" } },
  { href: "#work", label: { en: "Work", ms: "Hasil kerja" } },
  { href: "#approach", label: { en: "Approach", ms: "Pendekatan" } },
  { href: "#about", label: { en: "About", ms: "Tentang" } },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, t } = useLang();
  const { theme, toggleTheme } = useTheme();

  const closeMenu = () => setMenuOpen(false);

  const themeLabel =
    theme === "dark"
      ? t({ en: "Switch to light mode", ms: "Tukar ke mod cerah" })
      : t({ en: "Switch to dark mode", ms: "Tukar ke mod gelap" });

  return (
    <header className="site-header">
      <nav className="nav">
        <a href="#home" className="brand" onClick={closeMenu}>
          Nasrul Hakimi
        </a>

        <div
          className={`nav-links ${menuOpen ? "is-open" : ""}`}
          id="nav-links"
        >
          {links.map((link) => (
            <a href={link.href} key={link.href} onClick={closeMenu}>
              {t(link.label)}
            </a>
          ))}

          <a
            href="#contact"
            className="nav-links-cta"
            onClick={closeMenu}
          >
            {t({ en: "Start a project", ms: "Mulakan projek" })}
          </a>
        </div>

        <div className="nav-tools">
          <div
            className="lang-switch"
            role="group"
            aria-label={t({ en: "Language", ms: "Bahasa" })}
          >
            {LANGUAGES.map((language) => (
              <button
                type="button"
                key={language.code}
                className={lang === language.code ? "is-active" : ""}
                aria-pressed={lang === language.code}
                aria-label={language.name}
                onClick={() => setLang(language.code)}
              >
                {language.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="icon-button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
          >
            {theme === "dark" ? (
              <Sun size={17} strokeWidth={1.8} />
            ) : (
              <Moon size={17} strokeWidth={1.8} />
            )}
          </button>

          <a href="#contact" className="nav-cta">
            {t({ en: "Let's talk", ms: "Hubungi kami" })}
          </a>

          <button
            type="button"
            className="icon-button menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={
              menuOpen
                ? t({ en: "Close menu", ms: "Tutup menu" })
                : t({ en: "Open menu", ms: "Buka menu" })
            }
            aria-expanded={menuOpen}
            aria-controls="nav-links"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

import { ArrowUp } from "lucide-react";

import { categories } from "../data/services";
import { useLang } from "../i18n/LanguageContext";
import {
  CONTACT_EMAIL,
  emailLink,
  telegramLink,
  whatsappLink,
} from "../config/contact";

const navLinks = [
  { href: "#services", label: { en: "Services", ms: "Perkhidmatan" } },
  { href: "#work", label: { en: "Work", ms: "Hasil kerja" } },
  { href: "#approach", label: { en: "Approach", ms: "Pendekatan" } },
  { href: "#about", label: { en: "About", ms: "Tentang" } },
  { href: "#contact", label: { en: "Start a project", ms: "Mulakan projek" } },
];

function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  const contactLinks = [
    {
      label: "WhatsApp",
      href: whatsappLink(
        t({
          en: "Hi Nasrul, I'd like to ask about a project.",
          ms: "Hai Nasrul, saya ingin bertanya tentang satu projek.",
        })
      ),
      external: true,
    },
    { label: "Telegram", href: telegramLink(), external: true },
    {
      label: CONTACT_EMAIL,
      href: emailLink(t({ en: "Project enquiry", ms: "Pertanyaan projek" })),
    },
  ];

  return (
    <footer className="band footer">
      <div className="frame footer-top">
        <div className="footer-brand">
          <a href="#home" className="footer-wordmark">
            Nasrul Hakimi
          </a>
          <p>
            {t({
              en: "Websites, AI automation, custom software and AI coaching, from Malaysia.",
              ms: "Laman web, automasi AI, perisian tersuai dan bimbingan AI, dari Malaysia.",
            })}
          </p>
        </div>

        <nav
          className="footer-columns"
          aria-label={t({ en: "Footer", ms: "Pengaki" })}
        >
          <div className="footer-column">
            <h3>{t({ en: "Explore", ms: "Teroka" })}</h3>
            {navLinks.map((link) => (
              <a href={link.href} key={link.href}>
                {t(link.label)}
              </a>
            ))}
          </div>

          <div className="footer-column">
            <h3>{t({ en: "Services", ms: "Perkhidmatan" })}</h3>
            {categories.map((category) => (
              <a href="#services" key={category.id}>
                {t(category.tab)}
              </a>
            ))}
          </div>

          <div className="footer-column">
            <h3>{t({ en: "Contact", ms: "Hubungi" })}</h3>
            {contactLinks.map((link) => (
              <a
                href={link.href}
                key={link.label}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="footer-contact"
              >
                {link.label}
              </a>
            ))}
            <span className="footer-muted">
              {t({ en: "Based in Malaysia", ms: "Berpangkalan di Malaysia" })}
            </span>
          </div>
        </nav>
      </div>

      <div className="frame footer-bottom">
        <span>
          © {year} Nasrul Hakimi.{" "}
          {t({
            en: "All rights reserved.",
            ms: "Hak cipta terpelihara.",
          })}
        </span>

        <a href="#home" className="footer-top-link">
          {t({ en: "Back to top", ms: "Kembali ke atas" })}
          <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  );
}

export default Footer;

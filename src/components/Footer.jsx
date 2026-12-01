import { ArrowUp, ArrowUpRight } from "lucide-react";

import { categories } from "../data/services";
import {
  CONTACT_EMAIL,
  emailLink,
  telegramLink,
  whatsappLink,
} from "../config/contact";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Approach", href: "#approach" },
  { label: "About", href: "#about" },
  { label: "Start a project", href: "#contact" },
];

const contactLinks = [
  {
    label: "WhatsApp",
    href: whatsappLink("Hi Nasrul, I'd like to ask about a project."),
    external: true,
  },
  {
    label: "Telegram",
    href: telegramLink(),
    external: true,
  },
  {
    label: CONTACT_EMAIL,
    href: emailLink("Project enquiry"),
  },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <a href="#home" className="brand">
              NH<span>.</span>
            </a>

            <p>
              Websites, AI automation and custom software
              for businesses ready for what's next.
            </p>

            <a href="#contact" className="footer-cta">
              Start a project
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* Link columns */}
          <nav
            className="footer-columns"
            aria-label="Footer"
          >
            <div className="footer-column">
              <span className="footer-heading">Explore</span>
              {navLinks.map((link) => (
                <a href={link.href} key={link.href}>
                  {link.label}
                </a>
              ))}
            </div>

            <div className="footer-column">
              <span className="footer-heading">Services</span>
              {categories.map((category) => (
                <a href="#services" key={category.id}>
                  {toTitleCase(category.label)}
                </a>
              ))}
            </div>

            <div className="footer-column">
              <span className="footer-heading">Contact</span>
              {contactLinks.map((link) => (
                <a
                  href={link.href}
                  key={link.label}
                  target={link.external ? "_blank" : undefined}
                  rel={
                    link.external
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="footer-contact-link"
                >
                  {link.label}
                </a>
              ))}
              <span className="footer-location">
                Based in Malaysia
              </span>
            </div>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} Nasrul Hakimi. All rights reserved.
          </span>

          <a href="#home" className="footer-top-link">
            Back to top
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}

// "AI & BUSINESS AUTOMATION" -> "AI & Business Automation"
function toTitleCase(label) {
  return label
    .toLowerCase()
    .split(" ")
    .map((word) =>
      word === "ai"
        ? "AI"
        : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");
}

export default Footer;

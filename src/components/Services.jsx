import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";

import { categories } from "../data/services";
import { useLang } from "../i18n/LanguageContext";

const formatRM = (amount) =>
  `RM ${amount.toLocaleString("en-MY")}`;

function Services({ onRequestService }) {
  const [activeId, setActiveId] = useState("web");
  const { t } = useLang();

  const active = categories.find(
    (category) => category.id === activeId
  );

  return (
    <section className="band" id="services">
      <div className="frame">
        <header className="section-head">
          <h2>
            {t({
              en: "What I can build for you",
              ms: "Apa yang boleh saya bina untuk anda",
            })}
          </h2>

          <p>
            {t({
              en: "Clear starting prices for common projects, custom quotes for the rest, and 1:1 coaching if you'd rather build it yourself.",
              ms: "Harga permulaan yang jelas untuk projek biasa, sebut harga khas untuk yang lain, dan bimbingan 1:1 jika anda mahu membinanya sendiri.",
            })}
          </p>
        </header>

        {/* Category switcher */}
        <div
          className="segmented"
          role="tablist"
          aria-label={t({
            en: "Service categories",
            ms: "Kategori perkhidmatan",
          })}
        >
          {categories.map((category) => {
            const Icon = category.icon;
            const selected = activeId === category.id;

            return (
              <button
                className={`segmented-option ${
                  selected ? "is-active" : ""
                }`}
                type="button"
                role="tab"
                id={`service-tab-${category.id}`}
                aria-selected={selected}
                aria-controls="service-panel"
                key={category.id}
                onClick={() => setActiveId(category.id)}
              >
                <Icon size={16} strokeWidth={1.8} />
                <span>{t(category.tab)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active category */}
      <div
        className="frame service-panel"
        id="service-panel"
        role="tabpanel"
        aria-labelledby={`service-tab-${active.id}`}
        key={active.id}
      >
        <div className="service-intro">
          <h3>{t(active.title)}</h3>
          <p>{t(active.description)}</p>
        </div>

        <div className="service-grid">
          {active.services.map((service) => (
            <article className="service" key={service.title.en}>
              <h4>{t(service.title)}</h4>

              <p className="service-description">
                {t(service.description)}
              </p>

              {service.includes && (
                <ul className="service-includes">
                  {service.includes.map((item) => (
                    <li key={item.en}>
                      <Check size={14} strokeWidth={2.2} />
                      <span>{t(item)}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="service-foot">
                {service.price ? (
                  <p className="price">
                    <span className="price-label">
                      {service.priceLabel
                        ? t(service.priceLabel)
                        : t({ en: "Starting from", ms: "Bermula dari" })}
                    </span>
                    <span className="price-value">
                      {formatRM(service.price)}
                    </span>
                  </p>
                ) : (
                  <p className="price is-quote">
                    <span className="price-label">
                      {t({
                        en: "Tailored pricing",
                        ms: "Harga disesuaikan",
                      })}
                    </span>
                    <span className="price-value">
                      {t({
                        en: "Quoted per project",
                        ms: "Sebut harga ikut projek",
                      })}
                    </span>
                  </p>
                )}

                <a
                  href="#contact"
                  className="text-link"
                  onClick={() => onRequestService(service.title.en)}
                >
                  {service.cta
                    ? t(service.cta)
                    : service.price
                    ? t({
                        en: "Discuss this service",
                        ms: "Bincang perkhidmatan ini",
                      })
                    : t({
                        en: "Request a quote",
                        ms: "Minta sebut harga",
                      })}
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="service-tools">
          <p>
            {active.techTitle
              ? t(active.techTitle)
              : t({
                  en: "Tools we build with",
                  ms: "Alatan yang kami gunakan",
                })}
          </p>

          <ul>
            {active.tech.map((technology) => (
              <li key={technology.name}>
                {technology.logo ? (
                  <img src={technology.logo} alt="" loading="lazy" />
                ) : (
                  <span className="tool-monogram" aria-hidden="true">
                    {technology.name.charAt(0)}
                  </span>
                )}
                {technology.name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="frame">
        <p className="fine-print">
          {t({
            en: "Prices are in Malaysian Ringgit (RM). Development prices are starting rates and depend on scope; coaching prices are fixed per package.",
            ms: "Harga dalam Ringgit Malaysia (RM). Harga pembangunan ialah harga permulaan dan bergantung pada skop; harga bimbingan adalah tetap bagi setiap pakej.",
          })}
        </p>
      </div>
    </section>
  );
}

export default Services;

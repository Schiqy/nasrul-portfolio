
import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { categories } from "../data/services";


const formatRM = (amount) =>
  `RM ${amount.toLocaleString("en-MY")}`;

function Services({ onRequestService }) {
  const [activeId, setActiveId] = useState("web");

  const active = categories.find(
    (category) => category.id === activeId
  );

  const ActiveIcon = active.icon;

  return (
    <section
      className="services-section section-container"
      id="services"
    >
      <div className="section-heading">
        <span className="section-eyebrow">
          01 / WHAT WE DO
        </span>

        <div className="section-heading-content">
          <h2>
            Digital solutions.
            <span> Built for what is next.</span>
          </h2>

          <p>
            From your first website to intelligent automation
            and custom software, we help turn business
            challenges into practical technology.
          </p>
        </div>
      </div>

      {/* Service category switcher */}
      <div
        className="services-switcher"
        role="tablist"
        aria-label="Service categories"
      >
        {categories.map((category) => {
          const Icon = category.icon;
          const selected = activeId === category.id;

          return (
            <button
              className={`service-tab ${
                selected ? "active" : ""
              }`}
              type="button"
              role="tab"
              id={`service-tab-${category.id}`}
              aria-selected={selected}
              aria-controls="service-category-panel"
              key={category.id}
              onClick={() => setActiveId(category.id)}
            >
              <Icon size={17} strokeWidth={1.7} />
              <span>{category.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active service category */}
      <div
        className="service-category-panel"
        id="service-category-panel"
        role="tabpanel"
        aria-labelledby={`service-tab-${active.id}`}
        key={active.id}
      >
        <div className="service-category-intro">
          <div className="service-category-copy">
            <span className="service-label">
              {active.number} / {active.label}
            </span>

            <h3>{active.title}</h3>

            <p>{active.description}</p>
          </div>

          <div
            className="service-category-icon"
            aria-hidden="true"
          >
            <ActiveIcon size={30} strokeWidth={1.4} />
          </div>
        </div>

        {/* Individual services */}
        <div className="service-offerings">
          {active.services.map((service, index) => (
            <article
              className="service-offering-card"
              key={service.title}
            >
              <span className="service-offering-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h4>{service.title}</h4>

              <p>{service.description}</p>

              {service.includes && (
                <ul className="service-includes">
                  {service.includes.map((item) => (
                    <li key={item}>
                      <Check size={13} strokeWidth={2} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="service-offering-footer">
                {service.price ? (
                  <div className="service-price">
                    <span className="service-price-label">
                      {service.priceLabel ?? "Starting from"}
                    </span>
                    <span className="service-price-value">
                      {formatRM(service.price)}
                    </span>
                  </div>
                ) : (
                  <div className="service-price service-price-quote">
                    <span className="service-price-label">
                      Tailored pricing
                    </span>
                    <span className="service-price-value">
                      Quoted per project
                    </span>
                  </div>
                )}

                <a
                  href="#contact"
                  className="service-link"
                  onClick={() => onRequestService(service.title)}
                >
                  {service.cta ??
                    (service.price
                      ? "Discuss this service"
                      : "Request a quote")}
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Technology stack */}
        <div className="service-tech-stack">
          <div className="service-tech-heading">
            <div>
              <span className="service-label">
                THE TECHNOLOGY
              </span>

              <h4>
                {active.techTitle ?? "Tools behind the solution"}
              </h4>
            </div>

            <span className="service-tech-note">
              {active.techNote ?? "Selected to fit each project"}
            </span>
          </div>

          <div className="service-tech-list">
            {active.tech.map((technology) => (
              <div
                className="service-tech-item"
                key={technology.name}
              >
                {technology.logo ? (
                  <img
                    src={technology.logo}
                    alt=""
                    loading="lazy"
                  />
                ) : (
                  <span
                    className="service-tech-monogram"
                    aria-hidden="true"
                  >
                    {technology.name.charAt(0)}
                  </span>
                )}

                <span>{technology.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="service-stack-disclaimer">
        Technology choices vary depending on project
        requirements, integrations and scalability needs.
        Prices are in Malaysian Ringgit (RM). Development
        prices are starting rates and depend on scope;
        coaching prices are fixed per package.
      </p>
    </section>
  );
}

export default Services;

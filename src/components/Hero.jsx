import { ArrowRight, BellRing, Bot } from "lucide-react";

import { useLang } from "../i18n/LanguageContext";

// The hero shows the kind of system we build: a WhatsApp enquiry
// travelling through an AI agent into a sheet and on to the team.
const steps = [
  {
    logo: "https://cdn.simpleicons.org/whatsapp/25D366",
    title: { en: "New enquiry", ms: "Pertanyaan baharu" },
    detail: {
      en: "“Hi, how much for a website?”",
      ms: "“Hai, berapa harga laman web?”",
    },
  },
  {
    icon: Bot,
    title: { en: "AI agent replies", ms: "Ejen AI membalas" },
    detail: {
      en: "Asks for budget and timeline",
      ms: "Bertanya bajet dan tempoh",
    },
  },
  {
    logo: "https://cdn.simpleicons.org/googlesheets/34A853",
    title: { en: "Lead saved", ms: "Prospek disimpan" },
    detail: {
      en: "Name, service, budget",
      ms: "Nama, perkhidmatan, bajet",
    },
  },
  {
    icon: BellRing,
    title: { en: "Team notified", ms: "Pasukan dimaklumkan" },
    detail: {
      en: "Assigned to sales in 38s",
      ms: "Diserahkan kepada jualan dalam 38s",
    },
  },
];

function Hero() {
  const { t } = useLang();

  return (
    <section className="band hero" id="home">
      <div className="frame hero-frame">
        <div className="hero-copy">
          <h1>
            {t({
              en: "Software that takes work off your plate.",
              ms: "Perisian yang meringankan kerja anda.",
            })}
          </h1>

          <p className="hero-lede">
            {t({
              en: "I'm Nasrul Hakimi, a software engineer in Malaysia. I build websites, AI automations and custom tools for growing businesses, and coach people who want to build their own.",
              ms: "Saya Nasrul Hakimi, jurutera perisian di Malaysia. Saya membina laman web, automasi AI dan alatan tersuai untuk perniagaan yang sedang berkembang, serta membimbing mereka yang mahu membinanya sendiri.",
            })}
          </p>

          <div className="hero-actions">
            <a href="#contact" className="button button-primary">
              {t({ en: "Start a project", ms: "Mulakan projek" })}
              <span className="button-icon" aria-hidden="true">
                <ArrowRight size={15} strokeWidth={2} />
              </span>
            </a>

            <a href="#services" className="button button-ghost">
              {t({ en: "See services", ms: "Lihat perkhidmatan" })}
            </a>
          </div>

          <p className="hero-note">
            {t({
              en: "Replies within 1 business day, in English or Bahasa Melayu.",
              ms: "Balasan dalam 1 hari bekerja, dalam Bahasa Melayu atau English.",
            })}
          </p>
        </div>

        {/* Live workflow diagram */}
        <figure className="flow">
          <div className="flow-glow" aria-hidden="true" />

          <div className="flow-window">
            <figcaption className="flow-bar">
              <span>
                {t({
                  en: "Lead capture workflow",
                  ms: "Aliran kerja pengumpulan prospek",
                })}
              </span>

              <span className="flow-status">
                <span className="flow-status-dot" />
                {t({ en: "Running", ms: "Sedang berjalan" })}
              </span>
            </figcaption>

            <div className="flow-body">
              <span className="flow-track" aria-hidden="true">
                <span className="flow-pulse" />
              </span>

              <ol className="flow-steps">
                {steps.map((step, index) => {
                  const Icon = step.icon;

                  return (
                    <li
                      className="flow-step"
                      key={step.title.en}
                      style={{ "--step": index }}
                    >
                      <span className="flow-step-icon">
                        {Icon ? (
                          <Icon size={18} strokeWidth={1.7} />
                        ) : (
                          <img src={step.logo} alt="" />
                        )}
                      </span>

                      <span className="flow-step-text">
                        <strong>{t(step.title)}</strong>
                        <span>{t(step.detail)}</span>
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}

export default Hero;

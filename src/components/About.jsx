import {
  ArrowUpRight,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
} from "lucide-react";

import { useLang } from "../i18n/LanguageContext";

const focusAreas = [
  {
    icon: Code2,
    title: { en: "Software engineering", ms: "Kejuruteraan perisian" },
    description: {
      en: "Application development, programming and system design.",
      ms: "Pembangunan aplikasi, pengaturcaraan dan reka bentuk sistem.",
    },
  },
  {
    icon: BrainCircuit,
    title: { en: "AI and automation", ms: "AI dan automasi" },
    description: {
      en: "AI-powered workflows, agents and integrations.",
      ms: "Aliran kerja berkuasa AI, ejen dan integrasi.",
    },
  },
  {
    icon: Cloud,
    title: { en: "Cloud and integration", ms: "Awan dan integrasi" },
    description: {
      en: "Cloud services, APIs and connected applications.",
      ms: "Perkhidmatan awan, API dan aplikasi bersambung.",
    },
  },
  {
    icon: Database,
    title: { en: "Data and systems", ms: "Data dan sistem" },
    description: {
      en: "Data processing, databases and information workflows.",
      ms: "Pemprosesan data, pangkalan data dan aliran maklumat.",
    },
  },
];

function About() {
  const { t } = useLang();

  return (
    <section className="band" id="about">
      <div className="frame about">
        <div className="about-portrait" aria-hidden="true">
          <span>NH</span>
        </div>

        <div className="about-text">
          <h2>
            {t({
              en: "Hello, I'm Nasrul Hakimi.",
              ms: "Hai, saya Nasrul Hakimi.",
            })}
          </h2>

          <p>
            {t({
              en: "I'm a software engineer who likes building practical technology that solves real problems.",
              ms: "Saya seorang jurutera perisian yang gemar membina teknologi praktikal untuk menyelesaikan masalah sebenar.",
            })}
          </p>

          <p>
            {t({
              en: "My engineering work has covered application development, cloud technologies, APIs and data platforms. I now use that foundation to build AI automation and business software.",
              ms: "Pengalaman kejuruteraan saya merangkumi pembangunan aplikasi, teknologi awan, API dan platform data. Kini saya menggunakan asas itu untuk membina automasi AI dan perisian perniagaan.",
            })}
          </p>

          <p>
            {t({
              en: "Good technology should be useful, reliable and thoughtfully made. My goal is to make everyday business work simpler.",
              ms: "Teknologi yang baik perlu berguna, boleh dipercayai dan dibina dengan teliti. Matlamat saya adalah untuk memudahkan kerja harian perniagaan.",
            })}
          </p>

          <a href="#contact" className="text-link">
            {t({ en: "Get in touch", ms: "Hubungi saya" })}
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      <ul className="frame focus-grid">
        {focusAreas.map((area) => {
          const Icon = area.icon;

          return (
            <li className="focus" key={area.title.en}>
              <Icon size={20} strokeWidth={1.6} />
              <h3>{t(area.title)}</h3>
              <p>{t(area.description)}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default About;

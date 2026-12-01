import { ArrowUpRight } from "lucide-react";

import { projects } from "../data/projects";
import { useLang } from "../i18n/LanguageContext";

function Work() {
  const { t } = useLang();

  return (
    <section className="band" id="work">
      <div className="frame">
        <header className="section-head">
          <h2>
            {t({
              en: "Selected work",
              ms: "Hasil kerja terpilih",
            })}
          </h2>

          <p>
            {t({
              en: "How we've helped businesses save time, win more customers and run with less friction.",
              ms: "Bagaimana kami membantu perniagaan menjimatkan masa, mendapat lebih ramai pelanggan dan beroperasi dengan lebih lancar.",
            })}
          </p>
        </header>
      </div>

      <div className="frame work-list">
        {projects.map((project) => {
          const Icon = project.icon;

          return (
            <article className="case" key={project.id}>
              <div className="case-visual">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={t(project.title)}
                    loading="lazy"
                  />
                ) : (
                  Icon && (
                    <span className="case-icon" aria-hidden="true">
                      <Icon size={28} strokeWidth={1.4} />
                    </span>
                  )
                )}

                {project.example && (
                  <span className="example-badge">
                    {t({ en: "Example", ms: "Contoh" })}
                  </span>
                )}
              </div>

              <div className="case-body">
                <p className="case-meta">
                  {t(project.category)}
                  <span aria-hidden="true">/</span>
                  {t(project.client)}
                </p>

                <h3>{t(project.title)}</h3>

                <dl className="case-story">
                  <div>
                    <dt>{t({ en: "Challenge", ms: "Cabaran" })}</dt>
                    <dd>{t(project.challenge)}</dd>
                  </div>
                  <div>
                    <dt>{t({ en: "Solution", ms: "Penyelesaian" })}</dt>
                    <dd>{t(project.solution)}</dd>
                  </div>
                </dl>

                <ul className="case-results">
                  {project.results.map((result) => (
                    <li key={result.label.en}>
                      <strong>{result.value}</strong>
                      <span>{t(result.label)}</span>
                    </li>
                  ))}
                </ul>

                <div className="case-foot">
                  <ul className="tags">
                    {project.tech.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>

                  {project.link && (
                    <a
                      href={project.link}
                      className="text-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t({ en: "View project", ms: "Lihat projek" })}
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Work;

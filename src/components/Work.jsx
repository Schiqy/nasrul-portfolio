import { ArrowUpRight } from "lucide-react";

import { projects } from "../data/projects";

function Work() {
  return (
    <section
      className="work-section section-container"
      id="work"
    >
      <div className="section-heading">
        <span className="section-eyebrow">
          02 / SELECTED WORK
        </span>

        <div className="section-heading-content">
          <h2>
            Real problems.
            <span> Practical results.</span>
          </h2>

          <p>
            A look at how we've helped businesses save time,
            win more customers and run their operations with
            less friction.
          </p>
        </div>
      </div>

      <div className="work-list">
        {projects.map((project, index) => {
          const Icon = project.icon;

          return (
            <article className="work-card" key={project.id}>
              {/* Visual */}
              <div className="work-visual">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                  />
                ) : (
                  <div
                    className="work-visual-placeholder"
                    aria-hidden="true"
                  >
                    <span className="work-visual-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {Icon && (
                      <span className="work-visual-icon">
                        <Icon size={30} strokeWidth={1.4} />
                      </span>
                    )}
                    <span className="work-visual-category">
                      {project.category}
                    </span>
                  </div>
                )}

                {project.example && (
                  <span className="work-example-badge">
                    Example
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="work-content">
                <span className="service-label">
                  {project.category.toUpperCase()}
                </span>

                <h3>{project.title}</h3>
                <p className="work-client">{project.client}</p>

                <div className="work-story">
                  <div>
                    <span className="work-story-label">
                      Challenge
                    </span>
                    <p>{project.challenge}</p>
                  </div>

                  <div>
                    <span className="work-story-label">
                      Solution
                    </span>
                    <p>{project.solution}</p>
                  </div>
                </div>

                <div className="work-results">
                  {project.results.map((result) => (
                    <div
                      className="work-result"
                      key={result.label}
                    >
                      <strong>{result.value}</strong>
                      <span>{result.label}</span>
                    </div>
                  ))}
                </div>

                <div className="work-footer">
                  <ul className="work-tech">
                    {project.tech.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>

                  {project.link && (
                    <a
                      href={project.link}
                      className="service-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View project
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="work-cta">
        <p>Have a similar challenge in your business?</p>

        <a href="#contact" className="button-primary">
          Start a project
          <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}

export default Work;

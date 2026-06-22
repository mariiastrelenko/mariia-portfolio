import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";

function Section({ title, children }) {
  return (
    <section className="project-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function BulletList({ items }) {
  if (!items) return null;

  return (
    <ul className="project-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ProjectPage() {
  const { slug } = useParams();

  const project = projects.find((project) => project.slug === slug);

  if (!project) {
    return (
      <main className="page">
        <section className="project-detail">
          <div className="container">
            <Link className="back-link" to="/">
              ← Back to home
            </Link>
            <h1>Project not found</h1>
            <p>This project page does not exist yet.</p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="page">
      <section className="project-detail">
        <div className="container project-layout">
          <Link className="back-link" to="/">
            ← Back to home
          </Link>

          <p className="eyebrow-small">Portfolio Project</p>
          <h1>{project.title}</h1>

          {project.meta && (
            <div className="project-meta">
              {project.meta.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          )}

          <p className="project-lead">{project.description}</p>

          <div className="tags">
            {project.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>

          {project.visual && (
            <div className="project-visual">
              {project.visual.image ? (
                <img
                  src={project.visual.image}
                  alt={project.visual.imageAlt}
                  className="project-visual-image"
                />
              ) : (
                <div className="visual-content">
                  <p>{project.visual.label}</p>
                  <h2>{project.title}</h2>
                  <span>{project.visual.description}</span>
                </div>
              )}
            </div>
          )}

          {project.highlights && (
            <section className="quick-highlights">
              <h2>Quick Highlights</h2>

              <div className="highlight-grid">
                {project.highlights.map((highlight) => (
                  <div className="highlight-card" key={highlight.title}>
                    <p className="highlight-label">{highlight.label}</p>
                    <h3>{highlight.title}</h3>
                    <span>{highlight.text}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {project.materials && (
            <section className="project-materials">
                <h2>Project Materials</h2>

                <div className="materials-list">
                {project.materials.map((material) => (
                    <a
                    className="material-link"
                    href={material.href}
                    target="_blank"
                    rel="noreferrer"
                    key={material.label}
                    >
                    {material.label} →
                    </a>
                ))}
                </div>
            </section>
            )}

          {project.overview && (
            <Section title="Project Overview">
              <p>{project.overview}</p>
            </Section>
          )}

          {project.problem && (
            <Section title="Problem">
              <p>{project.problem}</p>
            </Section>
          )}

          {project.objective && (
            <Section title="Objective">
              <p>{project.objective}</p>
            </Section>
          )}

          {project.methodology && (
            <Section title="Methodology">
              <BulletList items={project.methodology} />
            </Section>
          )}

          {project.contribution && (
            <Section title="My Contribution">
              <BulletList items={project.contribution} />
            </Section>
          )}

          {project.results && (
            <Section title="Key Results">
              <BulletList items={project.results} />
            </Section>
          )}

          {project.value && (
            <Section title="Business and Research Value">
              <p>{project.value}</p>
            </Section>
          )}
        </div>
      </section>
    </main>
  );
}

export default ProjectPage;
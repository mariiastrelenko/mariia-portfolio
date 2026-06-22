import { Link, Route, Routes } from "react-router-dom";
import "./App.css";
import { projects } from "./data/projects";
import ProjectPage from "./pages/ProjectPage";

function HomePage() {
  return (
    <main className="page">
      <section className="hero">
        <div className="container">
          <p className="eyebrow">Data Analyst | Data Scientist</p>

          <h1>Mariia Strelenko</h1>

          <p className="hero-description">
            MSc in Data Science for Business graduate with experience in
            machine learning, business analytics, LLM evaluation, social media
            analytics, and optimization.
          </p>

          <div className="actions">
              <a className="btn primary" href="#projects">
                View Projects
              </a>

              <a className="btn" href="/files/Mariia_Strelenko_CV.pdf" target="_blank">
                Download CV
              </a>

              <a
                className="btn"
                href="https://www.linkedin.com/in/mariiastrelenko"
                target="_blank"
              >
                LinkedIn
              </a>

              <a
                className="btn"
                href="https://github.com/mariiastrelenko"
                target="_blank"
              >
                GitHub
              </a>
            </div>
        </div>
      </section>

      <section className="projects" id="projects">
        <div className="container">
          <div className="section-heading">
            <p>Portfolio</p>
            <h2>Featured Projects</h2>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="tags">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <Link className="project-link" to={project.link}>
                  View Project →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about">
        <div className="container about-grid">
          <div>
            <p className="eyebrow-small">About</p>
            <h2>Turning data into clear business insights.</h2>
          </div>

          <div className="about-text">
            <p>
              I am a Data Analyst and Data Scientist with an MSc in Data Science
              for Business from Ghent University. My work focuses on
              transforming complex data into structured analysis, predictive
              models, and clear recommendations.
            </p>

            <p>
              I have worked on projects involving machine learning, LLM
              benchmarking, social media analytics, sales forecasting, and
              optimization. I enjoy projects where technical analysis connects
              directly to business questions and decision-making.
            </p>
          </div>
        </div>
      </section>

      <section className="skills">
        <div className="container">
          <div className="section-heading">
            <p>Skills</p>
            <h2>Technical toolkit</h2>
          </div>

          <div className="skills-grid">
            <div className="skill-card">
              <h3>Data Analysis</h3>
              <p>Python, R, SQL, Pandas, tidyverse, data cleaning, EDA</p>
            </div>

            <div className="skill-card">
              <h3>Machine Learning</h3>
              <p>
                Regression, classification, Random Forest, Gradient Boosting,
                LightGBM, model evaluation
              </p>
            </div>

            <div className="skill-card">
              <h3>AI & NLP</h3>
              <p>
                LLM evaluation, prompt engineering, Text-to-SQL, sentiment
                analysis, topic modelling
              </p>
            </div>

            <div className="skill-card">
              <h3>Business Analytics</h3>
              <p>
                Data storytelling, reporting, business problem framing,
                stakeholder communication
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/projects/:slug" element={<ProjectPage />} />
    </Routes>
  );
}

export default App;
import React from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { BsGithub } from "react-icons/bs";
import { FiArrowLeft, FiArrowRight, FiExternalLink } from "react-icons/fi";
import { PROJECTS } from "../../data/portfolioData";

const TOC_SECTIONS = [
  { id: "overview", label: "1. Overview" },
  { id: "problem", label: "2. Problem Statement" },
  { id: "goals", label: "3. Goals & Requirements" },
  { id: "architecture", label: "4. System Architecture" },
  { id: "stack", label: "5. Technology Stack" },
  { id: "features", label: "6. Key Features" },
  { id: "implementation", label: "7. Implementation" },
  { id: "database", label: "8. Database / State Design" },
  { id: "challenges", label: "9. Engineering Challenges" },
  { id: "testing", label: "10. Testing & QA" },
  { id: "demo", label: "11. Visuals / Terminal" },
  { id: "links", label: "12–13. Repo & Deployment" },
];

function ProjectDetail() {
  const { slug } = useParams();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    return <Navigate to="/projects" replace />;
  }

  const project = PROJECTS[projectIndex];
  const prevProject = projectIndex > 0 ? PROJECTS[projectIndex - 1] : null;
  const nextProject =
    projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : null;

  return (
    <section className="eng-section eng-section-compact">
      <div className="eng-container">
        <div style={{ marginBottom: "24px" }}>
          <Link
            to="/projects"
            className="btn-eng btn-eng-ghost btn-eng-sm"
          >
            <FiArrowLeft size={14} aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>
        </div>

        <header
          style={{
            paddingBottom: "28px",
            marginBottom: "32px",
            borderBottom: "1px solid var(--border-subtle)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "10px",
              marginBottom: "12px",
            }}
          >
            <span className="project-num">CASE STUDY {project.number}</span>
            <span className="project-category-badge">{project.category}</span>
          </div>

          <h1
            style={{
              margin: "0 0 10px",
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
            }}
          >
            {project.title}
          </h1>

          <p
            style={{
              margin: "0 0 20px",
              maxWidth: "780px",
              fontSize: "1.02rem",
              color: "var(--text-secondary)",
            }}
          >
            {project.tagline}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-eng btn-eng-secondary btn-eng-sm"
              >
                <BsGithub size={15} aria-hidden="true" />
                <span>GitHub Repository</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-eng btn-eng-primary btn-eng-sm"
              >
                <FiExternalLink size={14} aria-hidden="true" />
                <span>Live Deployment</span>
              </a>
            )}
          </div>
        </header>

        <div className="case-study-layout">
          <aside className="case-toc" aria-label="Case study sections">
            <h2 className="case-toc-title">On This Page</h2>
            <ul className="case-toc-list">
              {TOC_SECTIONS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </aside>

          <div>
            <section id="overview" className="case-section-block">
              <h2>1. Project Overview</h2>
              <p>{project.overview}</p>
            </section>

            <section id="problem" className="case-section-block">
              <h2>2. Problem Statement</h2>
              <p>{project.problemStatement}</p>
            </section>

            <section id="goals" className="case-section-block">
              <h2>3. Goals and Requirements</h2>
              <ul className="case-list">
                {project.goals.map((goal) => (
                  <li key={goal}>{goal}</li>
                ))}
              </ul>
            </section>

            <section id="architecture" className="case-section-block">
              <h2>4. System Architecture</h2>
              <p>{project.architecture.summary}</p>
              <div className="arch-diagram-grid">
                {project.architecture.nodes.map((node) => (
                  <div key={node.name} className="arch-node">
                    <span className="arch-node-layer">{node.layer}</span>
                    <span className="arch-node-name">{node.name}</span>
                    <span className="arch-node-detail">{node.detail}</span>
                  </div>
                ))}
              </div>
              <ul className="case-list">
                {project.architecture.flows.map((flow) => (
                  <li key={flow}>{flow}</li>
                ))}
              </ul>
            </section>

            <section id="stack" className="case-section-block">
              <h2>5. Technology Stack</h2>
              <div className="tech-pill-row" style={{ marginBottom: 0 }}>
                {project.techStack.map((tech) => (
                  <span key={tech} className="tech-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            <section id="features" className="case-section-block">
              <h2>6. Key Features</h2>
              <ul className="case-list">
                {project.keyFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>

            <section id="implementation" className="case-section-block">
              <h2>7. Technical Implementation</h2>
              <ul className="case-list">
                {project.implementation.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section id="database" className="case-section-block">
              <h2>8. Database &amp; State Design</h2>
              <p>
                <strong>Engine / Model:</strong> {project.databaseDesign.engine}
              </p>
              <p>{project.databaseDesign.notes}</p>
              <div className="schema-table-wrap">
                <table className="schema-table">
                  <thead>
                    <tr>
                      <th>Entity / Layer</th>
                      <th>Key Fields / Structure</th>
                      <th>Constraints / Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    {project.databaseDesign.tables.map((row) => (
                      <tr key={row.name}>
                        <td>{row.name}</td>
                        <td>{row.columns}</td>
                        <td>{row.constraints}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section id="challenges" className="case-section-block">
              <h2>9. Engineering Challenges</h2>
              <ul className="case-list">
                {project.challenges.map((challenge) => (
                  <li key={challenge}>{challenge}</li>
                ))}
              </ul>
            </section>

            <section id="testing" className="case-section-block">
              <h2>10. Testing and Quality Assurance</h2>
              <ul className="case-list">
                {project.testingQa.map((qa) => (
                  <li key={qa}>{qa}</li>
                ))}
              </ul>
            </section>

            <section id="demo" className="case-section-block">
              <h2>11. Screenshots &amp; Terminal Demonstrations</h2>
              {project.screenshot && (
                <div
                  className="project-thumb-wrap"
                  style={{ marginBottom: "18px" }}
                >
                  <img
                    src={project.screenshot}
                    alt={project.screenshotAlt || project.title}
                    style={{ maxHeight: "440px" }}
                  />
                </div>
              )}
              {project.terminalDemo && (
                <div className="terminal-block">
                  <div className="terminal-header">
                    <span>{project.terminalDemo.title}</span>
                    <span>terminal</span>
                  </div>
                  <pre className="terminal-body">
                    <span className="terminal-cmd">
                      $ {project.terminalDemo.command}
                    </span>
                    {"\n\n"}
                    {project.terminalDemo.output.join("\n")}
                  </pre>
                </div>
              )}
            </section>

            <section id="links" className="case-section-block">
              <h2>12. GitHub Repository &amp; 13. Live Deployment</h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                  gap: "14px",
                }}
              >
                <div className="arch-node">
                  <span className="arch-node-layer">GitHub Repository</span>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arch-node-name"
                    style={{ color: "var(--accent-light)", wordBreak: "break-all" }}
                  >
                    {project.githubUrl}
                  </a>
                  {project.githubNote && (
                    <span className="arch-node-detail">{project.githubNote}</span>
                  )}
                </div>

                <div className="arch-node">
                  <span className="arch-node-layer">Live Deployment</span>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="arch-node-name"
                      style={{ color: "var(--accent-light)", wordBreak: "break-all" }}
                    >
                      {project.liveUrl}
                    </a>
                  ) : (
                    <span className="arch-node-detail">
                      Not deployed publicly (CLI / infrastructure / local workflow).
                    </span>
                  )}
                </div>
              </div>
            </section>

            <nav
              aria-label="Case study pagination"
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                gap: "12px",
                paddingTop: "24px",
                borderTop: "1px solid var(--border-subtle)",
              }}
            >
              <div>
                {prevProject && (
                  <Link
                    to={`/projects/${prevProject.slug}`}
                    className="btn-eng btn-eng-secondary btn-eng-sm"
                  >
                    <FiArrowLeft size={14} aria-hidden="true" />
                    <span>{prevProject.shortTitle}</span>
                  </Link>
                )}
              </div>
              <div>
                {nextProject && (
                  <Link
                    to={`/projects/${nextProject.slug}`}
                    className="btn-eng btn-eng-secondary btn-eng-sm"
                  >
                    <span>{nextProject.shortTitle}</span>
                    <FiArrowRight size={14} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectDetail;

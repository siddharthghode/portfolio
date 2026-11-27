import React, { useState } from "react";
import { Link } from "react-router-dom";
import { BsGithub } from "react-icons/bs";
import { FiArrowRight, FiExternalLink, FiChevronDown, FiChevronUp } from "react-icons/fi";

function ProjectCard({ project, featured = false }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      className={`project-card-eng ${featured ? "featured-span" : ""}`}
      aria-labelledby={`project-title-${project.slug}`}
    >
      {!featured && project.screenshot && (
        <Link
          to={`/projects/${project.slug}`}
          className="project-card-banner"
          aria-label={`View ${project.title} case study`}
        >
          <img
            src={project.screenshot}
            alt={project.screenshotAlt || project.title}
            loading="lazy"
          />
        </Link>
      )}
      <div className="project-card-body">
        <div className="project-card-top">
          <span className="project-num">PROJECT {project.number}</span>
          <span className="project-category-badge">{project.category}</span>
        </div>

        <h3 id={`project-title-${project.slug}`} className="project-card-title">
          <Link to={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="project-card-summary">{project.summary}</p>

        <ul className="project-highlights" aria-label="Key capabilities">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="tech-pill-row" aria-label="Technologies used">
          {project.techStack.map((tech) => (
            <span key={tech} className="tech-pill">
              {tech}
            </span>
          ))}
        </div>

        {expanded && (
          <div
            style={{
              marginBottom: "18px",
              padding: "14px",
              background: "var(--bg-surface-elevated)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.72rem",
                color: "var(--accent-light)",
                marginBottom: "6px",
                textTransform: "uppercase",
              }}
            >
              Architecture Summary
            </div>
            <p
              style={{
                margin: "0 0 10px",
                fontSize: "0.84rem",
                color: "var(--text-secondary)",
              }}
            >
              {project.architecture.summary}
            </p>
            <ul
              style={{
                margin: 0,
                paddingLeft: "16px",
                fontSize: "0.82rem",
                color: "var(--text-secondary)",
                display: "flex",
                flexDirection: "column",
                gap: "4px",
              }}
            >
              {project.architecture.flows.map((flow) => (
                <li key={flow}>{flow}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="project-card-footer">
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            <Link
              to={`/projects/${project.slug}`}
              className="btn-eng btn-eng-primary btn-eng-sm"
            >
              <span>Read Case Study</span>
              <FiArrowRight size={14} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="btn-eng btn-eng-ghost btn-eng-sm"
              aria-expanded={expanded}
            >
              <span>{expanded ? "Hide Brief" : "Quick Architecture"}</span>
              {expanded ? (
                <FiChevronUp size={14} aria-hidden="true" />
              ) : (
                <FiChevronDown size={14} aria-hidden="true" />
              )}
            </button>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-eng btn-eng-secondary btn-eng-sm"
                aria-label={`${project.title} GitHub repository`}
              >
                <BsGithub size={14} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-eng btn-eng-secondary btn-eng-sm"
                aria-label={`${project.title} live deployment`}
              >
                <FiExternalLink size={14} aria-hidden="true" />
                <span>Live</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {featured && (
        <div className="project-card-media">
          {project.screenshot && (
            <div className="project-thumb-wrap">
              <img
                src={project.screenshot}
                alt={project.screenshotAlt || project.title}
                loading="lazy"
              />
            </div>
          )}
          {project.terminalDemo && (
            <div className="terminal-block">
              <div className="terminal-header">
                <span>{project.terminalDemo.title}</span>
                <span>bash</span>
              </div>
              <pre className="terminal-body">
                {project.terminalDemo.output.join("\n")}
              </pre>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export default ProjectCard;

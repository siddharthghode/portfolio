import React from "react";
import { Link } from "react-router-dom";
import DemoCredentialsBox from "./DemoCredentialsBox";

function ProjectCard({ project, featured = false, wide = false }) {
  if (featured) {
    return (
      <article
        aria-labelledby={`project-title-${project.slug}`}
        className="md:col-span-2 bg-surface-card rounded-lg border border-border-subtle p-5 lg:p-6 shadow-xs hover:border-border-strong transition-all"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-2 py-0.5 rounded bg-accent-tint text-primary font-mono text-[10px] font-semibold uppercase tracking-wider">
                {project.indexBadge || "Featured Architecture"}
              </span>
              <span className="font-mono text-xs text-text-muted">
                • {project.domainLabel || project.category}
              </span>
            </div>

            <h3
              id={`project-title-${project.slug}`}
              className="text-xl sm:text-2xl font-bold text-text-primary mb-2"
            >
              <Link
                to={`/projects/${project.slug}`}
                className="hover:text-primary transition-colors"
              >
                {project.title}
              </Link>
            </h3>

            <p className="font-mono text-xs text-primary mb-4 font-medium">
              {project.tagline}
            </p>

            <div className="p-3.5 rounded bg-surface-subtle border border-border-subtle w-full mb-4">
              <span className="font-mono text-[11px] font-semibold text-text-primary block mb-1">
                CHALLENGE &amp; EXECUTION:
              </span>
              <p className="text-xs text-text-muted leading-relaxed m-0">
                {project.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-6" aria-label="Technologies used">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded bg-surface-subtle border border-border-subtle font-mono text-[11px] text-text-primary"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-primary hover:text-accent-hover font-medium"
              >
                <span>Read Case Study</span>
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
              {project.githubUrl && (
                <>
                  <span className="text-border-strong">/</span>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-text-primary hover:text-primary font-medium"
                  >
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      code
                    </span>
                    <span>GitHub Repo</span>
                  </a>
                </>
              )}
              {project.liveUrl && (
                <>
                  <span className="text-border-strong">/</span>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-primary hover:text-accent-hover font-medium"
                  >
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      open_in_new
                    </span>
                    <span>Live Demo</span>
                  </a>
                </>
              )}
            </div>
            {project.demoCredentials && (
              <DemoCredentialsBox credentials={project.demoCredentials} compact />
            )}
          </div>

          {/* Terminal Preview / Benchmark snippet */}
          {project.terminalDemo && (
            <div className="lg:col-span-5 bg-surface-subtle rounded border border-border-subtle p-4 font-mono text-xs w-full">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-border-subtle text-[11px] text-text-muted">
                <span className="truncate pr-2">{project.terminalDemo.title}</span>
                <span className="text-[#10b981] font-semibold shrink-0">
                  PASS (173 tests)
                </span>
              </div>
              <div className="space-y-1.5 text-[11px] text-text-primary">
                <div className="text-text-muted break-all">
                  $ {project.terminalDemo.command}
                </div>
                {project.terminalDemo.output.map((line, i) => (
                  <div
                    key={i}
                    className={
                      line.includes("PASS") || line.includes("passed") || line.includes("84%")
                        ? "text-text-primary font-medium"
                        : "text-text-muted"
                    }
                  >
                    {line || "\u00A0"}
                  </div>
                ))}
                <div className="mt-3 p-2.5 rounded bg-white border border-border-subtle">
                  <div className="text-[10px] text-text-muted uppercase">
                    Coverage &amp; Security
                  </div>
                  <div className="flex justify-between items-center mt-1 text-[11px]">
                    <span>
                      Pytest: <strong className="text-text-primary">84% coverage</strong>
                    </span>
                    <span className="text-[#10b981] font-semibold">
                      Bandit: 0 issues
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </article>
    );
  }

  if (wide) {
    return (
      <article
        aria-labelledby={`project-title-${project.slug}`}
        className="md:col-span-2 bg-surface-card rounded-lg border border-border-subtle p-6 shadow-xs hover:border-border-strong transition-all"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 rounded bg-surface-subtle border border-border-subtle text-text-muted font-mono text-[10px] uppercase">
                {project.indexBadge || project.category}
              </span>
              <span className="font-mono text-xs text-text-muted">
                • {project.domainLabel || project.metaRight}
              </span>
            </div>

            <h3
              id={`project-title-${project.slug}`}
              className="text-lg font-bold text-text-primary mb-1"
            >
              <Link
                to={`/projects/${project.slug}`}
                className="hover:text-primary transition-colors"
              >
                {project.title}
              </Link>
            </h3>

            <p className="font-mono text-xs text-primary mb-3 font-medium">
              {project.tagline}
            </p>
            <p className="text-xs text-text-muted leading-relaxed mb-4">
              {project.summary}
            </p>

            <div className="flex flex-wrap gap-1.5" aria-label="Technologies used">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded bg-surface-subtle border border-border-subtle font-mono text-[11px] text-text-primary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 flex flex-wrap md:justify-end gap-2.5">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary-container text-on-primary font-mono text-xs hover:bg-accent-hover transition-colors"
            >
              <span>Read Case Study</span>
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-surface-subtle border border-border-subtle font-mono text-xs text-text-primary hover:border-primary hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  code
                </span>
                <span>View Repository</span>
              </a>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      aria-labelledby={`project-title-${project.slug}`}
      className="bg-surface-card rounded-lg border border-border-subtle p-6 shadow-xs hover:border-border-strong transition-all flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="px-2 py-0.5 rounded bg-surface-subtle border border-border-subtle text-text-muted font-mono text-[10px] uppercase">
            {project.indexBadge || project.category}
          </span>
          <span className="font-mono text-xs text-text-muted">
            {project.metaRight || `PROJECT ${project.number}`}
          </span>
        </div>

        <h3
          id={`project-title-${project.slug}`}
          className="text-lg font-bold text-text-primary mb-1"
        >
          <Link
            to={`/projects/${project.slug}`}
            className="hover:text-primary transition-colors"
          >
            {project.title}
          </Link>
        </h3>

        <p className="font-mono text-xs text-primary mb-3 font-medium">
          {project.tagline}
        </p>

        <p className="text-xs text-text-muted leading-relaxed mb-4">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-5" aria-label="Technologies used">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded bg-surface-subtle border border-border-subtle font-mono text-[11px] text-text-primary"
            >
              {tech}
            </span>
          ))}
        </div>
        {project.demoCredentials && (
          <div className="mb-4">
            <DemoCredentialsBox credentials={project.demoCredentials} compact />
          </div>
        )}
      </div>

      <div className="pt-3 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <div className="flex items-center gap-4">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-primary hover:text-accent-hover font-medium"
          >
            <span>Read Case Study</span>
            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-text-primary hover:text-primary font-medium"
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                code
              </span>
              <span>GitHub Repo</span>
            </a>
          )}
        </div>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-primary hover:text-accent-hover font-medium"
          >
            <span
              className="inline-block w-1.5 h-1.5 rounded-full bg-[#10b981]"
              aria-hidden="true"
            />
            <span>Live</span>
            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
              open_in_new
            </span>
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;

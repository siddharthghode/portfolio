import React from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { PROJECTS } from "../../data/portfolioData";
import DemoCredentialsBox from "./DemoCredentialsBox";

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
    <section className="w-full py-12 bg-white/70">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono text-text-muted hover:text-text-primary hover:bg-surface-subtle border border-border-subtle transition-colors"
          >
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to All Projects</span>
          </Link>
        </div>

        <header className="pb-7 mb-8 border-b border-border-subtle">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="font-mono text-xs text-text-muted">
              CASE STUDY {project.number}
            </span>
            <span className="px-2 py-0.5 rounded bg-accent-tint text-primary font-mono text-[10px] font-semibold uppercase tracking-wider">
              {project.category}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-text-primary mb-2.5">
            {project.title}
          </h1>

          <p className="text-sm sm:text-base text-text-muted max-w-3xl leading-relaxed mb-5">
            {project.tagline}
          </p>

          <div className="flex flex-wrap gap-2.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md bg-surface-card border border-border-subtle text-text-primary text-xs font-mono font-medium hover:bg-surface-subtle hover:border-border-strong transition-colors"
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  code
                </span>
                <span>GitHub Repository</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md bg-primary-container text-on-primary text-xs font-mono font-medium hover:bg-accent-hover transition-colors shadow-xs"
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  open_in_new
                </span>
                <span>Live Deployment</span>
              </a>
            )}
            {project.secondaryLiveUrls?.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md bg-surface-card border border-border-subtle text-text-primary text-xs font-mono font-medium hover:bg-surface-subtle hover:border-border-strong transition-colors"
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  link
                </span>
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <aside
            className="lg:col-span-3 lg:sticky lg:top-20 bg-surface-subtle border border-border-subtle rounded-lg p-4"
            aria-label="Case study sections"
          >
            <h2 className="font-mono text-[11px] uppercase tracking-wider text-text-muted font-semibold mb-2.5">
              On This Page
            </h2>
            <ul className="space-y-1 list-none p-0 m-0">
              {TOC_SECTIONS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="block px-2 py-1 rounded text-xs text-text-muted hover:text-primary hover:bg-surface-card transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          <div className="lg:col-span-9 space-y-8">
            <section id="overview" className="pb-7 border-b border-border-subtle">
              <h2 className="text-lg font-semibold text-text-primary mb-2.5">
                1. Project Overview
              </h2>
              <p className="text-sm text-text-muted leading-relaxed m-0">
                {project.overview}
              </p>
            </section>

            <section id="problem" className="pb-7 border-b border-border-subtle">
              <h2 className="text-lg font-semibold text-text-primary mb-2.5">
                2. Problem Statement
              </h2>
              <p className="text-sm text-text-muted leading-relaxed m-0">
                {project.problemStatement}
              </p>
            </section>

            <section id="goals" className="pb-7 border-b border-border-subtle">
              <h2 className="text-lg font-semibold text-text-primary mb-2.5">
                3. Goals and Requirements
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-text-muted m-0">
                {project.goals.map((goal) => (
                  <li key={goal}>{goal}</li>
                ))}
              </ul>
            </section>

            <section id="architecture" className="pb-7 border-b border-border-subtle">
              <h2 className="text-lg font-semibold text-text-primary mb-2.5">
                4. System Architecture
              </h2>
              <p className="text-sm text-text-muted leading-relaxed mb-4">
                {project.architecture.summary}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
                {project.architecture.nodes.map((node) => (
                  <div
                    key={node.name}
                    className="p-3.5 rounded-lg bg-surface-subtle border border-border-subtle flex flex-col gap-1"
                  >
                    <span className="font-mono text-[10px] font-semibold uppercase text-primary">
                      {node.layer}
                    </span>
                    <span className="text-xs font-semibold text-text-primary">
                      {node.name}
                    </span>
                    <span className="text-[11px] text-text-muted leading-relaxed">
                      {node.detail}
                    </span>
                  </div>
                ))}
              </div>
              <ul className="list-disc pl-5 space-y-2 text-sm text-text-muted m-0">
                {project.architecture.flows.map((flow) => (
                  <li key={flow}>{flow}</li>
                ))}
              </ul>
            </section>

            <section id="stack" className="pb-7 border-b border-border-subtle">
              <h2 className="text-lg font-semibold text-text-primary mb-3">
                5. Technology Stack
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded bg-surface-subtle border border-border-subtle font-mono text-xs text-text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            <section id="features" className="pb-7 border-b border-border-subtle">
              <h2 className="text-lg font-semibold text-text-primary mb-2.5">
                6. Key Features
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-text-muted m-0">
                {project.keyFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>

            <section id="implementation" className="pb-7 border-b border-border-subtle">
              <h2 className="text-lg font-semibold text-text-primary mb-2.5">
                7. Technical Implementation
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-text-muted m-0">
                {project.implementation.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section id="database" className="pb-7 border-b border-border-subtle">
              <h2 className="text-lg font-semibold text-text-primary mb-2.5">
                8. Database &amp; State Design
              </h2>
              <p className="text-sm text-text-primary mb-1">
                <strong>Engine / Model:</strong> {project.databaseDesign.engine}
              </p>
              <p className="text-sm text-text-muted mb-3">
                {project.databaseDesign.notes}
              </p>
              <div className="overflow-x-auto border border-border-subtle rounded-lg bg-surface-card">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-surface-subtle border-b border-border-subtle font-mono text-[11px] uppercase text-text-muted">
                      <th className="py-2.5 px-3.5 font-semibold">Entity / Layer</th>
                      <th className="py-2.5 px-3.5 font-semibold">Key Fields / Structure</th>
                      <th className="py-2.5 px-3.5 font-semibold">Constraints / Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    {project.databaseDesign.tables.map((row) => (
                      <tr key={row.name} className="border-b border-border-subtle last:border-b-0">
                        <td className="py-2.5 px-3.5 font-mono text-text-primary font-medium align-top">
                          {row.name}
                        </td>
                        <td className="py-2.5 px-3.5 text-text-muted align-top">
                          {row.columns}
                        </td>
                        <td className="py-2.5 px-3.5 text-text-muted align-top">
                          {row.constraints}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section id="challenges" className="pb-7 border-b border-border-subtle">
              <h2 className="text-lg font-semibold text-text-primary mb-2.5">
                9. Engineering Challenges
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-text-muted m-0">
                {project.challenges.map((challenge) => (
                  <li key={challenge}>{challenge}</li>
                ))}
              </ul>
            </section>

            <section id="testing" className="pb-7 border-b border-border-subtle">
              <h2 className="text-lg font-semibold text-text-primary mb-2.5">
                10. Testing and Quality Assurance
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-text-muted m-0">
                {project.testingQa.map((qa) => (
                  <li key={qa}>{qa}</li>
                ))}
              </ul>
            </section>

            <section id="demo" className="pb-7 border-b border-border-subtle">
              <h2 className="text-lg font-semibold text-text-primary mb-3">
                11. Screenshots &amp; Terminal Demonstrations
              </h2>
              {project.screenshot && (
                <div className="rounded-lg overflow-hidden border border-border-subtle bg-surface-subtle mb-4">
                  <img
                    src={project.screenshot}
                    alt={project.screenshotAlt || project.title}
                    className="w-full max-h-[440px] object-cover block"
                  />
                </div>
              )}
              {project.terminalDemo && (
                <div className="bg-surface-subtle rounded-lg border border-border-subtle p-4 font-mono text-xs">
                  <div className="flex items-center justify-between pb-2 mb-3 border-b border-border-subtle text-[11px] text-text-muted">
                    <span>{project.terminalDemo.title}</span>
                    <span>terminal</span>
                  </div>
                  <pre className="m-0 text-[11px] leading-relaxed text-text-primary overflow-x-auto whitespace-pre-wrap">
                    <span className="text-text-muted">
                      $ {project.terminalDemo.command}
                    </span>
                    {"\n\n"}
                    {project.terminalDemo.output.join("\n")}
                  </pre>
                </div>
              )}
            </section>

            <section id="links" className="pb-4">
              <h2 className="text-lg font-semibold text-text-primary mb-3">
                12. GitHub Repository &amp; 13. Live Deployment
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-surface-subtle border border-border-subtle flex flex-col gap-1">
                  <span className="font-mono text-[10px] font-semibold uppercase text-primary">
                    GitHub Repository
                  </span>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs font-semibold text-primary hover:underline break-all"
                  >
                    {project.githubUrl}
                  </a>
                </div>

                <div className="p-4 rounded-lg bg-surface-subtle border border-border-subtle flex flex-col gap-1">
                  <span className="font-mono text-[10px] font-semibold uppercase text-primary">
                    Live Deployment
                  </span>
                  {project.liveUrl ? (
                    <div className="flex flex-col gap-1.5">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs font-semibold text-primary hover:underline break-all"
                      >
                        {project.liveUrl}
                      </a>
                      {project.secondaryLiveUrls?.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[11px] text-text-muted hover:text-primary hover:underline break-all"
                        >
                          {link.label}: {link.url}
                        </a>
                      ))}
                    </div>
                  ) : (
                    <span className="text-xs text-text-muted">
                      Not deployed publicly (CLI / infrastructure / local workflow).
                    </span>
                  )}
                </div>
              </div>
              {project.demoCredentials && (
                <DemoCredentialsBox credentials={project.demoCredentials} />
              )}
            </section>

            <nav
              aria-label="Case study pagination"
              className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-border-subtle"
            >
              <div>
                {prevProject && (
                  <Link
                    to={`/projects/${prevProject.slug}`}
                    className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md bg-surface-card border border-border-subtle text-text-primary text-xs font-mono hover:bg-surface-subtle transition-colors"
                  >
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                      arrow_back
                    </span>
                    <span>{prevProject.shortTitle}</span>
                  </Link>
                )}
              </div>
              <div>
                {nextProject && (
                  <Link
                    to={`/projects/${nextProject.slug}`}
                    className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md bg-surface-card border border-border-subtle text-text-primary text-xs font-mono hover:bg-surface-subtle transition-colors"
                  >
                    <span>{nextProject.shortTitle}</span>
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                      arrow_forward
                    </span>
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

import React, { useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaArrowRight,
  FaGithub,
  FaExternalLinkAlt,
  FaLink,
  FaBookOpen,
  FaExclamationTriangle,
  FaBullseye,
  FaProjectDiagram,
  FaLayerGroup,
  FaStar,
  FaCode,
  FaDatabase,
  FaWrench,
  FaCheckCircle,
  FaTerminal,
  FaCloud,
} from "react-icons/fa";
import { PROJECTS } from "../../data/portfolioData";
import DemoCredentialsBox from "./DemoCredentialsBox";
import BranchedMenu from "../BranchedMenu/BranchedMenu";
import { TechBadge, getCategoryTheme } from "../TechIcon/TechIcon";

const TOC_TREE = [
  {
    label: "Context & Design",
    icon: FaBookOpen,
    children: [
      { value: "overview", label: "1. Overview", icon: FaBookOpen },
      { value: "problem", label: "2. Problem", icon: FaExclamationTriangle },
      { value: "goals", label: "3. Goals", icon: FaBullseye },
      { value: "architecture", label: "4. Architecture", icon: FaProjectDiagram },
    ],
  },
  {
    label: "Build & Data",
    icon: FaCode,
    children: [
      { value: "stack", label: "5. Tech Stack", icon: FaLayerGroup },
      { value: "features", label: "6. Key Features", icon: FaStar },
      { value: "implementation", label: "7. Implementation", icon: FaCode },
      { value: "database", label: "8. Database Design", icon: FaDatabase },
    ],
  },
  {
    label: "QA & Deployment",
    icon: FaCloud,
    children: [
      { value: "challenges", label: "9. Challenges", icon: FaWrench },
      { value: "testing", label: "10. Testing & QA", icon: FaCheckCircle },
      { value: "demo", label: "11. Terminal / Demo", icon: FaTerminal },
      { value: "links", label: "12–13. Live & Repo", icon: FaCloud },
    ],
  },
];

function ProjectDetail() {
  const { slug } = useParams();
  const [activeSection, setActiveSection] = useState("overview");
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    return <Navigate to="/projects" replace />;
  }

  const project = PROJECTS[projectIndex];
  const theme = getCategoryTheme(project.category);
  const prevProject = projectIndex > 0 ? PROJECTS[projectIndex - 1] : null;
  const nextProject =
    projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : null;

  const handleJump = (sectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="w-full py-10 lg:py-12 bg-white/45 backdrop-blur-[2px]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium text-slate-600 hover:text-slate-900 bg-white/90 border border-slate-200 hover:border-slate-300 transition-colors shadow-xs"
          >
            <FaArrowLeft size={11} aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>
        </div>

        <header className="glass-card rounded-2xl border border-slate-200/90 overflow-hidden mb-8 shadow-sm">
          <div className={`h-1.5 w-full ${theme.bar}`} />
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span className="font-mono text-xs font-semibold text-slate-500">
                CASE STUDY {project.number}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-semibold uppercase tracking-wider ${theme.softBg} ${theme.softText} ${theme.softBorder}`}
              >
                {project.category}
              </span>
              {project.liveUrl && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 font-mono text-[10px] font-semibold text-emerald-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  LIVE DEPLOYMENT
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
              {project.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed mb-5">
              {project.tagline}
            </p>

            <div className="flex flex-wrap gap-2.5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-slate-900 text-white text-xs font-mono font-semibold hover:bg-slate-800 transition-colors shadow-xs"
                >
                  <FaGithub size={14} aria-hidden="true" />
                  <span>GitHub Repository</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-gradient-to-r ${theme.accent} text-white text-xs font-mono font-semibold hover:shadow-md transition-all shadow-xs`}
                >
                  <FaExternalLinkAlt size={11} aria-hidden="true" />
                  <span>Live Deployment</span>
                </a>
              )}
              {project.secondaryLiveUrls?.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-white border border-slate-200 text-slate-800 text-xs font-mono font-medium hover:bg-slate-50 hover:border-slate-300 transition-colors"
                >
                  <FaLink size={11} className="text-slate-500" aria-hidden="true" />
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* React Bits BranchedMenu Sticky TOC */}
          <aside
            className="lg:col-span-3 lg:sticky lg:top-20 glass-card border border-slate-200/90 rounded-2xl p-4 shadow-xs"
            aria-label="Case study sections"
          >
            <h2 className="font-mono text-[11px] uppercase tracking-wider text-slate-500 font-bold mb-3 px-1">
              Case Study Map
            </h2>
            <BranchedMenu
              items={TOC_TREE}
              defaultOpen={[0, 1, 2]}
              activeValue={activeSection}
              onSelect={handleJump}
              color="#0f172a"
              accentColor={theme.color}
              lineColor="#cbd5e1"
              rowHeight={32}
              indent={30}
              trunk={10}
              radius={8}
              fontSize={12.5}
            />
          </aside>

          <div className="lg:col-span-9 space-y-6">
            <section
              id="overview"
              className="scroll-mt-24 glass-card rounded-2xl border border-slate-200/80 p-6 shadow-xs"
            >
              <h2 className="text-lg font-bold text-slate-900 mb-2.5 flex items-center gap-2">
                <FaBookOpen size={15} style={{ color: theme.color }} aria-hidden="true" />
                <span>1. Project Overview</span>
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed m-0">
                {project.overview}
              </p>
            </section>

            <section
              id="problem"
              className="scroll-mt-24 glass-card rounded-2xl border border-slate-200/80 p-6 shadow-xs"
            >
              <h2 className="text-lg font-bold text-slate-900 mb-2.5 flex items-center gap-2">
                <FaExclamationTriangle size={15} className="text-amber-500" aria-hidden="true" />
                <span>2. Problem Statement</span>
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed m-0">
                {project.problemStatement}
              </p>
            </section>

            <section
              id="goals"
              className="scroll-mt-24 glass-card rounded-2xl border border-slate-200/80 p-6 shadow-xs"
            >
              <h2 className="text-lg font-bold text-slate-900 mb-2.5 flex items-center gap-2">
                <FaBullseye size={15} className="text-emerald-600" aria-hidden="true" />
                <span>3. Goals and Requirements</span>
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 m-0">
                {project.goals.map((goal) => (
                  <li key={goal}>{goal}</li>
                ))}
              </ul>
            </section>

            <section
              id="architecture"
              className="scroll-mt-24 glass-card rounded-2xl border border-slate-200/80 p-6 shadow-xs"
            >
              <h2 className="text-lg font-bold text-slate-900 mb-2.5 flex items-center gap-2">
                <FaProjectDiagram size={15} style={{ color: theme.color }} aria-hidden="true" />
                <span>4. System Architecture</span>
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {project.architecture.summary}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
                {project.architecture.nodes.map((node, idx) => (
                  <div
                    key={node.name}
                    className={`p-3.5 rounded-xl border ${theme.softBg} ${theme.softBorder} flex flex-col gap-1`}
                  >
                    <span
                      className="font-mono text-[10px] font-bold uppercase tracking-wider"
                      style={{ color: theme.color }}
                    >
                      0{idx + 1} · {node.layer}
                    </span>
                    <span className="text-xs font-bold text-slate-900">
                      {node.name}
                    </span>
                    <span className="text-[11px] text-slate-600 leading-relaxed">
                      {node.detail}
                    </span>
                  </div>
                ))}
              </div>
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 m-0">
                {project.architecture.flows.map((flow) => (
                  <li key={flow}>{flow}</li>
                ))}
              </ul>
            </section>

            <section
              id="stack"
              className="scroll-mt-24 glass-card rounded-2xl border border-slate-200/80 p-6 shadow-xs"
            >
              <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                <FaLayerGroup size={15} className="text-sky-600" aria-hidden="true" />
                <span>5. Technology Stack</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <TechBadge key={tech} label={tech} size="md" />
                ))}
              </div>
            </section>

            <section
              id="features"
              className="scroll-mt-24 glass-card rounded-2xl border border-slate-200/80 p-6 shadow-xs"
            >
              <h2 className="text-lg font-bold text-slate-900 mb-2.5 flex items-center gap-2">
                <FaStar size={15} className="text-amber-500" aria-hidden="true" />
                <span>6. Key Features</span>
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 m-0">
                {project.keyFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>

            <section
              id="implementation"
              className="scroll-mt-24 glass-card rounded-2xl border border-slate-200/80 p-6 shadow-xs"
            >
              <h2 className="text-lg font-bold text-slate-900 mb-2.5 flex items-center gap-2">
                <FaCode size={15} className="text-violet-600" aria-hidden="true" />
                <span>7. Technical Implementation</span>
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 m-0">
                {project.implementation.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section
              id="database"
              className="scroll-mt-24 glass-card rounded-2xl border border-slate-200/80 p-6 shadow-xs"
            >
              <h2 className="text-lg font-bold text-slate-900 mb-2.5 flex items-center gap-2">
                <FaDatabase size={15} className="text-emerald-600" aria-hidden="true" />
                <span>8. Database &amp; State Design</span>
              </h2>
              <p className="text-sm text-slate-800 mb-1">
                <strong>Engine / Model:</strong> {project.databaseDesign.engine}
              </p>
              <p className="text-sm text-slate-600 mb-3">
                {project.databaseDesign.notes}
              </p>
              <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 font-mono text-[11px] uppercase text-slate-500">
                      <th className="py-2.5 px-3.5 font-semibold">Entity / Layer</th>
                      <th className="py-2.5 px-3.5 font-semibold">Key Fields / Structure</th>
                      <th className="py-2.5 px-3.5 font-semibold">Constraints / Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    {project.databaseDesign.tables.map((row) => (
                      <tr key={row.name} className="border-b border-slate-100 last:border-b-0">
                        <td className="py-2.5 px-3.5 font-mono text-slate-900 font-semibold align-top">
                          {row.name}
                        </td>
                        <td className="py-2.5 px-3.5 text-slate-600 align-top">
                          {row.columns}
                        </td>
                        <td className="py-2.5 px-3.5 text-slate-600 align-top">
                          {row.constraints}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section
              id="challenges"
              className="scroll-mt-24 glass-card rounded-2xl border border-slate-200/80 p-6 shadow-xs"
            >
              <h2 className="text-lg font-bold text-slate-900 mb-2.5 flex items-center gap-2">
                <FaWrench size={15} className="text-rose-500" aria-hidden="true" />
                <span>9. Engineering Challenges</span>
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 m-0">
                {project.challenges.map((challenge) => (
                  <li key={challenge}>{challenge}</li>
                ))}
              </ul>
            </section>

            <section
              id="testing"
              className="scroll-mt-24 glass-card rounded-2xl border border-slate-200/80 p-6 shadow-xs"
            >
              <h2 className="text-lg font-bold text-slate-900 mb-2.5 flex items-center gap-2">
                <FaCheckCircle size={15} className="text-emerald-600" aria-hidden="true" />
                <span>10. Testing and Quality Assurance</span>
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 m-0">
                {project.testingQa.map((qa) => (
                  <li key={qa}>{qa}</li>
                ))}
              </ul>
            </section>

            <section
              id="demo"
              className="scroll-mt-24 glass-card rounded-2xl border border-slate-200/80 p-6 shadow-xs"
            >
              <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                <FaTerminal size={15} className="text-sky-600" aria-hidden="true" />
                <span>11. Screenshots &amp; Terminal Demonstrations</span>
              </h2>
              {project.screenshot && (
                <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50 mb-4 shadow-xs">
                  <img
                    src={project.screenshot}
                    alt={project.screenshotAlt || project.title}
                    className="w-full max-h-[440px] object-cover block"
                  />
                </div>
              )}
              {project.terminalDemo && (
                <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 font-mono text-xs shadow-lg">
                  <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-[11px] text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500" aria-hidden="true" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400" aria-hidden="true" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" aria-hidden="true" />
                      <span className="ml-1.5">{project.terminalDemo.title}</span>
                    </div>
                    <span>terminal</span>
                  </div>
                  <pre className="m-0 p-4 text-[11.5px] leading-relaxed text-slate-200 overflow-x-auto whitespace-pre-wrap">
                    <span className="text-sky-400">
                      $ {project.terminalDemo.command}
                    </span>
                    {"\n\n"}
                    {project.terminalDemo.output.join("\n")}
                  </pre>
                </div>
              )}
            </section>

            <section
              id="links"
              className="scroll-mt-24 glass-card rounded-2xl border border-slate-200/80 p-6 shadow-xs"
            >
              <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                <FaCloud size={15} className="text-sky-600" aria-hidden="true" />
                <span>12. GitHub Repository &amp; 13. Live Deployment</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col gap-1.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    GitHub Repository
                  </span>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs font-semibold text-violet-700 hover:underline break-all"
                  >
                    {project.githubUrl}
                  </a>
                </div>

                <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/80 flex flex-col gap-1.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                    Live Deployment
                  </span>
                  {project.liveUrl ? (
                    <div className="flex flex-col gap-1.5">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs font-semibold text-emerald-700 hover:underline break-all"
                      >
                        {project.liveUrl}
                      </a>
                      {project.secondaryLiveUrls?.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[11px] text-slate-600 hover:text-emerald-700 hover:underline break-all"
                        >
                          {link.label}: {link.url}
                        </a>
                      ))}
                    </div>
                  ) : (
                    <span className="text-xs text-slate-600">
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
              className="flex flex-wrap items-center justify-between gap-3 pt-4"
            >
              <div>
                {prevProject && (
                  <Link
                    to={`/projects/${prevProject.slug}`}
                    className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-white border border-slate-200 text-slate-800 text-xs font-mono font-medium hover:border-violet-300 transition-colors shadow-xs"
                  >
                    <FaArrowLeft size={11} aria-hidden="true" />
                    <span>{prevProject.shortTitle}</span>
                  </Link>
                )}
              </div>
              <div>
                {nextProject && (
                  <Link
                    to={`/projects/${nextProject.slug}`}
                    className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-white border border-slate-200 text-slate-800 text-xs font-mono font-medium hover:border-violet-300 transition-colors shadow-xs"
                  >
                    <span>{nextProject.shortTitle}</span>
                    <FaArrowRight size={11} aria-hidden="true" />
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

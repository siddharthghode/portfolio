import React from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaArrowRight, FaExternalLinkAlt } from "react-icons/fa";
import DemoCredentialsBox from "./DemoCredentialsBox";
import { TechBadge, getCategoryTheme } from "../TechIcon/TechIcon";

function ProjectCard({ project, featured = false, wide = false }) {
  const theme = getCategoryTheme(project.category);

  if (featured) {
    return (
      <article
        aria-labelledby={`project-title-${project.slug}`}
        className={`md:col-span-2 glass-card rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-lg transition-all ${theme.ring}`}
      >
        <div className={`h-1.5 w-full ${theme.bar}`} />
        <div className="p-5 lg:p-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span
                className={`px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-semibold uppercase tracking-wider ${theme.softBg} ${theme.softText} ${theme.softBorder}`}
              >
                {project.indexBadge || "Featured Architecture"}
              </span>
              <span className="font-mono text-xs text-slate-500">
                • {project.domainLabel || project.category}
              </span>
              {project.liveUrl && (
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 font-mono text-[10px] font-semibold text-emerald-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  LIVE ON AWS
                </span>
              )}
            </div>

            <h3
              id={`project-title-${project.slug}`}
              className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2 tracking-tight"
            >
              <Link
                to={`/projects/${project.slug}`}
                className="hover:text-violet-700 transition-colors"
              >
                {project.title}
              </Link>
            </h3>

            <p className="font-mono text-xs text-violet-700 mb-4 font-semibold">
              {project.tagline}
            </p>

            <div className="p-3.5 rounded-xl bg-gradient-to-br from-slate-50 to-violet-50/40 border border-slate-200/80 w-full mb-4">
              <span className="font-mono text-[10px] uppercase tracking-wider font-bold text-slate-700 block mb-1">
                Challenge &amp; Execution
              </span>
              <p className="text-xs text-slate-600 leading-relaxed m-0">
                {project.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-6" aria-label="Technologies used">
              {project.techStack.map((tech) => (
                <TechBadge key={tech} label={tech} />
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold hover:shadow-md transition-all"
              >
                <span>Read Case Study</span>
                <FaArrowRight size={11} aria-hidden="true" />
              </Link>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-slate-800 hover:border-slate-400 font-semibold transition-colors"
                >
                  <FaGithub size={13} aria-hidden="true" />
                  <span>GitHub Repo</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 font-semibold transition-colors"
                >
                  <FaExternalLinkAlt size={10} aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
            {project.demoCredentials && (
              <DemoCredentialsBox credentials={project.demoCredentials} compact />
            )}
          </div>

          {/* Terminal Preview / Benchmark snippet */}
          {project.terminalDemo && (
            <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-800 bg-slate-950 font-mono text-xs w-full shadow-lg">
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-[11px] text-slate-400">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                  <span className="truncate ml-1.5">{project.terminalDemo.title}</span>
                </div>
                <span className="text-emerald-400 font-semibold shrink-0 ml-2">
                  PASS (173)
                </span>
              </div>
              <div className="p-4 space-y-1.5 text-[11px]">
                <div className="text-sky-400 break-all">
                  $ {project.terminalDemo.command}
                </div>
                {project.terminalDemo.output.map((line, i) => (
                  <div
                    key={i}
                    className={
                      line.includes("PASS") || line.includes("passed") || line.includes("84%")
                        ? "text-emerald-300 font-medium"
                        : "text-slate-300"
                    }
                  >
                    {line || "\u00A0"}
                  </div>
                ))}
                <div className="mt-3 p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">
                    Coverage &amp; Security Gate
                  </div>
                  <div className="flex justify-between items-center mt-1 text-[11px]">
                    <span className="text-slate-300">
                      Pytest: <strong className="text-white">84% cov</strong>
                    </span>
                    <span className="text-emerald-400 font-semibold">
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
        className={`md:col-span-2 glass-card rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-md transition-all ${theme.ring}`}
      >
        <div className={`h-1 w-full ${theme.bar}`} />
        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                className={`px-2.5 py-0.5 rounded-full border font-mono text-[10px] uppercase font-semibold ${theme.softBg} ${theme.softText} ${theme.softBorder}`}
              >
                {project.indexBadge || project.category}
              </span>
              <span className="font-mono text-xs text-slate-500">
                • {project.domainLabel || project.metaRight}
              </span>
            </div>

            <h3
              id={`project-title-${project.slug}`}
              className="text-lg font-bold text-slate-900 mb-1"
            >
              <Link
                to={`/projects/${project.slug}`}
                className="hover:text-violet-700 transition-colors"
              >
                {project.title}
              </Link>
            </h3>

            <p className="font-mono text-xs text-violet-700 mb-3 font-medium">
              {project.tagline}
            </p>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              {project.summary}
            </p>

            <div className="flex flex-wrap gap-1.5" aria-label="Technologies used">
              {project.techStack.map((tech) => (
                <TechBadge key={tech} label={tech} />
              ))}
            </div>
          </div>

          <div className="md:col-span-4 flex flex-wrap md:justify-end gap-2.5">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-sky-500 text-white font-mono text-xs font-semibold hover:shadow-md transition-all"
            >
              <span>Read Case Study</span>
              <FaArrowRight size={11} aria-hidden="true" />
            </Link>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-200 font-mono text-xs text-slate-800 hover:border-slate-400 transition-colors"
              >
                <FaGithub size={13} aria-hidden="true" />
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
      className={`glass-card rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-[2px] transition-all flex flex-col justify-between ${theme.ring}`}
    >
      <div>
        <div className={`h-1.5 w-full ${theme.bar}`} />
        <div className="p-6 pb-4">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span
              className={`px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-semibold uppercase tracking-wide ${theme.softBg} ${theme.softText} ${theme.softBorder}`}
            >
              {project.indexBadge || project.category}
            </span>
            <span className="font-mono text-[11px] text-slate-500">
              {project.metaRight || `PROJECT ${project.number}`}
            </span>
          </div>

          <h3
            id={`project-title-${project.slug}`}
            className="text-lg font-extrabold text-slate-900 mb-1.5 tracking-tight"
          >
            <Link
              to={`/projects/${project.slug}`}
              className="hover:text-violet-700 transition-colors"
            >
              {project.title}
            </Link>
          </h3>

          <p
            className="font-mono text-xs mb-3 font-semibold"
            style={{ color: theme.color }}
          >
            {project.tagline}
          </p>

          <p className="text-xs text-slate-600 leading-relaxed mb-4">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4" aria-label="Technologies used">
            {project.techStack.map((tech) => (
              <TechBadge key={tech} label={tech} />
            ))}
          </div>
          {project.demoCredentials && (
            <div className="mb-3">
              <DemoCredentialsBox credentials={project.demoCredentials} compact />
            </div>
          )}
        </div>
      </div>

      <div className="px-6 py-3.5 bg-slate-50/75 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <div className="flex items-center gap-4">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-slate-900 hover:text-violet-700 font-semibold transition-colors"
          >
            <span>Read Case Study</span>
            <FaArrowRight size={11} aria-hidden="true" />
          </Link>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 font-medium transition-colors"
            >
              <FaGithub size={13} aria-hidden="true" />
              <span>GitHub Repo</span>
            </a>
          )}
        </div>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 font-semibold transition-colors"
          >
            <span
              className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"
              aria-hidden="true"
            />
            <span>Live</span>
            <FaExternalLinkAlt size={9} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;

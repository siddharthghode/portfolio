import React, { useState } from "react";
import { FaGithub, FaLayerGroup, FaCloud, FaServer, FaTerminal, FaCodeBranch } from "react-icons/fa";
import { ADDITIONAL_REPOS, PROJECTS } from "../../data/portfolioData";
import ProjectCard from "./ProjectCards";
import { TechBadge, getCategoryTheme } from "../TechIcon/TechIcon";

const CATEGORIES = ["All", ...new Set(PROJECTS.map((p) => p.category))];

function getCategoryIcon(category) {
  if (category === "Cloud & DevOps") return FaCloud;
  if (category === "Backend & Full-Stack") return FaServer;
  if (category === "Infrastructure") return FaLayerGroup;
  if (category === "Systems & CLI") return FaTerminal;
  return FaCodeBranch;
}

function Projects({ standalone = false }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className={`w-full border-t border-slate-200/70 py-14 lg:py-20 bg-white/40 backdrop-blur-[2px] ${
        standalone ? "border-t-0 py-12 lg:py-16" : ""
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 lg:mb-10 gap-5">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-sky-700 bg-sky-50 border border-sky-200 px-2.5 py-0.5 rounded-full font-semibold tracking-wider mb-3">
              <span>01</span>
              <span className="text-sky-300">/</span>
              <span>DEPLOYED SYSTEMS &amp; CASE STUDIES</span>
            </div>
            {standalone ? (
              <h1
                id="projects-heading"
                className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
              >
                Projects &amp; <span className="gradient-text">Case Studies</span>
              </h1>
            ) : (
              <h2
                id="projects-heading"
                className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
              >
                Projects &amp; <span className="gradient-text">Case Studies</span>
              </h2>
            )}
            <p className="text-sm text-slate-600 mt-2 max-w-[660px] leading-relaxed">
              Live AWS deployments, Terraform/Ansible automation, Jenkins CI/CD pipelines,
              backend APIs, and Linux systems tooling — backed by real tests and architecture docs.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2 font-mono text-xs"
            role="group"
            aria-label="Filter projects by domain"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const Icon = getCategoryIcon(category);
              const theme = getCategoryTheme(category);
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all ${
                    active
                      ? "bg-slate-900 text-white border-slate-900 font-semibold shadow-sm"
                      : "bg-white/90 text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900"
                  }`}
                >
                  <Icon
                    size={11}
                    style={{ color: active ? "#38BDF8" : theme.color }}
                    aria-hidden="true"
                  />
                  <span>{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              featured={selectedCategory === "All" && index === 0}
              wide={
                selectedCategory === "All" &&
                filteredProjects.length % 2 === 0 &&
                index === filteredProjects.length - 1
              }
            />
          ))}
        </div>

        {/* Additional Repositories from Git */}
        {selectedCategory === "All" && (
          <div className="mt-14 pt-10 border-t border-slate-200/80">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] text-violet-700 bg-violet-50 border border-violet-200 px-2.5 py-0.5 rounded-full font-semibold uppercase tracking-wider mb-2">
                  <span>More From GitHub</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 tracking-tight m-0">
                  Additional Engineering Repositories
                </h3>
                <p className="text-xs text-slate-600 mt-1 mb-0">
                  Event-driven Kafka services, Jenkins JCasC labs, C++17 Linux monitors, and compiler tooling.
                </p>
              </div>
              <a
                href="https://github.com/siddharthghode"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-violet-700 hover:underline shrink-0"
              >
                <FaGithub size={14} aria-hidden="true" />
                <span>View all on GitHub</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ADDITIONAL_REPOS.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group glass-card rounded-xl border border-slate-200/90 p-4 shadow-xs hover:shadow-md hover:-translate-y-[2px] hover:border-slate-300 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-semibold text-sm text-slate-900 group-hover:text-violet-700 transition-colors">
                        {repo.name}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-semibold border ${repo.softBg} ${repo.softText} ${repo.softBorder}`}
                      >
                        {repo.tag}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mb-3.5">
                      {repo.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {repo.techStack.map((tech) => (
                      <TechBadge key={tech} label={tech} />
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;

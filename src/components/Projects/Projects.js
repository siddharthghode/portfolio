import React, { useState } from "react";
import { PROJECTS } from "../../data/portfolioData";
import ProjectCard from "./ProjectCards";

const CATEGORIES = ["All", ...new Set(PROJECTS.map((p) => p.category))];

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
      className={`w-full border-t border-border-subtle py-14 lg:py-20 bg-surface-subtle/75 ${
        standalone ? "border-t-0 py-12 lg:py-16" : ""
      }`}
    >
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 lg:mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-primary font-semibold tracking-wider mb-2">
              <span>01</span>
              <span className="text-border-strong">/</span>
              <span>SELECTED ENGINEERING WORK</span>
            </div>
            {standalone ? (
              <h1
                id="projects-heading"
                className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight"
              >
                Projects &amp; Case Studies
              </h1>
            ) : (
              <h2
                id="projects-heading"
                className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight"
              >
                Projects &amp; Case Studies
              </h2>
            )}
            <p className="text-sm text-text-muted mt-1.5 max-w-[640px]">
              Deep-dive systems and applications with documented architecture,
              schema design, and runtime verification.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5 font-mono text-xs"
            role="group"
            aria-label="Filter projects by domain"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`px-3 py-1 rounded border border-border-subtle transition-colors ${
                    active
                      ? "bg-surface-card text-primary font-semibold shadow-xs"
                      : "bg-white/70 text-text-muted hover:text-text-primary"
                  }`}
                >
                  {category}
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
      </div>
    </section>
  );
}

export default Projects;

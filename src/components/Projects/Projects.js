import React, { useState } from "react";
import { PROJECTS } from "../../data/portfolioData";
import ProjectCard from "./ProjectCards";

const CATEGORIES = [
  "All",
  "Backend & Full-Stack",
  "Systems & CLI",
  "Backend & Databases",
  "Infrastructure",
  "AI Engineering",
];

function Projects({ standalone = false }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className={`eng-section ${standalone ? "eng-section-compact" : ""}`}
      aria-labelledby="projects-heading"
    >
      <div className="eng-container">
        <div className="section-header">
          <span className="section-eyebrow">Selected Engineering Work</span>
          {standalone ? (
            <h1 id="projects-heading" className="section-title">
              Projects &amp; Case Studies
            </h1>
          ) : (
            <h2 id="projects-heading" className="section-title">
              Projects &amp; Case Studies
            </h2>
          )}
          <p className="section-subtitle">
            Systems across backend APIs, PostgreSQL concurrency and administration,
            Linux process tooling, Kubernetes infrastructure, and developer agents.
            Open any project for full architecture, schema design, and QA details.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter projects by domain">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`filter-btn ${
                selectedCategory === category ? "active" : ""
              }`}
              aria-pressed={selectedCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              featured={selectedCategory === "All" && index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;

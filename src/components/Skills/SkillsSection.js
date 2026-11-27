import React from "react";
import { TECHNICAL_SKILLS } from "../../data/portfolioData";

function SkillsSection() {
  return (
    <section
      id="skills"
      className="eng-section"
      aria-labelledby="skills-heading"
    >
      <div className="eng-container">
        <div className="section-header">
          <span className="section-eyebrow">Core Stack</span>
          <h2 id="skills-heading" className="section-title">
            Technical Skills
          </h2>
          <p className="section-subtitle">
            Technologies applied across backend APIs, relational and in-memory
            data stores, Linux systems tooling, and container orchestration.
          </p>
        </div>

        <div className="skills-grid">
          {TECHNICAL_SKILLS.map((group) => (
            <div key={group.category} className="skill-category-card">
              <h3 className="skill-category-title">{group.category}</h3>
              <div className="tech-pill-row" style={{ marginBottom: 0 }}>
                {group.items.map((skill) => (
                  <span key={skill} className="tech-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;

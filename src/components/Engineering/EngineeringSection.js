import React from "react";
import {
  ENGINEERING_PILLARS,
  ENGINEERING_DIAGRAMS,
} from "../../data/portfolioData";

function EngineeringSection({ standalone = false }) {
  return (
    <section
      id="engineering"
      className={`eng-section ${standalone ? "eng-section-compact" : ""}`}
      aria-labelledby="engineering-heading"
    >
      <div className="eng-container">
        <div className="section-header">
          <span className="section-eyebrow">Architecture &amp; Standards</span>
          {standalone ? (
            <h1 id="engineering-heading" className="section-title">
              Engineering Approach
            </h1>
          ) : (
            <h2 id="engineering-heading" className="section-title">
              Engineering Approach
            </h2>
          )}
          <p className="section-subtitle">
            How backend services, database transactions, Linux system tools,
            automated tests, and container runtimes are designed across these
            projects.
          </p>
        </div>

        <div className="pillars-grid">
          {ENGINEERING_PILLARS.map((pillar) => (
            <article key={pillar.id} className="pillar-card">
              <span className="pillar-index">{pillar.index}</span>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-summary">{pillar.summary}</p>
              <ul className="pillar-details">
                {pillar.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div style={{ marginTop: "12px" }}>
          <h3
            style={{
              margin: "0 0 16px",
              fontSize: "1.1rem",
              fontWeight: 600,
              color: "var(--text-primary)",
            }}
          >
            Implementation Execution Flows
          </h3>
          <div className="diagrams-grid">
            {ENGINEERING_DIAGRAMS.map((diagram) => (
              <div key={diagram.id} className="diagram-card">
                <div>
                  <h4
                    style={{
                      margin: "0 0 4px",
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      color: "var(--text-primary)",
                    }}
                  >
                    {diagram.title}
                  </h4>
                  <span className="diagram-source">{diagram.source}</span>
                </div>
                <div className="diagram-steps">
                  {diagram.steps.map((step) => (
                    <div key={step.label} className="diagram-step">
                      <div className="diagram-step-label">{step.label}</div>
                      <div className="diagram-step-detail">{step.detail}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default EngineeringSection;

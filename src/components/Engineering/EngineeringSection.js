import React from "react";
import {
  ENGINEERING_PILLARS,
  ENGINEERING_DIAGRAMS,
} from "../../data/portfolioData";

function toneClass(tone) {
  if (tone === "primary") return "text-primary";
  if (tone === "success") return "text-[#10b981]";
  if (tone === "danger") return "text-[#ba1a1a]";
  return "text-text-primary";
}

function EngineeringSection({ standalone = false }) {
  return (
    <section
      id="engineering"
      aria-labelledby="engineering-heading"
      className={`w-full border-t border-border-subtle py-14 lg:py-20 bg-surface-canvas ${
        standalone ? "border-t-0 py-12 lg:py-16" : ""
      }`}
    >
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-[640px] mb-8 lg:mb-10">
          <div className="flex items-center gap-2 font-mono text-xs text-primary font-semibold tracking-wider mb-2">
            <span>02</span>
            <span className="text-border-strong">/</span>
            <span>ARCHITECTURE &amp; STANDARDS</span>
          </div>
          {standalone ? (
            <h1
              id="engineering-heading"
              className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight"
            >
              Engineering Approach &amp; Mental Models
            </h1>
          ) : (
            <h2
              id="engineering-heading"
              className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight"
            >
              Engineering Approach &amp; Mental Models
            </h2>
          )}
          <p className="text-sm text-text-muted mt-1.5 leading-relaxed">
            The technical principles and execution patterns applied across
            system design, database integrity, and operational resilience.
          </p>
        </div>

        {/* 6 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {ENGINEERING_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="p-4 rounded-lg border border-border-subtle bg-surface-card hover:border-border-strong transition-all"
            >
              <div className="flex items-center justify-between mb-2.5">
                <span className="font-mono text-xs text-primary font-semibold">
                  {pillar.index}
                </span>
                <span
                  className="material-symbols-outlined text-primary text-[20px]"
                  aria-hidden="true"
                >
                  {pillar.icon}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-text-primary mb-1">
                {pillar.title}
              </h3>
              <p className="text-xs text-text-muted leading-relaxed m-0">
                {pillar.summary}
              </p>
            </article>
          ))}
        </div>

        {/* Implementation Execution Flows */}
        <div className="bg-surface-subtle rounded-lg border border-border-subtle p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h3 className="font-mono text-xs font-semibold text-text-primary uppercase tracking-wider m-0">
              Implementation Execution Flows
            </h3>
            <span className="font-mono text-[11px] text-text-muted">
              Production Architecture Sequences
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {ENGINEERING_DIAGRAMS.map((diagram) => (
              <div
                key={diagram.id}
                className="p-4 rounded bg-surface-card border border-border-subtle"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold text-text-primary">
                    {diagram.title}
                  </span>
                  <span className="font-mono text-[10px] text-primary bg-accent-tint px-1.5 py-0.5 rounded truncate max-w-full">
                    {diagram.source}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-1.5 font-mono text-[11px] text-text-muted">
                  {diagram.steps.map((step, index) => (
                    <React.Fragment key={step.label}>
                      <span
                        title={step.detail}
                        className={`p-2 rounded bg-surface-subtle border border-border-subtle text-center w-full sm:w-auto sm:flex-1 ${toneClass(
                          step.tone
                        )}`}
                      >
                        {step.label}
                      </span>
                      {index < diagram.steps.length - 1 && (
                        <span
                          className="material-symbols-outlined text-[14px] text-border-strong rotate-90 sm:rotate-0 shrink-0"
                          aria-hidden="true"
                        >
                          arrow_forward
                        </span>
                      )}
                    </React.Fragment>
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

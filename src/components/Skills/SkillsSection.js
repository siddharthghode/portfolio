import React from "react";
import { TECHNICAL_SKILLS } from "../../data/portfolioData";

function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="w-full border-t border-border-subtle py-14 lg:py-20 bg-surface-subtle/75"
    >
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-[640px] mb-8 lg:mb-10">
          <div className="flex items-center gap-2 font-mono text-xs text-primary font-semibold tracking-wider mb-2">
            <span>03</span>
            <span className="text-border-strong">/</span>
            <span>CORE STACK</span>
          </div>
          <h2
            id="skills-heading"
            className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight"
          >
            Technical Skills &amp; Toolchains
          </h2>
          <p className="text-sm text-text-muted mt-1.5 leading-relaxed">
            Categorized technical stack proven across personal projects,
            microservice implementations, and systems tooling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TECHNICAL_SKILLS.map((group) => (
            <div
              key={group.category}
              className="p-4 rounded-lg border border-border-subtle bg-surface-card hover:border-border-strong transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-2.5">
                  <span
                    className="material-symbols-outlined text-primary text-[18px]"
                    aria-hidden="true"
                  >
                    {group.icon}
                  </span>
                  <h3 className="text-sm font-semibold text-text-primary m-0">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded bg-surface-subtle border border-border-subtle font-mono text-[11px] text-text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;

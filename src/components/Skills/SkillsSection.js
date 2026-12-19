import React from "react";
import { TECHNICAL_SKILLS } from "../../data/portfolioData";
import { TechBadge } from "../TechIcon/TechIcon";

function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="w-full border-t border-slate-200/70 py-14 lg:py-20 bg-white/45 backdrop-blur-[2px]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-[680px] mb-8 lg:mb-10">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-violet-700 bg-violet-50 border border-violet-200 px-2.5 py-0.5 rounded-full font-semibold tracking-wider mb-3">
            <span>03</span>
            <span className="text-violet-300">/</span>
            <span>CORE TECH &amp; DEVOPS TOOLCHAIN</span>
          </div>
          <h2
            id="skills-heading"
            className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
          >
            Technical Skills &amp; <span className="gradient-text">Toolchains</span>
          </h2>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            Production-verified cloud, DevOps, backend, database, and Linux systems
            technologies with real project mileage across 13+ repositories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {TECHNICAL_SKILLS.map((group) => (
            <div
              key={group.category}
              className="glass-card rounded-2xl border border-slate-200/90 overflow-hidden hover:shadow-md hover:-translate-y-[2px] transition-all flex flex-col"
            >
              <div className={`h-1 w-full bg-gradient-to-r ${group.bar}`} />
              <div className="p-5 flex flex-col flex-grow">
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-lg border ${group.softBg} ${group.softBorder} flex items-center justify-center shrink-0`}
                    >
                      <span
                        className="material-symbols-outlined text-[18px]"
                        style={{ color: group.hex }}
                        aria-hidden="true"
                      >
                        {group.icon}
                      </span>
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 m-0 truncate">
                      {group.category}
                    </h3>
                  </div>
                  <span
                    className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${group.softBg} ${group.softText} ${group.softBorder}`}
                  >
                    {group.items.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <TechBadge key={skill} label={skill} />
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

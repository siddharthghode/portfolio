import React, { useMemo, useState } from "react";
import { FaCloud, FaDatabase, FaTerminal, FaArrowRight } from "react-icons/fa";
import {
  ENGINEERING_PILLARS,
  ENGINEERING_DIAGRAMS,
} from "../../data/portfolioData";
import BranchedMenu from "../BranchedMenu/BranchedMenu";
import SecurityShowcase from "./SecurityShowcase";

function toneStyles(tone) {
  if (tone === "primary")
    return "bg-sky-50 border-sky-200 text-sky-800";
  if (tone === "warning")
    return "bg-amber-50 border-amber-200 text-amber-800";
  if (tone === "success")
    return "bg-emerald-50 border-emerald-200 text-emerald-800";
  if (tone === "danger")
    return "bg-rose-50 border-rose-200 text-rose-800";
  return "bg-white border-slate-200 text-slate-800";
}

function groupIcon(group) {
  if (group === "Cloud & DevOps") return FaCloud;
  if (group === "Backend & Data") return FaDatabase;
  return FaTerminal;
}

function EngineeringSection({ standalone = false }) {
  const [activeFlowId, setActiveFlowId] = useState(ENGINEERING_DIAGRAMS[0].id);

  const menuItems = useMemo(() => {
    const groups = [...new Set(ENGINEERING_DIAGRAMS.map((d) => d.group))];
    return groups.map((group) => ({
      label: group,
      icon: groupIcon(group),
      children: ENGINEERING_DIAGRAMS.filter((d) => d.group === group).map((d) => ({
        value: d.id,
        label: d.title.split(" ").slice(0, 3).join(" "),
      })),
    }));
  }, []);

  const activeDiagram =
    ENGINEERING_DIAGRAMS.find((d) => d.id === activeFlowId) ||
    ENGINEERING_DIAGRAMS[0];

  return (
    <section
      id="engineering"
      aria-labelledby="engineering-heading"
      className={`w-full border-t border-slate-200/70 py-14 lg:py-20 bg-slate-50/50 backdrop-blur-[2px] ${
        standalone ? "border-t-0 py-12 lg:py-16" : ""
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-[680px] mb-8 lg:mb-10">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full font-semibold tracking-wider mb-3">
            <span>02</span>
            <span className="text-emerald-300">/</span>
            <span>DEVOPS &amp; ARCHITECTURE STANDARDS</span>
          </div>
          {standalone ? (
            <h1
              id="engineering-heading"
              className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
            >
              Engineering Approach &amp; <span className="gradient-text">Mental Models</span>
            </h1>
          ) : (
            <h2
              id="engineering-heading"
              className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
            >
              Engineering Approach &amp; <span className="gradient-text">Mental Models</span>
            </h2>
          )}
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            Execution patterns spanning Terraform IaC, Jenkins CI/CD, observability,
            PostgreSQL concurrency safety, and hardened Linux container runtimes.
          </p>
        </div>

        {/* 6 Colorful Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {ENGINEERING_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="glass-card rounded-2xl border border-slate-200/90 overflow-hidden hover:shadow-md hover:-translate-y-[2px] transition-all"
            >
              <div className={`h-1 w-full bg-gradient-to-r ${pillar.bar}`} />
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded-full border ${pillar.softBg} ${pillar.softText} ${pillar.softBorder}`}
                  >
                    {pillar.index}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-xl border ${pillar.softBg} ${pillar.softBorder} flex items-center justify-center`}
                  >
                    <span
                      className="material-symbols-outlined text-[20px]"
                      style={{ color: pillar.hex }}
                      aria-hidden="true"
                    >
                      {pillar.icon}
                    </span>
                  </span>
                </div>
                <h3 className="text-[15px] font-bold text-slate-900 mb-1.5">
                  {pillar.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed m-0">
                  {pillar.summary}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive BranchedMenu Architecture Flow Explorer */}
        <div className="glass-card rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm">
          <div className="px-5 py-3.5 bg-gradient-to-r from-violet-50 via-sky-50 to-emerald-50 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider m-0">
              Interactive Execution Flow Explorer
            </h3>
            <span className="font-mono text-[11px] text-slate-600">
              {ENGINEERING_DIAGRAMS.length} production architecture sequences
            </span>
          </div>

          <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 lg:border-r lg:border-slate-200/80 lg:pr-5">
              <BranchedMenu
                items={menuItems}
                defaultOpen={[0, 1, 2]}
                activeValue={activeFlowId}
                onSelect={(val) => setActiveFlowId(val)}
                color="#0f172a"
                accentColor={activeDiagram.color || "#5b3bbe"}
                lineColor="#cbd5e1"
                rowHeight={34}
                indent={32}
                trunk={11}
                radius={9}
                fontSize={13}
              />
            </div>

            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span
                    className="font-mono text-[10px] uppercase tracking-wider font-bold block mb-0.5"
                    style={{ color: activeDiagram.color }}
                  >
                    {activeDiagram.group}
                  </span>
                  <h4 className="text-lg font-extrabold text-slate-900 m-0">
                    {activeDiagram.title}
                  </h4>
                </div>
                <span className="font-mono text-[11px] text-violet-700 bg-violet-50 border border-violet-200 px-2.5 py-1 rounded-full font-medium">
                  {activeDiagram.source}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-stretch">
                {activeDiagram.steps.map((step, idx) => (
                  <div key={step.label} className="relative flex flex-col">
                    <div
                      className={`h-full p-3.5 rounded-xl border ${toneStyles(
                        step.tone
                      )} flex flex-col justify-between shadow-xs`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-mono text-[10px] font-bold opacity-70">
                          STEP 0{idx + 1}
                        </span>
                        {idx < activeDiagram.steps.length - 1 && (
                          <FaArrowRight
                            size={10}
                            className="hidden sm:block opacity-45"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <div className="font-mono text-xs font-bold mb-1">
                        {step.label}
                      </div>
                      <p className="text-[11px] leading-relaxed opacity-85 m-0">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <SecurityShowcase />
      </div>
    </section>
  );
}

export default EngineeringSection;

import React from "react";
import { FaMapMarkerAlt, FaCloud, FaShieldAlt, FaServer, FaGraduationCap } from "react-icons/fa";
import { ABOUT_DATA, HERO_STATS, PROFILE } from "../../data/portfolioData";
import Github from "./Github";
import SkillsSection from "../Skills/SkillsSection";

const FACT_ICONS = [
  { Icon: FaMapMarkerAlt, color: "#E11D48", bg: "bg-rose-50", border: "border-rose-200" },
  { Icon: FaCloud, color: "#0284C7", bg: "bg-sky-50", border: "border-sky-200" },
  { Icon: FaShieldAlt, color: "#E11D48", bg: "bg-rose-50", border: "border-rose-200" },
  { Icon: FaServer, color: "#6D28D9", bg: "bg-violet-50", border: "border-violet-200" },
  { Icon: FaGraduationCap, color: "#059669", bg: "bg-emerald-50", border: "border-emerald-200" },
];

function AboutSection({ standalone = false, showCalendar = true }) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className={`w-full border-t border-slate-200/70 py-14 lg:py-20 bg-slate-50/45 backdrop-blur-[2px] ${
        standalone ? "border-t-0 py-12 lg:py-16" : ""
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-[680px] mb-8 lg:mb-10">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full font-semibold tracking-wider mb-3">
            <span>04</span>
            <span className="text-amber-300">/</span>
            <span>BACKGROUND &amp; STORY</span>
          </div>
          {standalone ? (
            <h1
              id="about-heading"
              className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
            >
              About <span className="gradient-text">Siddharth</span>
            </h1>
          ) : (
            <h2
              id="about-heading"
              className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
            >
              About <span className="gradient-text">Siddharth</span>
            </h2>
          )}
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            {ABOUT_DATA.heading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.9fr] gap-8 items-start">
          <div className="space-y-4">
            <div className="glass-card rounded-2xl border border-slate-200/90 p-6 space-y-4 text-sm text-slate-600 leading-relaxed shadow-xs">
              {ABOUT_DATA.paragraphs.map((para) => (
                <p key={para} className="m-0">
                  {para}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className={`p-3.5 rounded-xl border ${stat.bg} ${stat.border} text-center`}
                >
                  <div
                    className="font-mono text-xl font-bold leading-none mb-1"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-700 leading-tight">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside
            aria-label="Engineer Summary"
            className="glass-card rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-violet-600 via-sky-500 to-emerald-400" />
            <div className="p-6">
              <div className="flex items-center gap-4 pb-5 mb-5 border-b border-slate-200/80">
                <div className="p-[2px] rounded-full bg-gradient-to-tr from-violet-600 via-sky-500 to-emerald-400 shrink-0">
                  <img
                    src={PROFILE.profilePicture}
                    alt={PROFILE.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-white block"
                  />
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-base">
                    {PROFILE.name}
                  </div>
                  <div className="font-mono text-xs text-violet-700 font-semibold">
                    DevOps &amp; Software Engineer
                  </div>
                  <div className="inline-flex items-center gap-1.5 mt-1 text-[11px] font-mono text-emerald-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    <span>{PROFILE.availability}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3.5 text-xs">
                {ABOUT_DATA.facts.map((fact, idx) => {
                  const meta = FACT_ICONS[idx % FACT_ICONS.length];
                  const Icon = meta.Icon;
                  return (
                    <div key={fact.label} className="flex items-start gap-3">
                      <span
                        className={`w-8 h-8 rounded-lg border ${meta.bg} ${meta.border} flex items-center justify-center shrink-0 mt-0.5`}
                      >
                        <Icon size={13} style={{ color: meta.color }} aria-hidden="true" />
                      </span>
                      <div>
                        <span className="font-mono text-[10px] text-slate-500 uppercase tracking-wider font-semibold block mb-0.5">
                          {fact.label}
                        </span>
                        <span className="text-slate-800 font-semibold leading-snug block">
                          {fact.value}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>

        {showCalendar && <Github />}
      </div>
    </section>
  );
}

function About() {
  return (
    <>
      <AboutSection standalone showCalendar />
      <SkillsSection />
    </>
  );
}

export { AboutSection };
export default About;

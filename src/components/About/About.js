import React from "react";
import { ABOUT_DATA, PROFILE } from "../../data/portfolioData";
import Github from "./Github";
import SkillsSection from "../Skills/SkillsSection";

function AboutSection({ standalone = false, showCalendar = true }) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className={`w-full border-t border-border-subtle py-14 lg:py-20 bg-surface-canvas ${
        standalone ? "border-t-0 py-12 lg:py-16" : ""
      }`}
    >
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-[640px] mb-8 lg:mb-10">
          <div className="flex items-center gap-2 font-mono text-xs text-primary font-semibold tracking-wider mb-2">
            <span>04</span>
            <span className="text-border-strong">/</span>
            <span>BACKGROUND</span>
          </div>
          {standalone ? (
            <h1
              id="about-heading"
              className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight"
            >
              About Siddharth
            </h1>
          ) : (
            <h2
              id="about-heading"
              className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight"
            >
              About Siddharth
            </h2>
          )}
          <p className="text-sm text-text-muted mt-1.5 leading-relaxed">
            {ABOUT_DATA.heading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.85fr] gap-8 lg:gap-10 items-start">
          <div className="max-w-[660px] space-y-4 text-sm text-text-muted leading-relaxed">
            {ABOUT_DATA.paragraphs.map((para) => (
              <p key={para} className="m-0">
                {para}
              </p>
            ))}
          </div>

          <aside
            aria-label="Engineer Summary"
            className="bg-surface-subtle rounded-lg border border-border-subtle p-5"
          >
            <div className="flex items-center gap-4 pb-5 mb-5 border-b border-border-subtle">
              <img
                src={PROFILE.profilePicture}
                alt={PROFILE.name}
                className="w-14 h-14 rounded-full object-cover border border-border-subtle shadow-xs"
              />
              <div>
                <div className="font-semibold text-text-primary text-base">
                  {PROFILE.name}
                </div>
                <div className="font-mono text-xs text-primary">
                  Software Engineer
                </div>
              </div>
            </div>

            <div className="space-y-3.5 text-xs">
              {ABOUT_DATA.facts.map((fact) => (
                <div key={fact.label}>
                  <span className="font-mono text-[10px] text-text-muted uppercase tracking-wider block mb-0.5">
                    {fact.label}
                  </span>
                  <span className="text-text-primary font-medium">
                    {fact.value}
                  </span>
                </div>
              ))}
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

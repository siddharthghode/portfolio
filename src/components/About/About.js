import React from "react";
import { ABOUT_DATA, PROFILE } from "../../data/portfolioData";
import Github from "./Github";
import SkillsSection from "../Skills/SkillsSection";

function AboutSection({ standalone = false, showCalendar = true }) {
  return (
    <section
      id="about"
      className={`eng-section ${standalone ? "eng-section-compact" : ""}`}
      aria-labelledby="about-heading"
    >
      <div className="eng-container">
        <div className="section-header">
          <span className="section-eyebrow">Background</span>
          {standalone ? (
            <h1 id="about-heading" className="section-title">
              About
            </h1>
          ) : (
            <h2 id="about-heading" className="section-title">
              About
            </h2>
          )}
          <p className="section-subtitle">{ABOUT_DATA.heading}</p>
        </div>

        <div className="about-grid">
          <div className="about-prose">
            {ABOUT_DATA.paragraphs.map((para) => (
              <p key={para} style={{ margin: 0 }}>
                {para}
              </p>
            ))}
          </div>

          <aside className="about-facts-card" aria-label="Engineer Summary">
            <div className="about-profile-row">
              <img
                src={PROFILE.profilePicture}
                alt={PROFILE.name}
                className="about-avatar"
              />
              <div>
                <div style={{ fontWeight: 600, color: "var(--text-primary)" }}>
                  {PROFILE.name}
                </div>
                <div style={{ fontSize: "0.84rem", color: "var(--accent-light)" }}>
                  {PROFILE.role}
                </div>
              </div>
            </div>

            {ABOUT_DATA.facts.map((fact) => (
              <div key={fact.label} className="fact-row">
                <span className="fact-label">{fact.label}</span>
                <span className="fact-value">{fact.value}</span>
              </div>
            ))}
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

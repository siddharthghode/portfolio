import React from "react";
import { Link } from "react-router-dom";
import { PROFILE, PROJECTS } from "../data/portfolioData";
import FluxLines from "./FluxLines/FluxLines";

const SPECIALIZATIONS = [
  "Backend Engineering",
  "Python & Django",
  "Linux & Systems Programming",
  "Database Engineering",
  "DevOps & Infrastructure",
];

function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative w-full overflow-hidden bg-surface-canvas"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <FluxLines
          colors={["#5b3bbe", "#7456d8", "#9076e8"]}
          glow={1.6}
          rimWidth={0.2}
          lineWidth={1}
          flowDirection="down"
          mouseInteraction
          clickSwirl
          speed={0.45}
          scale={1.6}
          turbulence={1}
          fluidity={0.1}
          sharpness={2.5}
          shimmer={1.5}
          mouseStrength={1}
          mouseRadius={0.35}
          opacity={0.32}
          intro
          lightMode
          transparent
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white/90" />
      </div>

      <div className="relative z-10 w-full max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14 lg:min-h-[calc(100vh-64px)] lg:flex lg:items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1.35fr_0.9fr] gap-8 lg:gap-10 items-start">
        {/* Left Column: Bio & Core Pitch */}
        <div className="flex flex-col items-start">
          {/* Profile Avatar */}
          <div className="mb-5 flex items-center gap-4">
            <div className="relative">
              <img
                src={PROFILE.profilePicture}
                alt={PROFILE.name}
                className="w-20 h-20 rounded-full object-cover border-2 border-primary/20 shadow-sm ring-4 ring-accent-tint"
              />
              <span
                className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-[#10b981] border-2 border-white"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Status & Location Row */}
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-tint text-[11px] font-mono text-primary font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-container" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-subtle border border-border-subtle text-[11px] font-mono text-text-muted">
              <span className="material-symbols-outlined text-[14px] text-text-muted" aria-hidden="true">
                location_on
              </span>
              <span>{PROFILE.location}</span>
            </div>
          </div>

          {/* Name & Primary Title */}
          <h1
            id="hero-heading"
            className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-text-primary leading-tight mb-2"
          >
            {PROFILE.name}
          </h1>
          <p className="font-mono text-xs sm:text-[13px] text-primary font-medium tracking-wide uppercase mb-4">
            {PROFILE.role}
          </p>

          {/* Core Headline Statement */}
          <p className="max-w-[640px] text-base sm:text-lg text-text-muted leading-relaxed mb-6 font-normal">
            {PROFILE.headline}
          </p>

          {/* Specialization Chips */}
          <div className="flex flex-wrap gap-1.5 mb-7" aria-label="Specializations">
            {SPECIALIZATIONS.map((item) => (
              <span
                key={item}
                className="px-2.5 py-1 rounded border border-border-subtle bg-surface-subtle font-mono text-[11px] text-text-primary font-medium"
              >
                {item}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 h-9 px-4 rounded-md bg-primary-container text-on-primary text-[13px] font-medium transition-colors hover:bg-accent-hover shadow-sm"
            >
              <span>View Projects</span>
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                arrow_forward
              </span>
            </a>
            <a
              href={PROFILE.resumePdf}
              download={PROFILE.resumeFileName}
              className="inline-flex items-center gap-2 h-9 px-4 rounded-md bg-surface-card border border-border-subtle text-text-primary text-[13px] font-medium transition-colors hover:bg-surface-subtle hover:border-border-strong shadow-sm"
            >
              <span className="material-symbols-outlined text-[15px] text-text-muted" aria-hidden="true">
                description
              </span>
              <span>Download Resume</span>
            </a>
            <div className="flex items-center gap-1.5 ml-1">
              <a
                aria-label="GitHub Profile"
                className="w-9 h-9 rounded-md bg-surface-card border border-border-subtle flex items-center justify-center text-text-muted hover:text-text-primary hover:border-border-strong hover:bg-surface-subtle transition-all"
                href={PROFILE.github}
                rel="noopener noreferrer"
                target="_blank"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>
              <a
                aria-label="LinkedIn Profile"
                className="w-9 h-9 rounded-md bg-surface-card border border-border-subtle flex items-center justify-center text-text-muted hover:text-text-primary hover:border-border-strong hover:bg-surface-subtle transition-all"
                href={PROFILE.linkedin}
                rel="noopener noreferrer"
                target="_blank"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive engineering.index Card */}
        <aside className="w-full" aria-label="Engineering Focus Index">
          <div className="bg-surface-card rounded-lg border border-border-subtle p-5 shadow-sm">
            <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-border-subtle">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-border-subtle" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-border-subtle" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold text-text-primary">
                  engineering.index
                </span>
              </div>
              <span className="font-mono text-[10px] text-text-muted px-2 py-0.5 rounded bg-surface-subtle border border-border-subtle">
                {PROJECTS.length} case studies
              </span>
            </div>

            <div className="space-y-2.5">
              {PROJECTS.map((project, idx) => (
                <Link
                  key={project.slug}
                  to={`/projects/${project.slug}`}
                  className="block p-3 rounded border border-border-subtle bg-surface-subtle hover:border-primary-container/60 hover:bg-white transition-all group"
                >
                  <div className="flex items-center justify-between text-xs font-mono mb-1">
                    <span className="font-semibold text-text-primary group-hover:text-primary">
                      {project.indexTitle}
                    </span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded ${
                        idx === 0
                          ? "text-primary bg-accent-tint"
                          : "text-text-muted bg-surface-card border border-border-subtle"
                      }`}
                    >
                      {project.indexTag}
                    </span>
                  </div>
                  <p className="text-[11px] text-text-muted font-sans leading-relaxed m-0">
                    {project.indexSummary}
                  </p>
                </Link>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-border-subtle flex items-center justify-between font-mono text-[11px] text-text-muted">
              <span className="flex items-center gap-1.5">
                <span className="inline-block w-2 h-2 rounded-full bg-[#10b981]" aria-hidden="true" />
                <span>all pipelines passing</span>
              </span>
              <span className="text-text-primary font-medium">
                {PROJECTS.length} repositories
              </span>
            </div>
          </div>
        </aside>
        </div>
      </div>
    </section>
  );
}

export default Hero;

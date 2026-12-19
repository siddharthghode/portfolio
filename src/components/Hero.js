import React from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaArrowRight, FaFileAlt, FaMapMarkerAlt } from "react-icons/fa";
import { HERO_STATS, PROFILE, PROJECTS } from "../data/portfolioData";
import { TechBadge, getCategoryTheme, MARQUEE_TECHS } from "./TechIcon/TechIcon";

const SPECIALIZATIONS = [
  "AWS",
  "Terraform",
  "Ansible",
  "Jenkins",
  "Docker",
  "Kubernetes",
  "Prometheus",
  "Grafana",
  "Python",
  "Django",
  "FastAPI",
  "PostgreSQL",
  "Linux",
];

function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative w-full overflow-hidden bg-transparent"
    >
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 lg:pt-14 lg:pb-12">
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1.3fr_0.95fr] gap-8 lg:gap-10 items-start">
          {/* Left Column: Identity, Pitch, Tech Stack & Actions */}
          <div className="flex flex-col items-start">
            <div className="flex flex-wrap items-center gap-4 mb-5">
              <div className="relative">
                <div className="p-[3px] rounded-full bg-gradient-to-tr from-violet-600 via-sky-500 to-emerald-400 shadow-md">
                  <img
                    src={PROFILE.profilePicture}
                    alt={PROFILE.name}
                    className="w-20 h-20 rounded-full object-cover border-2 border-white block"
                  />
                </div>
                <span
                  className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white shadow-sm"
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-mono text-emerald-700 font-semibold w-fit">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span>{PROFILE.availability}</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 border border-slate-200 text-[11px] font-mono text-slate-600 w-fit">
                  <FaMapMarkerAlt size={11} className="text-rose-500" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] mb-3"
            >
              <span className="text-slate-900">{PROFILE.name.split(" ")[0]} </span>
              <span className="gradient-text">{PROFILE.name.split(" ").slice(1).join(" ")}</span>
            </h1>

            <p className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gradient-to-r from-violet-100/90 via-sky-100/90 to-emerald-100/80 border border-violet-200/70 font-mono text-xs sm:text-[13px] text-slate-800 font-semibold tracking-wide mb-4">
              {PROFILE.role}
            </p>

            <p className="max-w-[640px] text-base sm:text-[17px] text-slate-600 leading-relaxed mb-6 font-normal">
              {PROFILE.headline}
            </p>

            {/* Brand-colored Specialization Pills */}
            <div className="flex flex-wrap gap-1.5 mb-7" aria-label="Specializations">
              {SPECIALIZATIONS.map((item) => (
                <TechBadge key={item} label={item} />
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 mb-7">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-500 text-white text-[13px] font-semibold transition-all hover:shadow-lg hover:-translate-y-[1px] shadow-sm"
              >
                <span>View Projects</span>
                <FaArrowRight size={12} aria-hidden="true" />
              </a>
              <a
                href={PROFILE.resumePdf}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-white/95 border border-slate-200 text-slate-800 text-[13px] font-semibold transition-all hover:border-violet-300 hover:bg-violet-50/40 shadow-xs"
              >
                <FaFileAlt size={13} className="text-violet-600" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
              <div className="flex items-center gap-1.5 ml-1">
                <a
                  aria-label="GitHub Profile"
                  className="w-10 h-10 rounded-lg bg-white/95 border border-slate-200 flex items-center justify-center text-slate-700 hover:text-slate-900 hover:border-slate-400 hover:-translate-y-[1px] transition-all shadow-xs"
                  href={PROFILE.github}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <FaGithub size={17} aria-hidden="true" />
                </a>
                <a
                  aria-label="LinkedIn Profile"
                  className="w-10 h-10 rounded-lg bg-white/95 border border-slate-200 flex items-center justify-center text-[#0A66C2] hover:border-sky-300 hover:bg-sky-50 hover:-translate-y-[1px] transition-all shadow-xs"
                  href={PROFILE.linkedin}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <FaLinkedin size={17} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Verified Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full max-w-[660px]">
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className={`p-3 rounded-xl border ${stat.bg} ${stat.border} shadow-[0_1px_2px_rgba(15,23,42,0.03)]`}
                >
                  <div
                    className="font-mono text-xl font-bold leading-none mb-1"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-800 leading-tight">
                    {stat.label}
                  </div>
                  <div className="font-mono text-[10px] text-slate-500 mt-0.5">
                    {stat.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Live Deployments & Case Studies Index */}
          <aside className="w-full" aria-label="Engineering Focus Index">
            <div className="glass-card rounded-2xl border border-slate-200/90 overflow-hidden shadow-lg shadow-slate-200/50">
              <div className="h-1 w-full bg-gradient-to-r from-violet-600 via-sky-500 to-emerald-400" />
              <div className="p-4 sm:p-5">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200/80">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" aria-hidden="true" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" aria-hidden="true" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    <span className="font-mono text-xs font-semibold text-slate-800 ml-1">
                      deployments.index
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-violet-700 bg-violet-50 px-2 py-0.5 rounded-full border border-violet-200 font-semibold">
                    {PROJECTS.length} case studies
                  </span>
                </div>

                <div className="space-y-2">
                  {PROJECTS.map((project) => {
                    const theme = getCategoryTheme(project.category);
                    return (
                      <Link
                        key={project.slug}
                        to={`/projects/${project.slug}`}
                        className="block p-2.5 rounded-xl border border-slate-200/80 bg-white/90 hover:border-slate-300 hover:shadow-sm hover:-translate-y-[1px] transition-all group"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs font-mono mb-0.5">
                          <span className="font-semibold text-slate-900 group-hover:text-violet-700 flex items-center gap-2 min-w-0 truncate">
                            <span
                              className={`inline-block w-2 h-2 rounded-full shrink-0 ${
                                project.liveUrl ? "bg-emerald-500" : theme.dot
                              }`}
                              title={project.liveUrl ? "Deployed live on AWS" : project.category}
                              aria-hidden="true"
                            />
                            <span className="truncate">{project.indexTitle}</span>
                          </span>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full shrink-0 font-semibold border ${theme.softBg} ${theme.softText} ${theme.softBorder}`}
                          >
                            {project.indexTag}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 font-sans leading-snug m-0 truncate pl-4">
                          {project.indexSummary}
                        </p>
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-3.5 pt-3 border-t border-slate-200/80 flex items-center justify-between font-mono text-[11px] text-slate-600">
                  <span className="flex items-center gap-1.5 text-emerald-700 font-medium">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
                    <span>4 AWS EC2 apps live</span>
                  </span>
                  <span className="text-slate-800 font-semibold">
                    {PROJECTS.length} case studies
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Colorful Infinite Tech Logo Marquee */}
        <div className="mt-10 lg:mt-12 rounded-2xl border border-slate-200/80 bg-white/75 backdrop-blur-md py-3.5 px-4 overflow-hidden shadow-xs">
          <div className="tech-marquee-wrapper overflow-hidden">
            <div className="tech-marquee-track flex items-center gap-6 pr-6">
              {[...MARQUEE_TECHS, ...MARQUEE_TECHS].map((tech, idx) => {
                const Icon = tech.Icon;
                return (
                  <div
                    key={`${tech.label}-${idx}`}
                    className="inline-flex items-center gap-2 shrink-0 px-3 py-1.5 rounded-lg bg-slate-50/90 border border-slate-200/70"
                  >
                    <Icon size={16} style={{ color: tech.color }} aria-hidden="true" />
                    <span className="font-mono text-xs font-medium text-slate-700 whitespace-nowrap">
                      {tech.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

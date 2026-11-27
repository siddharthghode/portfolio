import React from "react";
import { Link } from "react-router-dom";
import { AiFillGithub, AiOutlineDownload } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { FiArrowRight, FiMapPin } from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";

const SPECIALIZATIONS = [
  "Backend Engineering",
  "Python & Django",
  "Linux & Systems Programming",
  "Database Engineering",
  "DevOps & Infrastructure",
];

const CORE_SYSTEMS_INDEX = [
  {
    title: "Backend & REST APIs",
    tag: "Django / DRF",
    desc: "40+ REST endpoints, RBAC isolation, Argon2, OTP & JWT rotation",
    to: "/projects/university-library-platform",
  },
  {
    title: "Linux & Systems Tooling",
    tag: "/proc · POSIX",
    desc: "Kernel socket parsing, cgroup inspection, safe signal escalation",
    to: "/projects/portpilot",
  },
  {
    title: "Auth & Session Security",
    tag: "JWT · SHA-256 · RBAC",
    desc: "13 DRF endpoints, hashed session keys, instant revocation & audit logs",
    to: "/projects/portfoliohub",
  },
  {
    title: "Containers & Kubernetes",
    tag: "Docker · Helm · K8s",
    desc: "48 manifests, Kustomize overlays, non-root & NetworkPolicies",
    to: "/projects/kubepulse",
  },
];

function Hero() {
  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="eng-container hero-grid">
        <div>
          <div className="hero-meta-row">
            <span className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              {PROFILE.availability}
            </span>
            <span className="location-pill">
              <FiMapPin size={13} aria-hidden="true" />
              {PROFILE.location}
            </span>
          </div>

          <h1 id="hero-heading" className="hero-title">
            {PROFILE.name}
          </h1>
          <p className="hero-role">{PROFILE.role}</p>
          <p className="hero-statement">“{PROFILE.headline}”</p>

          <div className="hero-actions">
            <a href="#projects" className="btn-eng btn-eng-primary">
              <span>View Projects</span>
              <FiArrowRight size={15} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.resumePdf}
              download={PROFILE.resumeFileName}
              className="btn-eng btn-eng-secondary"
            >
              <AiOutlineDownload size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-eng btn-eng-ghost"
            >
              <AiFillGithub size={16} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-eng btn-eng-ghost"
            >
              <FaLinkedinIn size={14} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>

          <div className="hero-specializations" aria-label="Specializations">
            {SPECIALIZATIONS.map((item) => (
              <span key={item} className="spec-chip">
                {item}
              </span>
            ))}
          </div>
        </div>

        <aside className="hero-spec-panel" aria-label="Engineering Focus Index">
          <div className="hero-spec-header">
            <span>engineering.index</span>
            <span>5 case studies</span>
          </div>
          <div className="hero-spec-list">
            {CORE_SYSTEMS_INDEX.map((entry) => (
              <Link key={entry.title} to={entry.to} className="hero-spec-item">
                <div className="hero-spec-top">
                  <span>{entry.title}</span>
                  <span className="hero-spec-tag">{entry.tag}</span>
                </div>
                <span className="hero-spec-desc">{entry.desc}</span>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Hero;

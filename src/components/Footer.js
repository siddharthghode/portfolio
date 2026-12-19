import React from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaFileAlt } from "react-icons/fa";
import { PROFILE } from "../data/portfolioData";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 w-full border-t border-slate-200/80 bg-white/80 backdrop-blur-md">
      <div className="h-[2px] w-full bg-gradient-to-r from-violet-600 via-sky-500 to-emerald-500 opacity-70" />
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-xs text-slate-600">
          <span className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-600 to-sky-500 text-white font-mono text-[10px] font-bold flex items-center justify-center">
            {PROFILE.initials}
          </span>
          <span>
            © {year} <strong className="text-slate-900">{PROFILE.name}</strong> · {PROFILE.location}. Built for Cloud, DevOps &amp; Systems.
          </span>
        </div>
        <nav
          className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-600"
          aria-label="Footer Links"
        >
          <a
            className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors"
            href={PROFILE.github}
            rel="noopener noreferrer"
            target="_blank"
          >
            <FaGithub size={13} aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            className="inline-flex items-center gap-1.5 hover:text-[#0A66C2] transition-colors"
            href={PROFILE.linkedin}
            rel="noopener noreferrer"
            target="_blank"
          >
            <FaLinkedin size={13} aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            className="hover:text-violet-700 transition-colors"
            href={`mailto:${PROFILE.email}`}
          >
            {PROFILE.email}
          </a>
          <Link
            to="/resume"
            className="inline-flex items-center gap-1 text-violet-700 font-semibold hover:underline"
          >
            <FaFileAlt size={11} aria-hidden="true" />
            <span>Resume</span>
          </Link>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;

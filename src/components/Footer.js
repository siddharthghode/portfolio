import React from "react";
import { Link } from "react-router-dom";
import { PROFILE } from "../data/portfolioData";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 w-full border-t border-border-subtle bg-white/80 backdrop-blur-sm py-8">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-text-muted">
          <span>
            © {year} {PROFILE.name} · {PROFILE.location}. Engineered with precision.
          </span>
        </div>
        <nav
          className="flex flex-wrap items-center gap-5 text-xs font-mono text-text-muted"
          aria-label="Footer Links"
        >
          <a
            className="hover:text-text-primary transition-colors"
            href={PROFILE.github}
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub
          </a>
          <a
            className="hover:text-text-primary transition-colors"
            href={PROFILE.linkedin}
            rel="noopener noreferrer"
            target="_blank"
          >
            LinkedIn
          </a>
          <a
            className="hover:text-text-primary transition-colors"
            href={`mailto:${PROFILE.email}`}
          >
            {PROFILE.email}
          </a>
          <Link to="/resume" className="text-primary hover:underline">
            Resume
          </Link>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;

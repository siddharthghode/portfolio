import React from "react";
import { Link } from "react-router-dom";
import { PROFILE } from "../data/portfolioData";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="eng-footer">
      <div className="eng-container eng-footer-inner">
        <div className="eng-footer-copy">
          © {year} {PROFILE.name} · {PROFILE.location}
        </div>
        <nav className="eng-footer-links" aria-label="Footer Links">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          <Link to="/resume">Resume</Link>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;

import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AiFillGithub, AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { FiFileText } from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Engineering", to: "/engineering" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="eng-navbar">
      <div className="eng-container eng-navbar-inner">
        <Link to="/" className="eng-brand" onClick={closeMenu}>
          <span className="eng-brand-mark" aria-hidden="true">
            {PROFILE.initials}
          </span>
          <span>{PROFILE.name}</span>
        </Link>

        <nav className="eng-nav-links" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `eng-nav-link ${isActive ? "active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="eng-nav-actions">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-eng btn-eng-ghost btn-eng-sm"
            aria-label="Siddharth Ghode on GitHub"
          >
            <AiFillGithub size={16} aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <Link
            to="/resume"
            className="btn-eng btn-eng-secondary btn-eng-sm"
          >
            <FiFileText size={15} aria-hidden="true" />
            <span>Resume</span>
          </Link>
        </div>

        <button
          type="button"
          className="eng-mobile-toggle"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <AiOutlineClose size={18} /> : <AiOutlineMenu size={18} />}
        </button>
      </div>

      <div className={`eng-mobile-menu ${mobileOpen ? "open" : ""}`}>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            onClick={closeMenu}
            className={({ isActive }) =>
              `eng-nav-link ${isActive ? "active" : ""}`
            }
          >
            {item.label}
          </NavLink>
        ))}
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginTop: "8px",
            paddingTop: "10px",
            borderTop: "1px solid var(--border-subtle)",
          }}
        >
          <Link
            to="/resume"
            onClick={closeMenu}
            className="btn-eng btn-eng-secondary btn-eng-sm"
          >
            <FiFileText size={15} aria-hidden="true" />
            <span>Resume</span>
          </Link>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="btn-eng btn-eng-ghost btn-eng-sm"
          >
            <AiFillGithub size={16} aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}

export default NavBar;

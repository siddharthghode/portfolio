import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { PROFILE } from "../data/portfolioData";

const NAV_ITEMS = [
  { label: "Home", to: "/", hash: "home" },
  { label: "Projects", to: "/projects", hash: "projects" },
  { label: "Engineering", to: "/engineering", hash: "engineering" },
  { label: "Skills", to: "/#skills", hash: "skills" },
  { label: "About", to: "/about", hash: "about" },
  { label: "Contact", to: "/contact", hash: "contact" },
];

function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => setMobileOpen(false);

  const handleNavClick = (e, item) => {
    closeMenu();
    if (location.pathname === "/") {
      e.preventDefault();
      const target = document.getElementById(item.hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      } else if (item.hash === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (item.hash === "skills") {
      e.preventDefault();
      navigate("/#skills");
    }
  };

  const isActiveItem = (item) => {
    if (location.pathname === "/") {
      if (item.hash === "home" && !location.hash) return true;
      return location.hash === `#${item.hash}`;
    }
    if (item.to === "/") return false;
    return location.pathname.startsWith(item.to);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-border-subtle">
      <div className="h-16 max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-2.5 group text-inherit no-underline"
        >
          <div className="w-7 h-7 rounded-[4px] bg-surface-subtle border border-border-subtle flex items-center justify-center font-mono text-[11px] font-semibold text-text-primary transition-colors group-hover:border-primary">
            {PROFILE.initials}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-[15px] tracking-tight text-text-primary">
              {PROFILE.name}
            </span>
            <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-accent-tint text-primary font-medium tracking-wide">
              {PROFILE.badge}
            </span>
          </div>
        </Link>

        <nav
          className="hidden md:flex items-center gap-1 text-[13px] font-medium text-text-muted"
          aria-label="Main Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActiveItem(item);
            return (
              <Link
                key={item.label}
                to={item.to}
                onClick={(e) => handleNavClick(e, item)}
                className={`px-3 py-1.5 rounded-md hover:text-text-primary hover:bg-surface-subtle transition-colors ${
                  active ? "text-text-primary bg-surface-subtle/60" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            aria-label="GitHub Profile"
            className="p-2 rounded-md text-text-muted hover:text-text-primary hover:bg-surface-subtle transition-colors flex items-center justify-center border border-transparent hover:border-border-subtle"
            href={PROFILE.github}
            rel="noopener noreferrer"
            target="_blank"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>

          <Link
            to="/resume"
            className="h-8 px-3 inline-flex items-center gap-1.5 rounded-md bg-primary-container text-on-primary text-[12px] font-medium transition-colors hover:bg-accent-hover shadow-sm"
          >
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              description
            </span>
            <span>Resume</span>
          </Link>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-md bg-surface-subtle border border-border-subtle text-text-primary"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-border-subtle px-4 py-3 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={(e) => handleNavClick(e, item)}
              className={`px-3 py-2 rounded-md text-[13px] font-medium transition-colors ${
                isActiveItem(item)
                  ? "text-text-primary bg-surface-subtle"
                  : "text-text-muted hover:text-text-primary hover:bg-surface-subtle"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

export default NavBar;

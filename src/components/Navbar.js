import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaGithub, FaFileAlt } from "react-icons/fa";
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
    <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_1px_12px_rgba(15,23,42,0.04)]">
      <div className="h-[2px] w-full bg-gradient-to-r from-violet-600 via-sky-500 to-emerald-500" />
      <div className="h-[62px] max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-2.5 group text-inherit no-underline"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 via-indigo-600 to-sky-500 flex items-center justify-center font-mono text-[11px] font-bold text-white shadow-sm group-hover:scale-105 transition-transform">
            {PROFILE.initials}
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-[15px] tracking-tight text-slate-900">
              {PROFILE.name}
            </span>
            <span className="hidden sm:inline-flex font-mono text-[10px] px-2 py-0.5 rounded-full bg-gradient-to-r from-violet-50 to-sky-50 border border-violet-200/80 text-violet-700 font-semibold tracking-wide">
              {PROFILE.badge}
            </span>
          </div>
        </Link>

        <nav
          className="hidden md:flex items-center gap-1 text-[13px] font-medium text-slate-600 bg-slate-100/80 p-1 rounded-full border border-slate-200/70"
          aria-label="Main Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActiveItem(item);
            return (
              <Link
                key={item.label}
                to={item.to}
                onClick={(e) => handleNavClick(e, item)}
                className={`px-3.5 py-1 rounded-full transition-all ${
                  active
                    ? "bg-white text-violet-700 font-semibold shadow-xs"
                    : "hover:text-slate-900 hover:bg-white/60"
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
            className="w-8 h-8 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors flex items-center justify-center border border-transparent hover:border-slate-200"
            href={PROFILE.github}
            rel="noopener noreferrer"
            target="_blank"
          >
            <FaGithub size={16} aria-hidden="true" />
          </a>

          <Link
            to="/resume"
            className="h-8 px-3.5 inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-500 text-white text-[12px] font-semibold transition-all hover:opacity-95 hover:shadow-md shadow-xs"
          >
            <FaFileAlt size={12} aria-hidden="true" />
            <span>Resume</span>
          </Link>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 text-slate-800"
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
        <div className="md:hidden bg-white/95 backdrop-blur-lg border-b border-slate-200 px-4 py-3 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={(e) => handleNavClick(e, item)}
              className={`px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                isActiveItem(item)
                  ? "text-violet-700 bg-violet-50 font-semibold"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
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

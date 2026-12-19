import React, { useState } from "react";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaFileAlt,
  FaCopy,
  FaCheck,
  FaPaperPlane,
  FaExternalLinkAlt,
  FaDownload,
} from "react-icons/fa";
import { PROFILE } from "../../data/portfolioData";

function ContactSection({ standalone = false }) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      }
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      formState.subject.trim() || `Portfolio Inquiry from ${formState.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmittedNotice(
      "Message prepared! Your default email client has been opened."
    );
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={`w-full border-t border-slate-200/70 py-14 lg:py-20 bg-white/45 backdrop-blur-[2px] ${
        standalone ? "border-t-0 py-12 lg:py-16" : ""
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-[680px] mb-8 lg:mb-10">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full font-semibold tracking-wider mb-3">
            <span>05</span>
            <span className="text-rose-300">/</span>
            <span>GET IN TOUCH</span>
          </div>
          {standalone ? (
            <h1
              id="contact-heading"
              className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
            >
              Contact &amp; <span className="gradient-text">Collaboration</span>
            </h1>
          ) : (
            <h2
              id="contact-heading"
              className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
            >
              Contact &amp; <span className="gradient-text">Collaboration</span>
            </h2>
          )}
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            Open to DevOps, Cloud Engineering, SRE, and Backend Software Engineering roles,
            infrastructure reviews, and technical collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 space-y-3">
            <div className="glass-card p-4 rounded-2xl border border-slate-200/90 flex items-center justify-between gap-3 shadow-xs hover:border-rose-300 transition-colors">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center shrink-0">
                  <FaEnvelope size={16} className="text-rose-600" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] text-slate-500 uppercase font-semibold block">
                    Direct Email
                  </span>
                  <a
                    className="text-xs font-mono text-slate-900 font-semibold hover:text-rose-600 transition-colors break-all"
                    href={`mailto:${PROFILE.email}`}
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 border border-slate-200 font-mono text-[10px] font-semibold text-slate-700 hover:bg-slate-200 shrink-0 transition-colors"
              >
                {copiedEmail ? (
                  <>
                    <FaCheck size={9} className="text-emerald-600" aria-hidden="true" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <FaCopy size={9} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <a
              className="glass-card p-4 rounded-2xl border border-slate-200/90 flex items-center justify-between shadow-xs hover:border-slate-400 hover:-translate-y-[1px] transition-all group"
              href={PROFILE.github}
              rel="noopener noreferrer"
              target="_blank"
            >
              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                  <FaGithub size={17} className="text-slate-900" aria-hidden="true" />
                </span>
                <div>
                  <span className="font-mono text-[10px] text-slate-500 uppercase font-semibold block">
                    GitHub
                  </span>
                  <span className="text-xs font-mono text-slate-900 font-semibold group-hover:text-violet-700 transition-colors">
                    github.com/siddharthghode
                  </span>
                </div>
              </div>
              <FaExternalLinkAlt size={11} className="text-slate-400 group-hover:text-slate-900" aria-hidden="true" />
            </a>

            <a
              className="glass-card p-4 rounded-2xl border border-slate-200/90 flex items-center justify-between shadow-xs hover:border-sky-300 hover:-translate-y-[1px] transition-all group"
              href={PROFILE.linkedin}
              rel="noopener noreferrer"
              target="_blank"
            >
              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center shrink-0">
                  <FaLinkedin size={17} className="text-[#0A66C2]" aria-hidden="true" />
                </span>
                <div>
                  <span className="font-mono text-[10px] text-slate-500 uppercase font-semibold block">
                    LinkedIn
                  </span>
                  <span className="text-xs font-mono text-slate-900 font-semibold group-hover:text-[#0A66C2] transition-colors">
                    Siddharth Ghode
                  </span>
                </div>
              </div>
              <FaExternalLinkAlt size={11} className="text-slate-400 group-hover:text-[#0A66C2]" aria-hidden="true" />
            </a>

            <a
              className="glass-card p-4 rounded-2xl border border-slate-200/90 flex items-center justify-between shadow-xs hover:border-violet-300 hover:-translate-y-[1px] transition-all group"
              download={PROFILE.resumeFileName}
              href={PROFILE.resumePdf}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-violet-50 border border-violet-200 flex items-center justify-center shrink-0">
                  <FaFileAlt size={15} className="text-violet-600" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] text-slate-500 uppercase font-semibold block">
                    Curriculum Vitae
                  </span>
                  <span className="text-xs font-mono text-slate-900 font-semibold group-hover:text-violet-700 transition-colors truncate block">
                    Download PDF ({PROFILE.resumeFileName})
                  </span>
                </div>
              </div>
              <FaDownload size={12} className="text-slate-400 group-hover:text-violet-700 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 glass-card rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm">
            <div className="h-1.5 w-full bg-gradient-to-r from-violet-600 via-sky-500 to-emerald-400" />
            <form className="p-6 space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    className="font-mono text-xs text-slate-800 font-semibold block"
                    htmlFor="contact-name"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Alex Chen"
                    value={formState.name}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-200 bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-100 focus:outline-none transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    className="font-mono text-xs text-slate-800 font-semibold block"
                    htmlFor="contact-email"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-200 bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-100 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  className="font-mono text-xs text-slate-800 font-semibold block"
                  htmlFor="contact-subject"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="DevOps / Backend Engineering Opportunity"
                  value={formState.subject}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-200 bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-100 focus:outline-none transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  className="font-mono text-xs text-slate-800 font-semibold block"
                  htmlFor="contact-message"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  required
                  placeholder="Hello Siddharth, we're scaling our AWS infrastructure and backend platform..."
                  value={formState.message}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-200 bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-100 focus:outline-none resize-none transition-all"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-500 text-white text-xs font-mono font-semibold hover:shadow-md transition-all shadow-xs"
                >
                  <span>Compose Email / Send</span>
                  <FaPaperPlane size={11} aria-hidden="true" />
                </button>
                <span className="font-mono text-[11px] text-emerald-700 font-medium">
                  Response in &lt; 24h
                </span>
              </div>

              {submittedNotice && (
                <div
                  role="status"
                  className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-medium"
                >
                  ✓ {submittedNotice}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;

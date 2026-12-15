import React, { useState } from "react";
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
      className={`w-full border-t border-border-subtle py-14 lg:py-20 bg-surface-subtle/75 ${
        standalone ? "border-t-0 py-12 lg:py-16" : ""
      }`}
    >
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-[640px] mb-8 lg:mb-10">
          <div className="flex items-center gap-2 font-mono text-xs text-primary font-semibold tracking-wider mb-2">
            <span>05</span>
            <span className="text-border-strong">/</span>
            <span>GET IN TOUCH</span>
          </div>
          {standalone ? (
            <h1
              id="contact-heading"
              className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight"
            >
              Contact &amp; Collaboration
            </h1>
          ) : (
            <h2
              id="contact-heading"
              className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight"
            >
              Contact &amp; Collaboration
            </h2>
          )}
          <p className="text-sm text-text-muted mt-1.5 leading-relaxed">
            Direct channels for engineering opportunities, backend discussions,
            and technical collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 space-y-3">
            <div className="p-4 rounded-lg bg-surface-card border border-border-subtle flex items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="material-symbols-outlined text-primary text-[20px] shrink-0"
                  aria-hidden="true"
                >
                  mail
                </span>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] text-text-muted uppercase block">
                    Direct Email
                  </span>
                  <a
                    className="text-xs font-mono text-text-primary font-medium hover:text-primary transition-colors break-all"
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
                className="px-2 py-1 rounded bg-surface-subtle border border-border-subtle font-mono text-[10px] text-text-muted hover:text-text-primary shrink-0"
              >
                {copiedEmail ? "Copied!" : "Copy"}
              </button>
            </div>

            <a
              className="p-4 rounded-lg bg-surface-card border border-border-subtle flex items-center justify-between shadow-xs hover:border-border-strong transition-all group"
              href={PROFILE.github}
              rel="noopener noreferrer"
              target="_blank"
            >
              <div className="flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-primary text-[20px]"
                  aria-hidden="true"
                >
                  code
                </span>
                <div>
                  <span className="font-mono text-[10px] text-text-muted uppercase block">
                    GitHub
                  </span>
                  <span className="text-xs font-mono text-text-primary font-medium group-hover:text-primary transition-colors">
                    github.com/siddharthghode
                  </span>
                </div>
              </div>
              <span
                className="material-symbols-outlined text-[16px] text-text-muted group-hover:text-text-primary"
                aria-hidden="true"
              >
                arrow_outward
              </span>
            </a>

            <a
              className="p-4 rounded-lg bg-surface-card border border-border-subtle flex items-center justify-between shadow-xs hover:border-border-strong transition-all group"
              href={PROFILE.linkedin}
              rel="noopener noreferrer"
              target="_blank"
            >
              <div className="flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-primary text-[20px]"
                  aria-hidden="true"
                >
                  work
                </span>
                <div>
                  <span className="font-mono text-[10px] text-text-muted uppercase block">
                    LinkedIn
                  </span>
                  <span className="text-xs font-mono text-text-primary font-medium group-hover:text-primary transition-colors">
                    Siddharth Ghode
                  </span>
                </div>
              </div>
              <span
                className="material-symbols-outlined text-[16px] text-text-muted group-hover:text-text-primary"
                aria-hidden="true"
              >
                arrow_outward
              </span>
            </a>

            <a
              className="p-4 rounded-lg bg-surface-card border border-border-subtle flex items-center justify-between shadow-xs hover:border-border-strong transition-all group"
              download={PROFILE.resumeFileName}
              href={PROFILE.resumePdf}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="material-symbols-outlined text-primary text-[20px] shrink-0"
                  aria-hidden="true"
                >
                  description
                </span>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] text-text-muted uppercase block">
                    Curriculum Vitae
                  </span>
                  <span className="text-xs font-mono text-text-primary font-medium group-hover:text-primary transition-colors truncate block">
                    Download PDF ({PROFILE.resumeFileName})
                  </span>
                </div>
              </div>
              <span
                className="material-symbols-outlined text-[16px] text-text-muted group-hover:text-text-primary shrink-0"
                aria-hidden="true"
              >
                download
              </span>
            </a>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 bg-surface-card rounded-lg border border-border-subtle p-6 shadow-xs">
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label
                    className="font-mono text-xs text-text-primary font-medium block"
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
                    className="w-full px-3 py-2 text-xs rounded border border-border-subtle bg-surface-canvas focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label
                    className="font-mono text-xs text-text-primary font-medium block"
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
                    className="w-full px-3 py-2 text-xs rounded border border-border-subtle bg-surface-canvas focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label
                  className="font-mono text-xs text-text-primary font-medium block"
                  htmlFor="contact-subject"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Backend Engineering Opportunity / Systems Discussion"
                  value={formState.subject}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-xs rounded border border-border-subtle bg-surface-canvas focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label
                  className="font-mono text-xs text-text-primary font-medium block"
                  htmlFor="contact-message"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  required
                  placeholder="Hello Siddharth, we're building distributed systems and would like to talk..."
                  value={formState.message}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-xs rounded border border-border-subtle bg-surface-canvas focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none resize-none"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded bg-primary-container text-on-primary text-xs font-mono font-medium hover:bg-accent-hover transition-colors shadow-xs"
                >
                  <span>Compose Email / Send</span>
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    send
                  </span>
                </button>
                <span className="font-mono text-[11px] text-text-muted">
                  Response in &lt; 24h
                </span>
              </div>

              {submittedNotice && (
                <div
                  role="status"
                  className="p-3 rounded bg-accent-tint border border-primary/20 text-primary text-xs font-mono"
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

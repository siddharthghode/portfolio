import React, { useState } from "react";
import { AiFillGithub, AiOutlineDownload, AiOutlineMail } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { FiCheck, FiCopy, FiSend } from "react-icons/fi";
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
      "Opened your default email client with the composed message."
    );
  };

  return (
    <section
      id="contact"
      className={`eng-section ${standalone ? "eng-section-compact" : ""}`}
      aria-labelledby="contact-heading"
    >
      <div className="eng-container">
        <div className="section-header">
          <span className="section-eyebrow">Get In Touch</span>
          {standalone ? (
            <h1 id="contact-heading" className="section-title">
              Contact
            </h1>
          ) : (
            <h2 id="contact-heading" className="section-title">
              Contact
            </h2>
          )}
          <p className="section-subtitle">
            Open to backend engineering, systems development, and software
            infrastructure roles. Reach out directly via email or GitHub/LinkedIn.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-panel">
            <h3
              style={{
                margin: "0 0 16px",
                fontSize: "1rem",
                fontWeight: 600,
                color: "var(--text-primary)",
              }}
            >
              Direct Channels
            </h3>
            <div className="contact-channels">
              <div className="contact-channel-item">
                <div>
                  <div className="fact-label">Email</div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    style={{
                      fontSize: "0.875rem",
                      color: "var(--text-primary)",
                      wordBreak: "break-all",
                    }}
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-eng btn-eng-ghost btn-eng-sm"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <FiCheck size={14} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <FiCopy size={14} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-item"
              >
                <div>
                  <div className="fact-label">GitHub</div>
                  <div style={{ fontSize: "0.875rem", color: "var(--text-primary)" }}>
                    github.com/siddharthghode
                  </div>
                </div>
                <AiFillGithub size={18} color="#a1a1aa" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-item"
              >
                <div>
                  <div className="fact-label">LinkedIn</div>
                  <div style={{ fontSize: "0.875rem", color: "var(--text-primary)" }}>
                    Siddharth Ghode
                  </div>
                </div>
                <FaLinkedinIn size={16} color="#a1a1aa" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumePdf}
                download={PROFILE.resumeFileName}
                className="contact-channel-item"
              >
                <div>
                  <div className="fact-label">Resume</div>
                  <div style={{ fontSize: "0.875rem", color: "var(--text-primary)" }}>
                    Download PDF ({PROFILE.resumeFileName})
                  </div>
                </div>
                <AiOutlineDownload size={18} color="#a78bfa" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="contact-panel">
            <h3
              style={{
                margin: "0 0 16px",
                fontSize: "1rem",
                fontWeight: 600,
                color: "var(--text-primary)",
              }}
            >
              Send a Message
            </h3>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={formState.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={formState.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Backend Engineering Opportunity"
                  value={formState.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  required
                  placeholder="Share role details, project questions, or a time to connect..."
                  value={formState.message}
                  onChange={handleChange}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                }}
              >
                <button type="submit" className="btn-eng btn-eng-primary">
                  <FiSend size={14} aria-hidden="true" />
                  <span>Compose Email</span>
                </button>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="btn-eng btn-eng-ghost btn-eng-sm"
                >
                  <AiOutlineMail size={15} aria-hidden="true" />
                  <span>Direct mailto</span>
                </a>
              </div>

              {submittedNotice && (
                <p
                  role="status"
                  style={{
                    margin: "4px 0 0",
                    fontSize: "0.82rem",
                    color: "var(--success)",
                  }}
                >
                  {submittedNotice}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;

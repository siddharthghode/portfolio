import React, { useState, useEffect } from "react";
import { AiOutlineDownload } from "react-icons/ai";
import { FiExternalLink } from "react-icons/fi";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import { PROFILE } from "../../data/portfolioData";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function ResumeNew() {
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );
  const [numPages, setNumPages] = useState(null);
  const [pdfError, setPdfError] = useState(false);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const pageWidth = width > 900 ? 780 : Math.max(width - 64, 280);

  return (
    <section
      className="eng-section eng-section-compact"
      aria-labelledby="resume-heading"
    >
      <div className="eng-container">
        <div
          className="section-header"
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <div>
            <span className="section-eyebrow">Curriculum Vitae</span>
            <h1 id="resume-heading" className="section-title">
              Resume
            </h1>
            <p className="section-subtitle">
              Siddharth Ghode — Backend &amp; Full-Stack Software Engineer
            </p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <a
              href={PROFILE.resumePdf}
              download={PROFILE.resumeFileName}
              className="btn-eng btn-eng-primary"
            >
              <AiOutlineDownload size={16} aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-eng btn-eng-secondary"
            >
              <FiExternalLink size={15} aria-hidden="true" />
              <span>Open in New Tab</span>
            </a>
          </div>
        </div>

        <div className="resume-viewer-card">
          {!pdfError ? (
            <Document
              file={PROFILE.resumePdf}
              onLoadSuccess={({ numPages: count }) => setNumPages(count)}
              onLoadError={() => setPdfError(true)}
              loading={
                <p style={{ margin: 0, color: "var(--text-secondary)" }}>
                  Loading resume preview...
                </p>
              }
            >
              {numPages &&
                Array.from({ length: numPages }, (_, i) => (
                  <div
                    key={i + 1}
                    className="resume-pdf-page"
                    style={{ marginBottom: i + 1 < numPages ? "16px" : 0 }}
                  >
                    <Page pageNumber={i + 1} width={pageWidth} />
                  </div>
                ))}
            </Document>
          ) : (
            <p style={{ margin: 0, color: "var(--text-secondary)" }}>
              Inline preview unavailable. Use the Download PDF or Open in New Tab
              buttons above to view the resume.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default ResumeNew;

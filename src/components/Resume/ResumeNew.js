import React, { useState, useEffect } from "react";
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
      aria-labelledby="resume-heading"
      className="w-full py-12 bg-surface-canvas"
    >
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-primary font-semibold tracking-wider mb-2">
              <span>CV</span>
              <span className="text-border-strong">/</span>
              <span>CURRICULUM VITAE</span>
            </div>
            <h1
              id="resume-heading"
              className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight"
            >
              Resume
            </h1>
            <p className="text-sm text-text-muted mt-1.5">
              {PROFILE.name} — {PROFILE.role}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={PROFILE.resumePdf}
              download={PROFILE.resumeFileName}
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md bg-primary-container text-on-primary text-xs font-medium hover:bg-accent-hover transition-colors shadow-xs"
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                download
              </span>
              <span>Download PDF</span>
            </a>
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md bg-surface-card border border-border-subtle text-text-primary text-xs font-medium hover:bg-surface-subtle hover:border-border-strong transition-colors shadow-xs"
            >
              <span className="material-symbols-outlined text-[15px] text-text-muted" aria-hidden="true">
                open_in_new
              </span>
              <span>Open in New Tab</span>
            </a>
          </div>
        </div>

        <div className="p-6 rounded-lg border border-border-subtle bg-surface-subtle flex flex-col items-center gap-5">
          {!pdfError ? (
            <Document
              file={PROFILE.resumePdf}
              onLoadSuccess={({ numPages: count }) => setNumPages(count)}
              onLoadError={() => setPdfError(true)}
              loading={
                <p className="m-0 text-xs text-text-muted">
                  Loading resume preview...
                </p>
              }
            >
              {numPages &&
                Array.from({ length: numPages }, (_, i) => (
                  <div
                    key={i + 1}
                    className="resume-pdf-page border border-border-subtle rounded overflow-hidden bg-white shadow-sm max-w-full"
                    style={{ marginBottom: i + 1 < numPages ? "16px" : 0 }}
                  >
                    <Page pageNumber={i + 1} width={pageWidth} />
                  </div>
                ))}
            </Document>
          ) : (
            <p className="m-0 text-xs text-text-muted">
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

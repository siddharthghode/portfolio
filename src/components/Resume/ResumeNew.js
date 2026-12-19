import React, { useState, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { FaDownload, FaExternalLinkAlt } from "react-icons/fa";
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
      className="w-full py-12 bg-white/45 backdrop-blur-[2px]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-violet-700 bg-violet-50 border border-violet-200 px-2.5 py-0.5 rounded-full font-semibold tracking-wider mb-3">
              <span>CV</span>
              <span className="text-violet-300">/</span>
              <span>CURRICULUM VITAE</span>
            </div>
            <h1
              id="resume-heading"
              className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
            >
              <span className="gradient-text">Resume</span>
            </h1>
            <p className="text-sm text-slate-600 mt-1.5">
              {PROFILE.name} — {PROFILE.role}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={PROFILE.resumePdf}
              download={PROFILE.resumeFileName}
              className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-500 text-white text-xs font-semibold hover:shadow-md transition-all shadow-xs"
            >
              <FaDownload size={12} aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-white border border-slate-200 text-slate-800 text-xs font-semibold hover:border-slate-300 hover:bg-slate-50 transition-colors shadow-xs"
            >
              <FaExternalLinkAlt size={11} className="text-slate-500" aria-hidden="true" />
              <span>Open in New Tab</span>
            </a>
          </div>
        </div>

        <div className="glass-card rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm">
          <div className="h-1.5 w-full bg-gradient-to-r from-violet-600 via-sky-500 to-emerald-400" />
          <div className="p-6 flex flex-col items-center gap-5">
            {!pdfError ? (
              <Document
                file={PROFILE.resumePdf}
                onLoadSuccess={({ numPages: count }) => setNumPages(count)}
                onLoadError={() => setPdfError(true)}
                loading={
                  <p className="m-0 text-xs text-slate-500 font-mono">
                    Loading resume preview...
                  </p>
                }
              >
                {numPages &&
                  Array.from({ length: numPages }, (_, i) => (
                    <div
                      key={i + 1}
                      className="resume-pdf-page border border-slate-200 rounded-lg overflow-hidden bg-white shadow-md max-w-full"
                      style={{ marginBottom: i + 1 < numPages ? "16px" : 0 }}
                    >
                      <Page pageNumber={i + 1} width={pageWidth} />
                    </div>
                  ))}
              </Document>
            ) : (
              <p className="m-0 text-xs text-slate-600">
                Inline preview unavailable. Use the Download PDF or Open in New Tab
                buttons above to view the resume.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ResumeNew;

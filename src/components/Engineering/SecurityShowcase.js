import React from "react";
import { FaShieldAlt, FaCheckCircle, FaFlask, FaArrowRight } from "react-icons/fa";
import { SECURITY_PROFILE } from "../../data/portfolioData";
import { TechBadge } from "../TechIcon/TechIcon";

const LAYER_TONES = {
  sky: "bg-sky-50 border-sky-200 text-sky-900",
  violet: "bg-violet-50 border-violet-200 text-violet-900",
  amber: "bg-amber-50 border-amber-200 text-amber-900",
  emerald: "bg-emerald-50 border-emerald-200 text-emerald-900",
  rose: "bg-rose-50 border-rose-200 text-rose-900",
};

function SecurityShowcase() {
  return (
    <div id="security" className="mt-12 pt-10 border-t border-slate-200/80 scroll-mt-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
        <div className="max-w-[700px]">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full font-semibold tracking-wider mb-2.5">
            <FaShieldAlt size={11} aria-hidden="true" />
            <span>SECURITY &amp; DEVSECOPS</span>
          </div>
          <h3 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight m-0">
            Security Posture &amp; <span className="gradient-text">DevSecOps Stack</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1.5 mb-0 leading-relaxed">
            {SECURITY_PROFILE.summary}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 font-mono text-[11px] shrink-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold">
            <FaCheckCircle size={11} aria-hidden="true" />
            <span>Hands-On (Implemented)</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-violet-50 border border-violet-200 text-violet-700 font-semibold">
            <FaFlask size={10} aria-hidden="true" />
            <span>Researched / Explored</span>
          </span>
        </div>
      </div>

      {/* 6 Security Domains */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-7">
        {SECURITY_PROFILE.domains.map((domain) => (
          <article
            key={domain.id}
            className="glass-card rounded-2xl border border-slate-200/90 overflow-hidden hover:shadow-md transition-all"
          >
            <div className={`h-1 w-full bg-gradient-to-r ${domain.bar}`} />
            <div className="p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h4 className="text-sm font-bold text-slate-900 m-0">
                  {domain.title}
                </h4>
                <span
                  className={`font-mono text-[10px] px-2 py-0.5 rounded-full border font-semibold shrink-0 ${domain.softBg} ${domain.softText} ${domain.softBorder}`}
                >
                  {domain.status}
                </span>
              </div>
              <ul className="space-y-1.5 pl-4 m-0 list-disc text-xs text-slate-600 leading-relaxed">
                {domain.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {/* Hands-On vs Researched Tools Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-7">
        <div className="lg:col-span-5 glass-card rounded-2xl border border-emerald-200/90 overflow-hidden shadow-xs">
          <div className="px-5 py-3 bg-emerald-50/90 border-b border-emerald-200/80 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-emerald-800 uppercase tracking-wider">
              <FaCheckCircle size={13} aria-hidden="true" />
              <span>Hands-On Tools Used</span>
            </span>
            <span className="font-mono text-[10px] font-bold text-emerald-700 bg-white px-2 py-0.5 rounded-full border border-emerald-200">
              {SECURITY_PROFILE.handsOnTools.length}
            </span>
          </div>
          <div className="p-5 flex flex-wrap gap-1.5">
            {SECURITY_PROFILE.handsOnTools.map((tool) => (
              <TechBadge key={tool} label={tool} />
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 glass-card rounded-2xl border border-violet-200/90 overflow-hidden shadow-xs">
          <div className="px-5 py-3 bg-violet-50/90 border-b border-violet-200/80 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-violet-800 uppercase tracking-wider">
              <FaFlask size={12} aria-hidden="true" />
              <span>Researched DevSecOps &amp; CloudSec Tools</span>
            </span>
            <span className="font-mono text-[10px] font-semibold text-violet-700 bg-white px-2 py-0.5 rounded-full border border-violet-200">
              Explored
            </span>
          </div>
          <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SECURITY_PROFILE.researchedGroups.map((grp) => (
              <div
                key={grp.label}
                className={`p-3 rounded-xl border ${grp.softBg} ${grp.softBorder}`}
              >
                <span
                  className="font-mono text-[10px] uppercase tracking-wider font-bold block mb-2"
                  style={{ color: grp.color }}
                >
                  {grp.label}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {grp.tools.map((tool) => (
                    <TechBadge key={tool} label={tool} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AWS Secure Deployment Architecture + Next DevSecOps Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 glass-card rounded-2xl border border-slate-200/90 p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
            <h4 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider m-0">
              AWS Secure Deployment Architecture
            </h4>
            <span className="font-mono text-[10px] text-slate-500">
              Defense-in-Depth Layers
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
            {SECURITY_PROFILE.awsSecurityLayers.map((layer, idx) => (
              <div
                key={layer.stage}
                className={`p-3 rounded-xl border ${LAYER_TONES[layer.tone]} flex flex-col justify-between`}
              >
                <span className="font-mono text-[9px] font-bold opacity-65 mb-1">
                  L{idx + 1}
                </span>
                <div className="font-mono text-[11px] font-bold leading-tight mb-1">
                  {layer.stage}
                </div>
                <p className="text-[10px] leading-snug opacity-85 m-0">
                  {layer.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 glass-card rounded-2xl border border-rose-200/80 bg-gradient-to-br from-rose-50/70 via-white to-amber-50/50 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <h4 className="font-mono text-xs font-bold text-rose-800 uppercase tracking-wider m-0">
                Target DevSecOps Pipeline
              </h4>
              <span className="font-mono text-[10px] text-rose-700 bg-white px-2 py-0.5 rounded-full border border-rose-200 font-semibold">
                Roadmap
              </span>
            </div>
            <p className="text-xs text-slate-600 mb-3.5 leading-relaxed">
              Consolidating existing CI checks and researched scanners into a single gated Jenkins pipeline:
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {SECURITY_PROFILE.targetPipeline.map((step, idx) => (
              <React.Fragment key={step}>
                <TechBadge label={step} />
                {idx < SECURITY_PROFILE.targetPipeline.length - 1 && (
                  <FaArrowRight size={9} className="text-rose-400 shrink-0" aria-hidden="true" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SecurityShowcase;

import React from "react";

/**
 * Displays pre-seeded demo account credentials for a live project deployment.
 */
function DemoCredentialsBox({ credentials, compact = false }) {
  if (!credentials || !credentials.fields?.length) {
    return null;
  }

  const radiusClass = compact ? "rounded-md" : "rounded-lg";
  const paddingClass = compact ? "p-3 mt-4" : "p-4 mt-4";

  return (
    <div
      className={`w-full ${radiusClass} bg-surface-subtle border border-border-subtle ${paddingClass}`}
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
            key
          </span>
          <span>{credentials.label || "Demo Account"}</span>
        </span>
        <span className="font-mono text-[10px] text-[#10b981] font-semibold">
          Pre-approved
        </span>
      </div>
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 m-0 font-mono text-[11px]">
        {credentials.fields.map((field) => (
          <div key={field.label} className="flex items-baseline gap-1.5 min-w-0">
            <dt className="text-text-muted shrink-0">{field.label}:</dt>
            <dd className="text-text-primary font-medium break-all m-0 select-all">
              {field.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default DemoCredentialsBox;

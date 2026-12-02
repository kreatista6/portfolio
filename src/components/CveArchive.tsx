"use client";

import { useEffect, useRef, useState } from "react";
import type { CveEntry } from "@/data/content";

const SEVERITY_STYLES: Record<string, string> = {
  Critical: "text-destructive border-destructive/40 bg-destructive/10",
  High: "text-orange-400 border-orange-400/40 bg-orange-400/10",
  Medium: "text-yellow-400 border-yellow-400/40 bg-yellow-400/10",
  Low: "text-primary border-primary/40 bg-primary/10",
  Info: "text-foreground/60 border-foreground/20 bg-foreground/10",
};

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-label text-foreground/35">
        {label}
      </dt>
      <dd className="mt-1.5 text-code text-foreground/80">{value}</dd>
    </div>
  );
}

export default function CveArchive({ cves }: { cves: CveEntry[] }) {
  const [active, setActive] = useState<CveEntry | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active && !dialog.open) dialog.showModal();
    if (!active && dialog.open) dialog.close();
  }, [active]);

  // While the dialog is open: lock page scroll and restore the system cursor,
  // because the custom cursor lives below the dialog's top layer.
  useEffect(() => {
    if (!active) return;
    const html = document.documentElement;
    const body = document.body;
    const previousOverflow = html.style.overflow;
    const previousCursor = body.style.cursor;
    html.style.overflow = "hidden";
    body.style.cursor = "auto";
    return () => {
      html.style.overflow = previousOverflow;
      body.style.cursor = previousCursor;
    };
  }, [active]);

  if (cves.length === 0) return null;

  return (
    <div className="mt-24 md:mt-32">
      <div className="flex items-baseline justify-between gap-6 border-t border-foreground/15 pt-6">
        <p className="text-label text-foreground/50">
          More advisories
        </p>
        <p className="text-label text-foreground/35">
          {String(cves.length).padStart(2, "0")} published
        </p>
      </div>

      <div className="mt-10 border-t border-foreground/10">
        {cves.map((cve, index) => (
          <button
            key={`${cve.cveId}-${index}`}
            type="button"
            aria-haspopup="dialog"
            onClick={() => setActive(cve)}
            className="cursor-target group relative isolate grid w-full grid-cols-1 gap-4 border-b border-foreground/10 py-7 text-left transition-colors duration-300 md:grid-cols-[3.5rem_minmax(0,1fr)_9rem_5rem] md:items-start md:gap-6 md:py-8"
          >
            {/* Hover surface — extends past the content so serial and VIEW sit inside it */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-4 -right-4 -z-10 bg-background/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:-left-6 md:-right-6"
            >
              <span className="absolute inset-y-0 left-0 w-[2px] bg-primary" />
            </span>

            <span className="hidden text-code text-foreground/25 transition-colors group-hover:text-primary md:block">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="text-code whitespace-nowrap text-2xl font-semibold text-foreground transition-colors group-hover:text-primary">
                  {cve.cveId}
                </span>
                <span
                  className={`border px-2 py-0.5 text-label ${
                    SEVERITY_STYLES[cve.severity] ?? SEVERITY_STYLES.Info
                  }`}
                >
                  {cve.severity}
                </span>
                {cve.cvss !== null && cve.cvss >= 0 && cve.cvss <= 10 && (
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1 w-10 overflow-hidden rounded-full bg-foreground/15">
                      <span
                        className="block h-full bg-primary"
                        style={{ width: `${(cve.cvss / 10) * 100}%` }}
                      />
                    </span>
                    <span className="text-code text-foreground/40">
                      {cve.cvss.toFixed(1)}
                    </span>
                  </span>
                )}
              </div>

              <h3 className="mt-2 text-sm text-foreground/55 leading-snug line-clamp-2 transition-colors group-hover:text-foreground/80">
                {cve.title}
              </h3>

              {(cve.vulnClass || cve.program) && (
                <p className="mt-2 text-code text-foreground/45 line-clamp-1">
                  {[cve.vulnClass, cve.program].filter(Boolean).join(" · ")}
                </p>
              )}
            </div>

            <span className="text-code text-foreground/40 md:text-right">
              {cve.disclosed || "—"}
            </span>

            <span className="hidden items-center justify-end gap-1.5 text-label text-foreground/30 transition-colors group-hover:text-primary md:flex">
              VIEW
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        data-lenis-prevent
        className="m-auto w-[calc(100%-2rem)] max-w-3xl max-h-[85vh] overflow-y-auto overscroll-contain border border-foreground/15 bg-background p-0 text-foreground backdrop:bg-black/75 backdrop:backdrop-blur-sm"
      >
        {active && (
          <div className="p-8 md:p-12">
            <div className="flex items-start justify-between gap-6">
              <p className="flex items-center gap-3 text-label text-foreground/50">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {active.severity} advisory
              </p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close advisory"
                className="text-label text-foreground/40 transition-colors hover:text-primary"
              >
                ESC ✕
              </button>
            </div>

            <h3 className="mt-8 font-bold text-[clamp(2rem,5vw,3.75rem)] leading-[0.95] tracking-tighter">
              {active.cveId}
            </h3>

            <p className="mt-4 text-body text-foreground/80">{active.title}</p>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-foreground/10 py-6 md:grid-cols-3">
              <Field label="Severity" value={active.severity} />
              <Field
                label="CVSS"
                value={
                  active.cvss !== null && active.cvss >= 0 && active.cvss <= 10
                    ? active.cvss.toFixed(1)
                    : "—"
                }
              />
              <Field label="Disclosed" value={active.disclosed || "—"} />
            </dl>

            {(active.vulnClass || active.program) && (
              <dl className="mt-6 space-y-4">
                {active.vulnClass && (
                  <Field label="Vulnerability class" value={active.vulnClass} />
                )}
                {active.program && <Field label="Program" value={active.program} />}
              </dl>
            )}

            <div className="mt-8">
              <p className="text-label text-foreground/40">
                Summary
              </p>
              <p className="mt-3 text-body leading-relaxed text-foreground/75 whitespace-pre-line">
                {active.summary || "No summary provided."}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-foreground/10 pt-6">
              {active.advisoryUrl || active.writeupUrl ? (
                <a
                  href={active.advisoryUrl || active.writeupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-baseline gap-3 text-label text-foreground/80 transition-colors hover:text-primary"
                >
                  VIEW DISCLOSURE REPORT
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </a>
              ) : (
                <span className="text-code text-foreground/40">
                  No external advisory
                </span>
              )}
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="text-label text-foreground/40 transition-colors hover:text-foreground"
              >
                CLOSE
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

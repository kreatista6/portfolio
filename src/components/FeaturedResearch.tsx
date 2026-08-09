"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { featuredResearch } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedResearch() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const panel = panelRef.current;
    if (!section || !panel) return;

    ScrollTrigger.create({
      trigger: section,
      start: "top 80%",
      once: true,
      onEnter: () => {
        gsap.to(panel, {
          borderColor: "rgba(61, 220, 151, 0.2)",
          duration: 0.6,
        });
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-[clamp(5rem,10vw,8rem)]">
      <div className="max-w-[1280px] mx-auto px-[clamp(1.25rem,4vw,4rem)]">
        <div
          ref={panelRef}
          className="bg-bg-inset rounded-lg border border-border-hairline overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row">
            <div className="flex-1 p-6 lg:p-10">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <p className="text-mono-xs text-accent uppercase tracking-[0.08em] font-medium">
                    Featured Research
                  </p>
                  <h2 className="mt-2 text-display-lg font-semibold tracking-[-0.02em] text-text-primary">
                    {featuredResearch.cveId}
                  </h2>
                </div>
                <span className="shrink-0 text-mono-xs text-danger bg-danger/12 px-2.5 py-1 rounded-sm uppercase font-medium">
                  {featuredResearch.cvss.startsWith("TBD")
                    ? `${featuredResearch.severity}`
                    : `CVSS ${featuredResearch.cvss} — ${featuredResearch.severity}`}
                </span>
              </div>

              <p className="text-body text-text-secondary mb-4">
                {featuredResearch.summary}
              </p>

              <p className="text-body-sm text-text-tertiary mb-6 font-mono">
                {featuredResearch.vulnClass}
              </p>

              <div className="space-y-2">
                <p className="text-mono-xs text-text-tertiary uppercase tracking-[0.08em] font-medium">
                  Disclosure Timeline
                </p>
                {featuredResearch.timeline.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-mono text-text-secondary">
                    <span className="text-text-tertiary w-24 shrink-0">{item.label}</span>
                    <span className="text-accent">→</span>
                    <span>{item.date}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full lg:w-[40%] bg-bg-inset border-t lg:border-t-0 lg:border-l border-border-hairline">
              <div className="flex gap-1.5 px-4 pt-4 pb-2">
                <span className="w-3 h-3 rounded-full bg-text-tertiary/30" />
                <span className="w-3 h-3 rounded-full bg-text-tertiary/30" />
                <span className="w-3 h-3 rounded-full bg-text-tertiary/30" />
              </div>
              <div className="p-4 pt-2 font-mono text-mono text-text-secondary whitespace-pre-wrap">
                {featuredResearch.artifactPanel.map((line, i) => (
                  <div key={i} className={`${line.startsWith("#") ? "text-text-tertiary" : "text-accent"}`}>
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <a
          href={featuredResearch.advisoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 text-mono-xs text-accent hover:underline"
        >
          View MSRC Advisory →
        </a>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { hallOfFame } from "@/data/content";

export default function HallOfFame() {
  const containerRef = useRef<HTMLDivElement>(null);
  const doubled = [...hallOfFame, ...hallOfFame];

  return (
    <section className="py-[clamp(3rem,6vw,5rem)] bg-bg-primary">
      <div className="max-w-[1280px] mx-auto px-[clamp(1.25rem,4vw,4rem)] mb-8">
        <p className="text-mono-xs text-text-tertiary uppercase tracking-[0.08em] font-medium">
          Acknowledgments
        </p>
      </div>

      <div
        ref={containerRef}
        className="overflow-hidden"
        role="list"
        aria-label="Organizations that have acknowledged the researcher"
      >
        <div
          className="flex gap-16 animate-marquee hover:[animation-play-state:paused]"
          style={{ width: "max-content" }}
        >
          {doubled.map((entry, i) => (
            <div
              key={i}
              className="flex items-center gap-3 shrink-0 transition-all duration-240 ease-out hover:scale-105"
              role="listitem"
            >
              <div className="w-10 h-10 rounded-md bg-bg-elevated border border-border-hairline flex items-center justify-center text-mono-xs text-text-tertiary font-mono">
                {entry.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <span className="text-body-sm text-text-secondary font-medium">
                  {entry.name}
                </span>
                {entry.detail && (
                  <p className="text-mono-xs text-text-tertiary max-w-[200px] leading-tight">
                    {entry.detail}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="sr-only">
        <ul>
          {hallOfFame.map((entry, i) => (
            <li key={i}>{entry.name}{entry.detail ? ` — ${entry.detail}` : ""}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

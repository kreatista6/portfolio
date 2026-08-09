"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { activityLog, type ActivityType } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

const FILTERS: { label: string; value: ActivityType | "ALL" }[] = [
  { label: "All", value: "ALL" },
  { label: "CTF", value: "CTF" },
  { label: "Hackathons", value: "HACK" },
];

const TYPE_STYLES: Record<ActivityType, string> = {
  CTF: "text-accent",
  HACK: "text-accent/70",
  CONF: "text-accent/45",
  WORK: "text-accent/45",
};

export default function ActivityLog() {
  const [activeFilter, setActiveFilter] = useState<ActivityType | "ALL">("ALL");
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const filtered =
    activeFilter === "ALL"
      ? activityLog
      : activityLog.filter((e) => e.type === activeFilter);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const rows = list.querySelectorAll<HTMLElement>(".log-row");
    if (rows.length === 0) return;

    gsap.fromTo(
      rows,
      { y: 12, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.4,
        stagger: 0.04,
        scrollTrigger: {
          trigger: list,
          start: "top 85%",
          once: true,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  if (activityLog.length === 0) return null;

  return (
    <section ref={sectionRef} className="py-[clamp(5rem,10vw,8rem)]">
      <div className="max-w-[1280px] mx-auto px-[clamp(1.25rem,4vw,4rem)]">
        <p className="text-mono-xs text-text-tertiary uppercase tracking-[0.08em] font-medium mb-6">
          Activity Log
        </p>

        <div className="bg-bg-inset border border-border-hairline rounded-md p-1 inline-flex gap-1 mb-6">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`px-3 py-1.5 text-mono-xs rounded-sm transition-colors duration-160 ${
                activeFilter === f.value
                  ? "bg-accent text-bg-primary font-medium"
                  : "text-text-tertiary hover:text-text-secondary"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div
          ref={listRef}
          className="bg-bg-inset border border-border-hairline rounded-md overflow-hidden"
        >
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-mono text-text-tertiary">
              no entries in this category yet
            </div>
          ) : (
            filtered.map((entry, i) => (
              <div
                key={i}
                className={`log-row flex items-center gap-3 px-4 md:px-6 py-3 ${
                  i < filtered.length - 1 ? "border-b border-border-hairline" : ""
                } hover:bg-bg-elevated transition-colors duration-160`}
              >
                <span
                  className={`text-mono-xs font-mono font-medium ${TYPE_STYLES[entry.type]}`}
                >
                  [{entry.type}]
                </span>

                <div className="flex-1 min-w-0">
                  <p className="text-body text-text-primary truncate">
                    {entry.name}
                  </p>
                  <p className="text-mono-xs text-text-tertiary">
                    {entry.venue}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <p className="text-mono-xs text-text-tertiary">{entry.date}</p>
                  {entry.result && (
                    <span className="inline-block mt-0.5 text-mono-xs text-accent bg-accent-dim px-2 py-0.5 rounded-sm">
                      {entry.result}
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

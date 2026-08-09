"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { communityConferences } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export default function CommunityConferences() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = grid.querySelectorAll<HTMLElement>(".conf-card");
    if (cards.length === 0) return;

    gsap.fromTo(
      cards,
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        scrollTrigger: {
          trigger: grid,
          start: "top 80%",
          once: true,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  if (communityConferences.length === 0) return null;

  return (
    <section className="py-[clamp(5rem,10vw,8rem)]">
      <div className="max-w-[1280px] mx-auto px-[clamp(1.25rem,4vw,4rem)]">
        <p className="text-mono-xs text-text-tertiary uppercase tracking-[0.08em] font-medium mb-8">
          Community & Conferences
        </p>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {communityConferences.map((entry, i) => (
            <a
              key={i}
              href={entry.link ?? "#"}
              target={entry.link ? "_blank" : undefined}
              rel={entry.link ? "noopener noreferrer" : undefined}
              className={`conf-card bg-bg-elevated border border-border-hairline rounded-md p-6 transition-all duration-180 ease-out ${
                entry.link
                  ? "cursor-pointer hover:border-border-active hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
                  : "cursor-default"
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-mono-xs text-accent font-mono">
                  [{String(entry.index).padStart(2, "0")}]
                </span>
                <span className="text-mono-xs text-text-tertiary font-mono">
                  {entry.year}
                </span>
              </div>
              <h3 className="text-display-md text-text-primary font-semibold tracking-[-0.02em]">
                {entry.title}
              </h3>
              <p className="mt-2 text-body-sm text-text-secondary line-clamp-2">
                {entry.venue}
              </p>
              {entry.description && (
                <p className="mt-1 text-mono-xs text-text-tertiary">
                  {entry.description}
                </p>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

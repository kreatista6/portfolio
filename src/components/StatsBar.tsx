"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { statsBar } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export default function StatsBar() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    statsRef.current.forEach((statEl, i) => {
      if (!statEl) return;
      const valueEl = statEl.querySelector<HTMLElement>(".stat-value");
      const stat = statsBar[i];
      if (!valueEl || !stat) return;

      if (prefersReduced) {
        valueEl.textContent = `${stat.value}${stat.suffix ?? ""}`;
        return;
      }

      const proxy = { val: 0 };
      ScrollTrigger.create({
        trigger: section,
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.to(proxy, {
            val: stat.value,
            duration: 1.2,
            ease: "power2.out",
            onUpdate: () => {
              valueEl.textContent = `${Math.round(proxy.val)}${stat.suffix ?? ""}`;
            },
          });
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-bg-elevated border-t border-b border-border-hairline"
    >
      <div className="max-w-[1280px] mx-auto px-[clamp(1.25rem,4vw,4rem)]">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border-hairline">
          {statsBar.map((stat, i) => (
            <div
              key={i}
              ref={(el) => { statsRef.current[i] = el; }}
              className="py-6 px-6 text-center"
            >
              <div className="stat-value text-display-md text-accent font-mono font-semibold">
                0
              </div>
              <div className="mt-1 text-mono-xs text-text-tertiary uppercase tracking-[0.08em]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

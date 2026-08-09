"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience, education, certifications } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;

    const items = section.querySelectorAll<HTMLElement>(".timeline-item");
    if (items.length === 0) return;

    gsap.set(line, { scaleY: 0, transformOrigin: "top center" });

    ScrollTrigger.create({
      trigger: section,
      start: "top 70%",
      end: `bottom ${Math.max(100 - items.length * 8, 30)}%`,
      scrub: true,
      onUpdate: (self) => {
        gsap.set(line, { scaleY: self.progress });
      },
    });

    items.forEach((item, i) => {
      const dot = item.querySelector<HTMLElement>(".timeline-dot");
      const content = item.querySelector<HTMLElement>(".timeline-content");
      if (!dot || !content) return;

      ScrollTrigger.create({
        trigger: item,
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.to(dot, { scale: 1, opacity: 1, duration: 0.3 });
          gsap.to(content, { y: 0, opacity: 1, duration: 0.5 });
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-[clamp(5rem,10vw,8rem)]">
      <div className="max-w-[1280px] mx-auto px-[clamp(1.25rem,4vw,4rem)]">
        <p className="text-mono-xs text-text-tertiary uppercase tracking-[0.08em] font-medium mb-8">
          Experience & Education
        </p>

        <div className="relative pl-8 md:pl-0 md:ml-8">
          <div
            ref={lineRef}
            className="absolute left-0 md:left-0 top-0 bottom-0 w-px bg-border-hairline origin-top"
          />

          {experience.map((exp, i) => (
            <div key={`exp-${i}`} className="timeline-item relative mb-10 md:pl-10">
              <div className="timeline-dot absolute -left-8 md:-left-[9px] top-1.5 w-2 h-2 rounded-full bg-accent opacity-0 scale-0" />
              <div className="timeline-content opacity-0 translate-y-4">
                <h3 className="text-display-md text-text-primary font-semibold tracking-[-0.02em]">
                  {exp.role}
                </h3>
                <p className="text-mono-xs text-text-tertiary mt-1">
                  {exp.org} · {exp.location} · {exp.dateRange}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {exp.bullets.map((b, j) => (
                    <li key={j} className="text-body-sm text-text-secondary pl-4 relative before:content-['–'] before:absolute before:left-0 before:text-text-tertiary">
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          {education.map((edu, i) => (
            <div key={`edu-${i}`} className="timeline-item relative mb-10 md:pl-10">
              <div className="timeline-dot absolute -left-8 md:-left-[9px] top-1.5 w-2 h-2 rounded-full bg-accent opacity-0 scale-0" />
              <div className="timeline-content opacity-0 translate-y-4">
                <h3 className="text-display-md text-text-primary font-semibold tracking-[-0.02em]">
                  {edu.degree}
                </h3>
                <p className="text-mono-xs text-text-tertiary mt-1">
                  {edu.org} · {edu.location} · {edu.dateRange}
                </p>
              </div>
            </div>
          ))}

          {certifications.length > 0 && (
            <div className="timeline-item relative md:pl-10">
              <div className="timeline-dot absolute -left-8 md:-left-[9px] top-1.5 w-2 h-2 rounded-full bg-accent opacity-0 scale-0" />
              <div className="timeline-content opacity-0 translate-y-4">
                <h3 className="text-display-md text-text-primary font-semibold tracking-[-0.02em]">
                  Certifications
                </h3>
                <div className="mt-3 space-y-1">
                  {certifications.map((cert, j) => (
                    <p key={j} className="text-body-sm text-text-secondary">
                      {cert.name} — {cert.issuer}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

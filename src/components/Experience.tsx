"use client";

import { useEffect, useRef, useState } from "react";
import WaveDivider from "@/components/WaveDivider";
import { experience, type ExperienceEntry } from "@/data/content";

export default function Experience({
  experienceData = experience,
}: {
  experienceData?: ExperienceEntry[];
}) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <WaveDivider position="top" color="bg-secondary" />
      <section
        id="experience"
        ref={sectionRef}
        className="relative w-full py-24 md:py-40 bg-secondary"
      >
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
          {/* Section marker */}
          <div className="border-t border-foreground/15 pt-6 flex flex-col md:flex-row md:items-baseline md:justify-between gap-4">
            <p className="text-code tracking-[0.2em] text-foreground/50">
              ( 03 )
            </p>
            <h2 className="text-section-title font-bold text-foreground tracking-tight">
              EXPERIENCE &amp; ACTIVITIES
            </h2>
          </div>

          {/* Asymmetric grid: narrow stat rail + wide timeline */}
          <div
            className={`mt-16 md:mt-28 grid lg:grid-cols-[1fr_1.6fr] gap-16 md:gap-24 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {/* Left rail — sticky anchor stat + note */}
            <div className="lg:sticky lg:top-28 self-start">
              <div className="text-[clamp(5rem,13vw,9rem)] font-bold leading-[0.9] tracking-tighter text-primary lg:-ml-2">
                {experienceData.length}
                <span className="text-foreground/40">+</span>
              </div>
              <p className="mt-4 text-code tracking-[0.2em] text-foreground/50 uppercase">
                Roles across research,
                <br />
                forensics &amp; coordination
              </p>

              <div className="mt-14 pt-6 border-t border-foreground/10">
                <p className="text-body text-foreground/70 leading-relaxed">
                  Bug bounty, law-enforcement forensics, and engagement — the
                  throughline is real-world security work over shiny titles.
                </p>
              </div>
            </div>

            {/* Right rail — timeline records separated by hairline rules */}
            <div>
              {experienceData.map((exp, idx) => (
                <div
                  key={exp.org + exp.dateRange}
                  className={`border-t border-foreground/10 pt-8 pb-8 group transition-all duration-700 ${
                    idx === experienceData.length - 1 ? "" : "border-b"
                  } ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                  style={{
                    transitionDelay: isVisible ? `${100 + idx * 80}ms` : "0ms",
                  }}
                >
                  <div className="flex items-baseline gap-4 mb-3">
                    <span className="text-code text-foreground/40">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-subsection font-bold text-foreground tracking-tight group-hover:text-primary transition-colors">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-3 md:pl-12 mb-4">
                    <p className="text-code text-foreground/60">{exp.org}</p>
                    <span className="text-code text-foreground/40 whitespace-nowrap">
                      {exp.dateRange}
                    </span>
                  </div>

                  <ul className="space-y-2 pl-12">
                    {exp.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="text-body text-foreground/70 leading-relaxed"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <WaveDivider position="bottom" color="bg-background" />
    </>
  );
}
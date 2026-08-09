"use client";

import { useEffect, useRef, useState } from "react";
import WaveDivider from "@/components/WaveDivider";
import { skills, type SkillCategory } from "@/data/content";

const titleMap: Record<string, string> = {
  Offensive: "OFFENSIVE SECURITY",
  Defensive: "DEFENSIVE SECURITY",
  Tooling: "TOOLS & PLATFORMS",
  "Cloud & Infra": "CLOUD & INFRASTRUCTURE",
};

export default function Skills({
  skillsData = skills,
}: {
  skillsData?: SkillCategory[];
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

  const totalSkills = skillsData.reduce((acc, cur) => acc + cur.skills.length, 0);

  return (
    <>
      <WaveDivider position="top" color="bg-background" />
      <section
        id="skills"
        ref={sectionRef}
        className="relative w-full py-24 md:py-40 bg-background"
      >
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
          {/* Section marker */}
          <div className="border-t border-foreground/15 pt-6 flex flex-col md:flex-row md:items-baseline md:justify-between gap-4">
            <p className="text-code tracking-[0.2em] text-foreground/50">
              ( 02 )
            </p>
            <h2 className="text-section-title font-bold text-foreground tracking-tight">
              TECHNICAL EXPERTISE
            </h2>
          </div>

          {/* Asymmetric grid: sticky stat rail + scrolling categories */}
          <div
            className={`mt-16 md:mt-28 grid lg:grid-cols-[1fr_1.6fr] gap-16 md:gap-24 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {/* Left rail — sticky anchor stat + note */}
            <div className="lg:sticky lg:top-28 self-start">
              <div className="text-[clamp(5rem,13vw,9rem)] font-bold leading-[0.9] tracking-tighter text-primary lg:-ml-2">
                {totalSkills}
                <span className="text-foreground/40">+</span>
              </div>
              <p className="mt-4 text-code tracking-[0.2em] text-foreground/50 uppercase">
                Techniques &amp; tools
                <br />
                across four disciplines
              </p>

              <div className="mt-14 pt-6 border-t border-foreground/10">
                <p className="text-body text-foreground/70 leading-relaxed">
                  Currently a BCA Cyber Security &amp; Forensics student at
                  Parul University (2023–2026). Active in bug bounty programs,
                  CTF competitions, and security conferences — BSides
                  Ahmedabad, SeaSecides Goa, Nullcon Goa.
                </p>
              </div>
            </div>

            {/* Right rail — skill records separated by hairline rules */}
            <div>
              {skillsData.map((category, idx) => {
                const title = titleMap[category.category] ?? category.category;
                return (
                  <div
                    key={category.category}
                    className={`border-t border-foreground/10 pt-8 pb-8 group transition-all duration-700 ${
                      idx === skillsData.length - 1 ? "" : "border-b"
                    } ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                    }`}
                    style={{
                      transitionDelay: isVisible ? `${100 + idx * 80}ms` : "0ms",
                    }}
                  >
                    <div className="flex items-baseline gap-4 mb-5">
                      <span className="text-code text-foreground/40">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-code font-bold text-foreground tracking-[0.2em] uppercase group-hover:text-primary transition-colors">
                        {title}
                      </h3>
                    </div>
                    <ul className="space-y-2 pl-12">
                      {category.skills.map((skill) => (
                        <li
                          key={skill}
                          className="text-body text-foreground/70 leading-relaxed"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <WaveDivider position="bottom" color="bg-secondary" />
    </>
  );
}
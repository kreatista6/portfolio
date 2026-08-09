"use client";

import { useEffect, useRef, useState } from "react";
import WaveDivider from "@/components/WaveDivider";
import { featuredResearch, hallOfFame } from "@/data/content";

const hofLogos: Record<string, string> = {
  "Microsoft (MSRC)": "🔵",
  Google: "🔴",
  Meta: "👥",
  Cloudflare: "☁️",
  "DSCI": "🛡️",
  Flipkart: "📦",
  HappyNumbers: "😊",
  "Australian Govt": "🇦🇺",
  "New Zealand Govt": "🇳🇿",
};

export default function Achievements() {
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
        id="achievements"
        ref={sectionRef}
        className="relative w-full py-24 md:py-40 bg-secondary overflow-hidden"
      >
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
          {/* Section marker */}
          <div className="border-t border-foreground/15 pt-6 flex flex-col md:flex-row md:items-baseline md:justify-between gap-4">
            <p className="text-code tracking-[0.2em] text-foreground/50">
              ( 01 )
            </p>
            <h2 className="text-section-title font-bold text-foreground tracking-tight">
              KEY ACHIEVEMENTS
            </h2>
          </div>

          {/* Asymmetric grid: wide CVE record + narrow stats */}
          <div
            className={`mt-16 md:mt-28 grid lg:grid-cols-[1.4fr_1fr] gap-16 md:gap-24 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {/* CVE pull-quote */}
            <div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <p className="text-code font-semibold tracking-[0.25em] text-foreground/60 uppercase">
                  Critical advisory
                </p>
              </div>

              <h3 className="mt-10 font-bold text-foreground leading-[0.85] tracking-tighter text-[clamp(3.5rem,11vw,7.5rem)] lg:-ml-2">
                {featuredResearch.cveId}
              </h3>

              <div className="mt-12 h-px w-28 bg-foreground/15" />

              <p className="mt-10 text-body text-foreground/70 max-w-xl leading-relaxed">
                Use-After-Free vulnerability in win32kfull.sys, bypassing ASLR
                and DEP protections. Awarded highest bounty tier by Microsoft
                MSRC Windows Insider Preview Bounty program.
              </p>

              <a
                href={featuredResearch.advisoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-12 inline-flex items-baseline gap-3 text-code font-semibold text-foreground/80 hover:text-primary transition-colors group"
              >
                VIEW DISCLOSURE REPORT
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
            </div>

            {/* Narrow stats column */}
            <div className="flex flex-col justify-end">
              {/* Anchor stat — the single oversized move */}
              <div className="text-[clamp(5rem,13vw,9.5rem)] font-bold leading-[0.9] tracking-tighter text-primary lg:-mr-4 text-right">
                30
                <span className="text-foreground/40">+</span>
              </div>
              <p className="mt-4 text-code tracking-[0.2em] text-foreground/50 uppercase text-right">
                Organizations disclosed
              </p>

              <div className="mt-14">
                {[
                  { value: "10+", label: "Bug bounty programs" },
                  { value: "3+", label: "Years active" },
                  { value: "9", label: "Hall of Fame credits" },
                ].map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={`flex items-baseline justify-between gap-6 py-6 border-t border-foreground/10 ${
                      idx === 2 ? "border-b" : ""
                    }`}
                  >
                    <span className="text-body text-foreground/70">
                      {stat.label}
                    </span>
                    <span className="text-code font-semibold text-foreground whitespace-nowrap">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Hall of Fame — plain list, single rule, no card */}
          <div
            className={`mt-28 md:mt-40 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="border-t border-foreground/15 pt-8">
              <p className="text-code tracking-[0.2em] text-foreground/50 uppercase mb-12">
                Hall of Fame — {hallOfFame.length} organizations
              </p>
              <div className="flex flex-wrap gap-x-14 gap-y-8">
                {hallOfFame.map((org) => (
                  <div
                    key={org.name}
                    className="flex items-center gap-3 group cursor-pointer"
                  >
                    <span className="text-2xl group-hover:scale-110 transition-transform">
                      {hofLogos[org.name] ?? "🛡️"}
                    </span>
                    <span className="text-body text-foreground/80 group-hover:text-primary transition-colors">
                      {org.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <WaveDivider position="bottom" color="bg-background" />
    </>
  );
}
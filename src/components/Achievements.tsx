"use client";

import { useEffect, useRef, useState } from "react";
import WaveDivider from "@/components/WaveDivider";
import { hallOfFameLogos, type CveEntry } from "@/data/content";
import CveArchive from "@/components/CveArchive";

export default function Achievements({
  cve,
  archive = [],
}: {
  cve?: CveEntry;
  archive?: CveEntry[];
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
        id="achievements"
        ref={sectionRef}
        className="relative w-full py-24 md:py-40 bg-secondary overflow-hidden"
      >
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
          {/* Section marker */}
          <div className="border-t border-foreground/15 pt-6 flex flex-col md:flex-row md:items-baseline md:justify-between gap-4">
            <p className="text-label text-foreground/50">
              ( 01 )
            </p>
            <h2 className="text-section-title font-bold text-foreground tracking-tight">
              KEY ACHIEVEMENTS
            </h2>
          </div>

          {/* Asymmetric grid: wide CVE record + narrow stats */}
          <div
            id="cves"
            className={`mt-16 md:mt-28 grid lg:grid-cols-[1.4fr_1fr] gap-16 md:gap-24 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {/* CVE pull-quote */}
            {cve && (
              <div>
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <p className="text-label text-foreground/60">
                    {cve.severity} advisory
                  </p>
                </div>

                <h3 className="mt-10 font-bold text-foreground leading-[0.9] tracking-tighter text-[clamp(2rem,5vw,4.5rem)] lg:-ml-2">
                  {cve.cveId}
                </h3>

                <div className="mt-12 h-px w-28 bg-foreground/15" />

                <p className="mt-10 text-body text-foreground/70 max-w-xl leading-relaxed">
                  {cve.summary || cve.title}
                </p>

                {cve.advisoryUrl && (
                  <a
                    href={cve.advisoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-12 inline-flex items-baseline gap-3 text-label text-foreground/80 hover:text-primary transition-colors group"
                  >
                    VIEW DISCLOSURE REPORT
                    <span className="group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </a>
                )}
              </div>
            )}

            {/* Narrow stats column */}
            <div className="flex flex-col justify-end">
              {/* Anchor stat — the single oversized move */}
              <div className="text-[clamp(5rem,13vw,9.5rem)] font-bold leading-[0.9] tracking-tighter text-primary lg:-mr-4 text-right">
                30
                <span className="text-foreground/40">+</span>
              </div>
              <p className="mt-4 text-label text-foreground/50 text-right">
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

          <CveArchive cves={archive} />

          {/* Hall of Fame — editorial marquee of organization images */}
          <div
            className={`mt-28 md:mt-40 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="border-t border-foreground/15 pt-8">
              <div className="flex items-baseline justify-between gap-6 mb-14">
                <p className="text-label text-foreground/50">
                  Hall of Fame — acknowledged by
                </p>
                <p className="text-label text-foreground/35 hidden sm:block">
                  {String(hallOfFameLogos.length).padStart(2, "0")} organizations
                </p>
              </div>

              {/* Marquee — images only, consistent size, edge-faded */}
              <div className="relative">
                <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                  <div className="flex items-center gap-12 md:gap-16 animate-marquee hover:[animation-play-state:paused] w-max py-6">
                    {[...hallOfFameLogos, ...hallOfFameLogos].map((src, i) => (
                      <div
                        key={i}
                        className="cursor-target shrink-0 h-24 md:h-28 w-40 md:w-52 flex items-center justify-center border border-foreground/10 rounded-[4px] bg-secondary/60 px-4 hover:border-primary/40 transition-colors duration-300"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={src}
                          alt=""
                          aria-hidden="true"
                          className="h-full w-full object-contain opacity-60 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="sr-only">
              <ul>
                {hallOfFameLogos.map((src, i) => (
                  <li key={i}>{src}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <WaveDivider position="bottom" color="bg-background" />
    </>
  );
}
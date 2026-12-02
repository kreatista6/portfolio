"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  date: string;
  image?: string;
  badge?: string | ReactNode;
  credentialId?: string;
  verifyUrl?: string;
}

type Direction = "top" | "bottom" | "left" | "right" | "tl" | "tr" | "bl" | "br";

interface CertificatesSectionProps {
  certificates: Certificate[];
  title?: string;
  marker?: string;
}

export default function CertificatesSection({
  certificates,
  title = "CERTIFICATIONS",
  marker = "( 04 )",
}: CertificatesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || certificates.length === 0) return;

    const cards = section.querySelectorAll("[data-cert-card]");
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // --- Reduced motion: plain fade, no directional movement or rotation ---
    if (prefersReduced) {
      gsap.set(cards, { opacity: 0 });
      gsap.to(cards, {
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
        stagger: 0.06,
        overwrite: true,
      });
      return;
    }

    // --- Pick a random starting direction + pose for each card ---
    const directions: Direction[] = [
      "top",
      "bottom",
      "left",
      "right",
      "tl",
      "tr",
      "bl",
      "br",
    ];
    const w = window.innerWidth;
    const h = window.innerHeight;

    const poseFor = (dir: Direction) => {
      const amt = gsap.utils.random(0.75, 1.2);
      const dx = amt * w;
      const dy = amt * h;
      const rotation = gsap.utils.random(-25, 25);
      switch (dir) {
        case "top":
          return { x: 0, y: -dy, rotation };
        case "bottom":
          return { x: 0, y: dy, rotation };
        case "left":
          return { x: -dx, y: 0, rotation };
        case "right":
          return { x: dx, y: 0, rotation };
        case "tl":
          return { x: -dx, y: -dy, rotation };
        case "tr":
          return { x: dx, y: -dy, rotation };
        case "bl":
          return { x: -dx, y: dy, rotation };
        case "br":
          return { x: dx, y: dy, rotation };
      }
    };

    const ctx = gsap.context(() => {
      // Set initial off-screen pose immediately (no flash of final layout).
      cards.forEach((card) => {
        const pose = poseFor(gsap.utils.random(directions));
        gsap.set(card, {
          x: pose.x,
          y: pose.y,
          rotation: pose.rotation,
          opacity: 0,
          force3D: true,
          willChange: "transform",
        });
      });

      // One scrubbed timeline moves every card back to the grid, staggered.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "top 30%",
          scrub: 0.6,
        },
        defaults: { ease: "power2.out", duration: 0.9 },
      });

      cards.forEach((card, i) => {
        tl.to(
          card,
          { x: 0, y: 0, rotation: 0, opacity: 1, overwrite: true },
          i * 0.08
        );
      });

      // Drop the GPU layer per card once the scrub timeline completes.
      tl.eventCallback("onComplete", () => {
        cards.forEach((card) => gsap.set(card, { clearProps: "willChange" }));
      });
    }, section);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [certificates]);

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative w-full py-24 md:py-40 bg-background overflow-hidden"
      aria-label={title}
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
        {/* Section marker + intro */}
        <div className="border-t border-foreground/15 pt-6 flex flex-col md:flex-row md:items-baseline md:justify-between gap-6">
          <p className="text-label text-foreground/50">
            {marker}
          </p>
          <div className="md:text-right md:max-w-xl">
            <h2 className="text-section-title font-bold text-foreground tracking-tight">
              {title}
            </h2>
            <p className="mt-3 text-body text-foreground/60 leading-relaxed">
              Credentials that back the craft — each one independently verifiable
              at the source. Click through to confirm them directly.
            </p>
          </div>
        </div>

        {/* Clickable certificate cards */}
        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, idx) => (
            <a
              key={cert.id}
              data-cert-card
              href={cert.verifyUrl ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Verify ${cert.name}`}
              className="cursor-target group flex flex-col border border-foreground/10 rounded-[4px] bg-[#0d0f14] overflow-hidden transition-colors duration-300 hover:border-primary/40 hover:-translate-y-1"
            >
              {/* Certificate image — large, full-width banner */}
              {cert.image ? (
                <div className="relative w-full aspect-[4/3] bg-foreground/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cert.image}
                    alt={`${cert.name} certificate`}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-4 left-4 text-code text-foreground/80 bg-background/80 backdrop-blur-sm px-2 py-1 rounded-[2px]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
              ) : (
                <div className="flex items-center justify-between px-6 pt-6">
                  <span className="text-code text-foreground/35">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {cert.badge ? (
                    <span className="text-3xl leading-none" aria-hidden>
                      {cert.badge}
                    </span>
                  ) : (
                    <span className="w-9 h-9 inline-flex items-center justify-center border border-primary/30 text-primary text-code font-bold">
                      ✦
                    </span>
                  )}
                </div>
              )}

              <div className="flex flex-col flex-1 gap-8 p-6">
                <div>
                  <h3 className="text-body font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">
                    {cert.name}
                  </h3>
                  <p className="mt-1 text-code text-foreground/55">
                    {cert.issuer}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-foreground/10 pt-4 mt-auto">
                  <span className="text-code text-foreground/45">
                    {cert.date}
                  </span>
                  <span className="text-code text-foreground/35 inline-flex items-center gap-1.5 group-hover:text-primary transition-colors">
                    Verify
                    <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ⇗
                    </span>
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

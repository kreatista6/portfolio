"use client";

import { useEffect, useState } from "react";
import { heroContent } from "@/data/content";

export default function Hero() {
  const [offsetY, setOffsetY] = useState(0);
  const [zoom, setZoom] = useState(0.85);

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY * 0.5);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="about"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background image with blur */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/images/hero.jpeg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            objectPosition: "50% 30%",
            filter: "blur(6px)",
            transform: `scale(${zoom}) translateY(${offsetY}px)`,
          }}
        />
      </div>
      {/* Dark overlay + green tint for readability */}
      <div className="absolute inset-0 z-0 bg-background/60" />
      <div
        className="absolute inset-0 z-0 opacity-30"
        style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 230, 57, 0.05) 0%, rgba(0, 230, 57, 0.02) 100%)" }}
      />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0, 230, 57, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 230, 57, 0.1) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 w-full">
        <div className="space-y-6">
          <div
            className="text-code text-primary font-bold tracking-widest uppercase animate-fade-in stagger-1"
            style={{ animationFillMode: "both" }}
          >
            &gt; SECURITY RESEARCHER
          </div>

          <h1
            className="text-display-lg font-bold text-foreground animate-slide-up stagger-2"
            style={{ animationFillMode: "both" }}
          >
            {heroContent.name}
          </h1>

          <div
            className="w-20 h-1 bg-primary glow-green animate-scale-in stagger-3"
            style={{ animationFillMode: "both" }}
          />

          <p
            className="text-body text-foreground/80 max-w-2xl leading-relaxed animate-slide-up stagger-4"
            style={{ animationFillMode: "both" }}
          >
            Independent security researcher specializing in kernel-level
            vulnerabilities, advanced persistent threat analysis, and zero-day
            exploit development. Disclosed to 30+ organizations. Microsoft MSRC
            Hall of Fame.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 pt-8 animate-slide-up stagger-5"
            style={{ animationFillMode: "both" }}
          >
            <a
              href="#achievements"
              className="px-8 py-3 bg-primary text-black font-bold rounded-sm hover:shadow-lg hover:shadow-primary/50 transition-all duration-200 hover:scale-105 text-center"
            >
              VIEW ACHIEVEMENTS
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border-2 border-primary text-primary font-bold rounded-sm hover:bg-primary/10 transition-all duration-200 text-center"
            >
              GET IN TOUCH
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <svg
            className="w-6 h-6 text-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
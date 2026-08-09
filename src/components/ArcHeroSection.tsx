"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LightShader from "./LightShader";
import Lanyard from "./Lanyard";

gsap.registerPlugin(ScrollTrigger);

function sleep(ms: number) { return new Promise((r) => setTimeout(r, ms)); }

async function typeText(el: HTMLElement | null, text: string, speed: number) {
  if (!el) return;
  el.textContent = "";
  for (let i = 0; i < text.length; i++) {
    el.textContent += text[i];
    await sleep(speed + (Math.random() * 12 - 6));
  }
}

export default function ArcHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const whoamiRef = useRef<HTMLSpanElement>(null);
  const [terminalDone, setTerminalDone] = useState(false);
  const typingGuard = useRef(false);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typingGuard.current) return;
    typingGuard.current = true;

    const section = sectionRef.current;
    const whoami = whoamiRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Terminal typing
    if (whoami && !prefersReduced) {
      (async () => {
        await typeText(whoami, "whoami", 28);
        await sleep(400);
        if (outputRef.current) {
          await typeText(outputRef.current, "> Praveen Choudhary — Security Researcher", 18);
        }
        setTerminalDone(true);
      })();
    } else if (whoami) {
      whoami.textContent = "whoami";
      if (outputRef.current) outputRef.current.textContent = "> Praveen Choudhary — Security Researcher";
      setTerminalDone(true);
    }

    if (!prefersReduced) {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 640px)", () => {
        gsap.to("#hero-grid", {
          y: 100, ease: "none",
          scrollTrigger: { trigger: "header", start: "top top", end: "bottom top", scrub: true },
        });
      });

      return () => { ScrollTrigger.getAll().forEach((t) => t.kill()); mm.revert(); };
    }
  }, []);

  const tickerItems = Array.from({ length: 6 }).fill("1 CVE — MSRC CREDITED — GOOGLE VRP HALL OF FAME —") as string[];

  return (
    <section ref={sectionRef} className="relative bg-bg-primary overflow-hidden">
      {/* ── Top Navigation ── */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 md:px-16 h-16 border-b border-border-hairline bg-bg-primary/80 backdrop-blur-md">
        <div className="font-mono text-mono-xs font-bold text-accent uppercase tracking-[0.05em]">
          SEC_RES_V2.0
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <a className="font-mono text-mono-xs text-accent border-b-2 border-accent pb-1" href="#research">Research</a>
          <a className="font-mono text-mono-xs text-text-secondary hover:text-accent transition-colors" href="#cves">CVEs</a>
          <a className="font-mono text-mono-xs text-text-secondary hover:text-accent transition-colors" href="#hof">Hall_of_Fame</a>
          <a className="font-mono text-mono-xs text-text-secondary hover:text-accent transition-colors" href="#timeline">Timeline</a>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-bg-surface-high/20 transition-all">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent"><path d="M4 17l6-6-6-6"/><path d="M12 19h8"/></svg>
          </button>
          <a className="hidden md:block font-mono text-mono-xs text-accent border border-accent px-4 py-2 hover:bg-accent/20 transition-all" href="#">
            DOWNLOAD_CV
          </a>
        </div>
      </nav>

      {/* ── Hero with LiquidEther background ── */}
      <header className="relative w-full min-h-[100svh] flex flex-col justify-center px-4 md:px-16">
        {/* Lightweight animated shader */}
        <div className="absolute inset-0 z-0">
          <LightShader
            colors={["#61f9b1", "#0e1510"]}
            style={{ width: "100%", height: "100%" }}
          />
        </div>

        {/* Parallax dot grid overlay */}
        <div
          className="absolute inset-0 z-[1] opacity-[0.08] pointer-events-none"
          id="hero-grid"
          style={{
            backgroundImage: "radial-gradient(#61f9b1 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Hero content */}
        <div className="relative z-10 max-w-4xl space-y-8">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="text-accent font-mono text-mono">researcher@domain:~$</span>
              <span ref={whoamiRef} className="font-mono text-mono" />
              <span className={`inline-block w-2 h-[1.2em] bg-accent align-middle ${terminalDone ? "animate-blink" : ""}`} />
            </div>
            <div ref={outputRef} className="font-mono text-mono text-text-secondary pl-4" />
          </div>

          <h1 ref={titleRef} className="text-display-xl font-bold text-text-primary leading-tight tracking-tight">
            Architecture of<br />
            <span className="text-accent">Vulnerability.</span>
          </h1>

          <p ref={taglineRef} className="text-body-lg text-text-secondary max-w-xl leading-relaxed">
            Windows kernel vulnerability research, bug bounty hunting, and
            responsible disclosure — with acknowledgments from Microsoft,
            Google, Meta, and government agencies worldwide.
          </p>
        </div>

        {/* Lanyard ID card — hangs from navbar, right side */}
        <div className="absolute top-16 right-0 w-[560px] h-[720px] z-[2] hidden lg:block pointer-events-none">
          <Lanyard position={[0, 0.5, 16]} gravity={[0, -40, 0]} lanyardWidth={1.2} />
        </div>

        <div className="absolute bottom-8 left-4 md:left-16 z-10">
          <span className="font-mono text-mono-xs text-text-secondary opacity-50">
            ↓ SCROLL_TO_DISCOVER
          </span>
        </div>
      </header>
    </section>
  );
}

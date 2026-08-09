"use client";

import { useEffect, useRef, useState } from "react";
import WaveDivider from "@/components/WaveDivider";
import TiltedCard from "@/components/TiltedCard";
import { contact as defaultContact, type ContactContent } from "@/data/content";

export default function Contact({
  contact = defaultContact,
}: {
  contact?: ContactContent;
}) {
  const [run, setRun] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRun(true);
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

  const social = [
    { label: "github", value: contact.github.replace("https://", "") },
    { label: "linkedin", value: contact.linkedin.replace("https://", "") },
    { label: "blog", value: contact.blog.replace("https://", "") },
  ];

  return (
    <>
      <WaveDivider position="top" color="bg-background" />
      <section
        id="contact"
        ref={sectionRef}
        className="relative w-full py-24 md:py-40 bg-background"
      >
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
          {/* Section marker */}
          <div className="border-t border-foreground/15 pt-6 flex flex-col md:flex-row md:items-baseline md:justify-between gap-4">
            <p className="text-code tracking-[0.2em] text-foreground/50">
              ( 05 )
            </p>
            <h2 className="text-section-title font-bold text-foreground tracking-tight">
              LET&apos;S CONNECT
            </h2>
          </div>

          {/* Terminal window */}
          <div
            className={`mt-16 md:mt-24 transition-all duration-700 delay-100 ${
              run ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-16">
            <div className="relative w-full max-w-3xl mx-auto border border-foreground/15 rounded-lg bg-[#0c0e12] shadow-2xl shadow-black/40 overflow-hidden">
              {/* Window chrome */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-foreground/10">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 font-mono text-xs tracking-widest text-foreground/40">
                  contact.sh
                </span>
              </div>

              {/* Session */}
              <div className="p-6 md:p-9 font-mono text-sm leading-[1.9] text-foreground/85">
                {/* prompt 1 */}
                <div className="flex items-baseline gap-3">
                  <span className="text-blue-400 select-none">❯</span>
                  <span className="text-blue-300">whoami --contact</span>
                </div>

                <div className="pl-6 space-y-1 mt-2">
                  <div className="flex gap-4">
                    <span className="text-foreground/45 w-24 shrink-0">email</span>
                    <span className="break-all">{contact.email}</span>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-foreground/45 w-24 shrink-0">location</span>
                    <span>{contact.location}</span>
                  </div>
                </div>

                {/* blank */}
                <div className="h-4" />

                {/* prompt 2 */}
                <div className="flex items-baseline gap-3">
                  <span className="text-blue-400 select-none">❯</span>
                  <span className="text-blue-300">ls ./social</span>
                </div>

                <div className="pl-6 space-y-1 mt-2">
                  {social.map((s) => (
                    <div key={s.label} className="flex gap-4">
                      <span className="text-foreground/45 w-24 shrink-0">
                        {s.label}
                      </span>
                      <a
                        href={
                          s.label === "blog"
                            ? contact.blog
                            : s.label === "github"
                              ? contact.github
                              : contact.linkedin
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground/80 hover:text-blue-300 hover:underline underline-offset-4 transition-colors break-all"
                      >
                        {s.value}
                      </a>
                    </div>
                  ))}
                </div>

                {/* blank line */}
                <div className="h-4" />

                {/* prompt 3 — the CTA as an inline command */}
                <div className="flex items-baseline gap-3">
                  <span className="text-blue-400 select-none">❯</span>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-blue-300 hover:text-blue-200 underline underline-offset-4 transition-colors"
                  >
                    send --message
                  </a>
                </div>

                <div className="pl-6 mt-2">
                  <span className="text-foreground/45">[ </span>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-foreground hover:text-blue-300 transition-colors underline underline-offset-4"
                  >
                    open email client
                  </a>
                  <span className="text-foreground/45"> ]</span>
                  <span className="ml-2 inline-block w-2 h-4 bg-blue-400 align-text-bottom animate-blink" />
                </div>
              </div>
            </div>

            {/* Hover tilt — the man himself */}
            <div className="shrink-0 hidden md:block cursor-target">
              <TiltedCard
                imageSrc="/images/pravin.jpeg"
                altText="Praveen Choudhary"
                captionText="Praveen Choudhary"
                containerHeight="420px"
                containerWidth="300px"
                imageHeight="400px"
                imageWidth="240px"
                rotateAmplitude={12}
                scaleOnHover={1.1}
                showMobileWarning={false}
                showTooltip={true}
              />
            </div>
            </div>
          </div>
        </div>
      </section>
      <WaveDivider position="bottom" color="bg-secondary" />
    </>
  );
}
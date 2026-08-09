"use client";

import React, { useEffect, useRef, useState } from "react";
import { Mail, MapPin } from "lucide-react";
import { FooterBackgroundGradient, TextHoverEffect } from "@/components/ui/hover-footer";
import { contact as defaultContact, type ContactContent } from "@/data/content";

export default function Footer({
  contact = defaultContact,
}: {
  contact?: ContactContent;
}) {
  const bigTextRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = bigTextRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Footer link data
  const footerLinks = [
    {
      title: "Quick Links",
      links: [
        { label: "About", href: "#about" },
        { label: "Achievements", href: "#achievements" },
        { label: "Skills", href: "#skills" },
        { label: "Experience", href: "#experience" },
      ],
    },
    {
      title: "More",
      links: [
        { label: "Certifications", href: "#certifications" },
        { label: "Connect", href: "#contact", pulse: true },
      ],
    },
  ];

  // Contact info data
  const contactInfo = [
    {
      icon: <Mail size={18} className="text-primary" />,
      text: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: <MapPin size={18} className="text-primary" />,
      text: contact.location,
    },
  ];

  return (
    <footer className="relative h-fit rounded-3xl border border-foreground/10 m-4 md:m-8 overflow-hidden bg-secondary/40">
      <div className="max-w-7xl mx-auto p-10 md:p-14 z-40 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 lg:gap-16 pb-12">
          {/* Brand section */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-2">
              <span className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
                <span className="text-xl font-bold text-black">P</span>
              </span>
              <span className="text-foreground text-3xl font-bold tracking-tight">
                Praveen
              </span>
            </div>
            <p className="text-body text-foreground/60 leading-relaxed">
              Independent Security Researcher. Windows kernel research, bug
              bounty hunting & OSINT.
            </p>
          </div>

          {/* Footer link sections */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-foreground text-lg font-semibold mb-6">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label} className="relative">
                    <a
                      href={link.href}
                      className="text-foreground/70 hover:text-primary transition-colors"
                    >
                      {link.label}
                    </a>
                    {link.pulse && (
                      <span className="absolute top-1.5 right-[-10px] w-2 h-2 rounded-full bg-primary animate-pulse" />
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact section */}
          <div>
            <h4 className="text-foreground text-lg font-semibold mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              {contactInfo.map((item, i) => (
                <li key={i} className="flex items-center space-x-3">
                  {item.icon}
                  {item.href ? (
                    <a
                      href={item.href}
                      className="break-all hover:text-primary transition-colors"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span className="hover:text-primary transition-colors">
                      {item.text}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Text hover effect */}
      <div
        ref={bigTextRef}
        className="lg:flex hidden h-[30rem] -mt-24 -mb-36"
      >
        {inView && <TextHoverEffect text="Praveen" className="z-50" />}
      </div>

      <FooterBackgroundGradient />
    </footer>
  );
}
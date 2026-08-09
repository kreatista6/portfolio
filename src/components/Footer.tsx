"use client";

import { contact } from "@/data/content";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "About", href: "#about" },
    { label: "Achievements", href: "#achievements" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ];

  const resources = [
    { label: "GitHub", href: contact.github },
    { label: "LinkedIn", href: contact.linkedin },
    { label: "Medium", href: contact.blog },
  ];

  return (
    <footer className="relative w-full bg-secondary border-t border-primary/20">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-primary rounded-sm flex items-center justify-center">
                <span className="text-xs font-bold text-black">P</span>
              </div>
              <span className="text-code font-bold text-primary">
                PRAVEEN.DEV
              </span>
            </div>
            <p className="text-body text-foreground/70">
              Independent Security Researcher
            </p>
          </div>

          <div>
            <h4 className="text-code font-bold text-foreground mb-4">
              QUICK LINKS
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-body text-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-code font-bold text-foreground mb-4">
              RESOURCES
            </h4>
            <ul className="space-y-2">
              {resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-body text-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-primary/20 pt-8">
          <p className="text-center text-code text-foreground/50">
            © {currentYear} Praveen Choudhary. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
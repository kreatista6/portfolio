"use client";

import { useState, useEffect } from "react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "ABOUT", href: "#about" },
    { label: "ACHIEVEMENTS", href: "#achievements" },
    { label: "SKILLS", href: "#skills" },
    { label: "EXPERIENCE", href: "#experience" },
    { label: "CONTACT", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
            <span className="text-xs font-bold text-black">P</span>
          </div>
          <span className="text-code font-bold text-primary hidden sm:inline">
            PRAVEEN.DEV
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-code text-foreground/70 hover:text-primary transition-colors duration-200 hover:underline underline-offset-4"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="text-code px-4 py-2 bg-primary text-black font-semibold rounded-sm hover:shadow-lg hover:shadow-primary/50 transition-all duration-200 hover:scale-105"
        >
          GET IN TOUCH
        </a>
      </div>
    </nav>
  );
}
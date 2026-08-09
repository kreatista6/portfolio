"use client";

import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Achievements from "@/components/Achievements";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import CertificatesSection from "@/components/CertificatesSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { certificates } from "@/data/content";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />
      <Hero />
      <Achievements />
      <Skills />
      <Experience />
      <CertificatesSection certificates={certificates} />
      <Contact />
      <Footer />
    </main>
  );
}
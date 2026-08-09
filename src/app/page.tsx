import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Achievements from "@/components/Achievements";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import CertificatesSection from "@/components/CertificatesSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import TargetCursor from "@/components/TargetCursor";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function Home() {
  const content = await getContent();

  return (
    <main className="min-h-screen bg-background text-foreground">
      <TargetCursor
        spinDuration={2}
        hideDefaultCursor={true}
        parallaxOn={true}
        cursorColor="#ffffff"
        cursorColorOnTarget="#00e639"
      />
      <Navigation />
      <Hero hero={content.hero} />
      <Achievements />
      <Skills skillsData={content.skills} />
      <Experience experienceData={content.experience} />
      <CertificatesSection certificates={content.certificates} />
      <Contact contact={content.contact} />
      <Footer contact={content.contact} />
    </main>
  );
}

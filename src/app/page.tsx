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
import { getCves, pickFeatured } from "@/lib/cves";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [content, cves] = await Promise.all([getContent(), getCves()]);
  const featuredCve = pickFeatured(cves);
  const archiveCves = cves.filter((cve) => cve !== featuredCve);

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
      <Achievements cve={featuredCve} archive={archiveCves} />
      <Skills skillsData={content.skills} />
      <Experience experienceData={content.experience} />
      <CertificatesSection certificates={content.certificates} />
      <Contact contact={content.contact} />
      <Footer contact={content.contact} />
    </main>
  );
}

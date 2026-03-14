import { useEffect } from 'react';
import Navigation from '@/components/layout/navigation';
import HeroSection from '@/components/sections/hero-section';
import AboutSection from '@/components/sections/about-section';
import ServicesSection from '@/components/sections/services-section';
import AIShowcaseSection from '@/components/sections/ai-showcase-section';
import TeamSection from '@/components/sections/team-section';
import ProjectsSection from '@/components/sections/projects-section';
import ContactSection from '@/components/sections/contact-section';
import Footer from '@/components/layout/footer';
import BackgroundGeometry from '@/components/ui/background-geometry';
import { initializeGSAP } from '@/lib/gsap-config';

export default function Home() {
  useEffect(() => {
    initializeGSAP();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      <BackgroundGeometry />
      <Navigation />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <AIShowcaseSection />
        <TeamSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

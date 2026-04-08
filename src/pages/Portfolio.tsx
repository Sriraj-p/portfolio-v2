import { HeroSection } from "../components/HeroSection";
import { ProjectVault } from "../components/ProjectVault";
import { CompetitiveEdge } from "../components/CompetitiveEdge";
import { ExperienceLog } from "../components/ExperienceLog";
import { ContactSection } from "../components/ContactSection";
import { FloatingNav } from "../components/FloatingNav";
import { MagneticCursor } from "../components/MagneticCursor";
import { RetroBackdrop } from "../components/RetroBackdrop";

export function Portfolio() {
  return (
    <>
      <RetroBackdrop />
      <MagneticCursor />
      <div className="noise-overlay" />
      <FloatingNav />
      <main>
        <HeroSection />
        <ProjectVault />
        <CompetitiveEdge />
        <ExperienceLog />
        <ContactSection />
      </main>
    </>
  );
}

import { Preloader } from '@/components/Preloader';
import { CustomCursor } from '@/components/CustomCursor';
import { SiteHeader } from '@/components/SiteHeader';
import { HeroSection } from '@/components/HeroSection';
import { OpposingMarquee } from '@/components/OpposingMarquee';
import { ScrollManifesto } from '@/components/ScrollManifesto';
import { LightCredentialsSection } from '@/components/LightCredentialsSection';
import { StackingProjects } from '@/components/StackingProjects';
import { ClosingBand } from '@/components/ClosingBand';

// Section order follows claude-skill/examples/3d-jack-portfolio-hero.md:
// HeroSection -> MarqueeSection -> AboutSection -> Light (Services/Experience/Stack) -> Dark Stacking Projects -> Closing
export default function Home() {
  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA] overflow-x-clip relative">
      <Preloader />
      <CustomCursor />
      <SiteHeader />
      <main>
        <HeroSection />
        <OpposingMarquee />
        <ScrollManifesto />
        <LightCredentialsSection />
        <StackingProjects />
        <ClosingBand />
      </main>
    </div>
  );
}

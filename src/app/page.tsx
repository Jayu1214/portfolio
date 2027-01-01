import { Preloader } from '@/components/Preloader';
import { CustomCursor } from '@/components/CustomCursor';
import { SiteHeader } from '@/components/SiteHeader';
import { HeroSection } from '@/components/HeroSection';
import { OpposingMarquee } from '@/components/OpposingMarquee';
import { ScrollManifesto } from '@/components/ScrollManifesto';
import { StackingProjects } from '@/components/StackingProjects';
import { LightCredentialsSection } from '@/components/LightCredentialsSection';
import { ClosingBand } from '@/components/ClosingBand';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#060711] text-slate-50 overflow-x-clip relative">
      <Preloader />
      <CustomCursor />
      <SiteHeader />
      <main>
        <HeroSection />
        <OpposingMarquee />
        <ScrollManifesto />
        <StackingProjects />
        <LightCredentialsSection />
        <ClosingBand />
      </main>
    </div>
  );
}

import { SiteHeader } from '@/components/SiteHeader';
import { HeroSection } from '@/components/HeroSection';
import { ScrollManifesto } from '@/components/ScrollManifesto';
import { HomeSections } from '@/components/HomeSections';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-clip relative">
      <SiteHeader />
      <main>
        <HeroSection />
        <ScrollManifesto />
        <HomeSections />
      </main>
      <Footer />
    </div>
  );
}

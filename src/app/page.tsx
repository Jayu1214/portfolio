import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { ScrollingBackground } from '@/components/ScrollingBackground';
import { HomeInteractive } from '@/components/HomeInteractive';

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden relative">
      <ScrollingBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <HomeInteractive />
      </main>
    </div>
  );
}

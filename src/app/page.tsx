import Hero from '@/components/Hero';
import { Presentation, Skills, Contact } from '@/components/Sections';
import SpringDemo from '@/components/SpringDemo';
import LogoAnimated from '@/components/LogoAnimated';
import Scene3D from '@/components/Scene3D';

export default function HomePage() {
  return (
    <main className="relative">
      <div className="flex flex-col items-center pt-10">
        <LogoAnimated />
      </div>
      <Hero />
      <SpringDemo />
      <Presentation />
      <section className="section">
        <h2 className="text-2xl font-semibold mb-6 text-center">Escena 3D</h2>
        <Scene3D />
      </section>
      <Skills />
      <Contact />
    </main>
  );
}

import Hero from '@/components/Hero';
import Sections from '@/components/Sections';
import SpringDemo from '@/components/SpringDemo';
import LogoAnimated from '@/components/LogoAnimated';

export default function HomePage() {
  return (
    <main className="relative w-full overflow-x-hidden">
      <div id="hero" className="flex flex-col items-center pt-16 xxs:pt-14 gap-5 xxs:gap-4 px-4 w-full">
        <LogoAnimated />
      </div>
      <section id="about" className="section">
        <Hero />
        <SpringDemo />
      </section>
      {/* Secciones principales: Presentación (texto), 3D, Galería y Habilidades */}
      <Sections />
    </main>
  );
}

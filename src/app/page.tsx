import Hero from '@/components/Hero';
import Sections from '@/components/Sections';
import SpringDemo from '@/components/SpringDemo';
import LogoAnimated from '@/components/LogoAnimated';
import ComponentShowcase from '@/components/ComponentShowcase';


export default function HomePage() {
  return (
    <main className="relative w-full overflow-x-hidden">
      <div id="hero" className="flex flex-col items-center pt-16 xxs:pt-14 gap-5 xxs:gap-4 px-4 w-full">
        <LogoAnimated />
        {/* Showcase de variantes de la G eliminado por solicitud del usuario */}
      </div>
      <section id="about" className="section">
        <Hero />
        <SpringDemo />
        <ComponentShowcase />
        <Sections />
      </section>
    </main>
  );
}

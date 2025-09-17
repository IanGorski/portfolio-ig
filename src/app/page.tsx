import Hero from '@/components/Hero';
import Sections from '@/components/Sections';
import SpringDemo from '@/components/SpringDemo';
import LogoAnimated from '@/components/LogoAnimated';


export default function HomePage() {
  return (
    <main className="relative">
  <div id="hero" className="flex flex-col items-center pt-20 gap-6">
        <LogoAnimated />
        {/* Showcase de variantes de la G eliminado por solicitud del usuario */}
      </div>
      <section id="about">
        <Hero />
        <SpringDemo />
        <Sections />
      </section>
    </main>
  );
}

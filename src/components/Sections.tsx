"use client";
import dynamic from 'next/dynamic';
import React from 'react';
// Carga perezosa de la escena 3D (versión Three.js pura) para evitar conflictos de reconciler
const Scene3DLazy = dynamic(() => import('@/components/Scene3DThree'), {
  ssr: false,
  loading: () => (
    <div className="h-[52vh] xxs:h-[48vh] min-h-[320px] md:min-h-[420px] flex items-center justify-center text-sm text-zinc-600 dark:text-zinc-300">
      Cargando escena 3D…
    </div>
  )
});

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }>{
  constructor(props: { children: React.ReactNode }){
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(){
    return { hasError: true };
  }
  componentDidCatch(){ /* noop log if needed */ }
  render(){
    if(this.state.hasError){
      return <div className="h-[52vh] xxs:h-[48vh] min-h-[320px] md:min-h-[420px] flex items-center justify-center text-sm text-zinc-600 dark:text-zinc-300">
        No se pudo cargar la vista 3D.
      </div>;
    }
    return this.props.children as React.ReactElement;
  }
}
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useLanguage } from '@/context/LanguageContext';
import ProjectsGallery from './ProjectsGallery';

function PresentationSection() {
  const { language } = useLanguage();
  const title = language === 'es' ? 'Sobre mí' : 'About me';
  const text = language === 'es'
    ? 'Desarrollador full stack con experiencia en JavaScript, TypeScript, React y Node.js. Me apasiona construir interfaces claras, experiencias intuitivas y soluciones escalables aplicando buenas prácticas y tecnologías modernas.'
    : 'Full stack developer experienced in JavaScript, TypeScript, React, and Node.js. I love building clean interfaces, intuitive experiences, and scalable solutions using best practices and modern technologies.';
  return (
    <section id="presentacion" className="section pt-10">
      <h2 className="text-2xl sm:text-3xl font-bold mb-4">{title}</h2>
      <motion.p
        className="mb-6 text-lg leading-normal font-normal dark:font-normal text-[color:var(--foreground)] max-w-none mix-blend-normal relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.7 }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.012, delayChildren: 0.3 } }
        }}
      >
        {text.split('').map((char, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { duration: 0.18 } }
            }}
            style={char === ' ' ? { display: 'inline-block', width: '0.3em' } : undefined}
          >{char}</motion.span>
        ))}
      </motion.p>
    </section>
  );
}

function SkillsSection() {
  const { language } = useLanguage();
  const title = language === 'es' ? 'Habilidades' : 'Skills';
  const categories = language === 'es'
    ? [
      { title: 'Lenguajes', items: ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'Python'] },
      { title: 'Frameworks', items: ['React', 'Next.js', 'Express', 'Node.js', 'Material-UI', 'Electron'] },
      { title: 'Testing', items: ['Pruebas automatizadas', 'Validación avanzada'] },
  { title: 'Bases de datos', items: [] },
      { title: 'Trabajo en equipo', items: [
        'Comunicación efectiva y escucha activa',
        'Colaboración en equipos multidisciplinarios',
        'Uso de Git y GitHub para trabajo colaborativo',
        'Metodologías ágiles (Scrum, Kanban)',
        'Resolución de conflictos y feedback constructivo',
        'Documentación compartida (Notion, Google Docs)',
        'Pair programming y code reviews'
      ] },
      { title: 'Metodologías', items: ['Desarrollo incremental', 'Documentación', 'Buenas prácticas'] },
      { title: 'Otros', items: ['Diseño de interfaces', 'Animaciones', 'Gestión de sesión', 'Autenticación robusta'] },
      {
        title: 'Tecnologías y prácticas avanzadas',
        items: [
          'React avanzado (hooks, Context API, patrones de diseño, modularización)',
          'Vite (configuración, optimización)',
          'Material UI y Framer Motion (UI moderna, animaciones)',
          'Electron (apps de escritorio multiplataforma)',
          'TypeScript avanzado (genéricos, type guards, inferencia, utilidades, patrones)',
          'JavaScript moderno (ES6+, asincronía, promesas, patrones funcionales)',
          'CSS Modules y Custom Properties (theming, encapsulación)',
          'Testing automatizado (Testing Library, Vitest, cobertura)',
          'Gestión de estado global/local (Context API, hooks personalizados)',
          'Exportación/importación de datos (xlsx, CSV, PDF)',
          'Accesibilidad (a11y) y usabilidad',
          'Principios de diseño y arquitectura (DRY, SOLID, KISS, Separation of Concerns)',
          'Despliegue y empaquetado multiplataforma (Electron, Vercel, Heroku, AWS)',
          'Integración con APIs y servicios externos',
          'Optimización de performance y lazy loading',
          'Notificaciones push y feedback visual',
          'Responsive Design avanzado'
        ]
      }
    ]
    : [
      { title: 'Languages', items: ['JavaScript', 'TypeScript', 'HTML', 'CSS'] },
      { title: 'Frameworks', items: ['React', 'Next.js', 'Express', 'Node.js', 'Material-UI', 'Electron'] },
      { title: 'Testing', items: ['Automated tests', 'Advanced validation'] },
  { title: 'Databases', items: [] },
      { title: 'Teamwork', items: [
        'Effective communication and active listening',
        'Collaboration in multidisciplinary teams',
        'Git & GitHub for collaborative work',
        'Agile methodologies (Scrum, Kanban)',
        'Conflict resolution and constructive feedback',
        'Shared documentation (Notion, Google Docs)',
        'Pair programming and code reviews'
      ] },
      { title: 'Methodologies', items: ['Incremental development', 'Documentation', 'Best practices'] },
      { title: 'Other', items: ['Interface design', 'Animations', 'Session management', 'Robust authentication'] },
      {
        title: 'Advanced technologies & practices',
        items: [
          'Advanced React (hooks, Context API, design patterns, modularization)',
          'Vite (configuration, optimization)',
          'Material UI & Framer Motion (modern UI, animations)',
          'Electron (cross-platform desktop apps)',
          'Advanced TypeScript (generics, type guards, inference, utilities, patterns)',
          'Modern JavaScript (ES6+, async, promises, functional patterns)',
          'CSS Modules & Custom Properties (theming, encapsulation)',
          'Automated testing (Testing Library, Vitest, coverage)',
          'Global/local state management (Context API, custom hooks)',
          'Data export/import (xlsx, CSV, PDF)',
          'Accessibility (a11y) & usability',
          'Design & architecture principles (DRY, SOLID, KISS, Separation of Concerns)',
          'Cross-platform deployment & packaging (Electron, Vercel, Heroku, AWS)',
          'API & external service integration',
          'Performance optimization & lazy loading',
          'Push notifications & visual feedback',
          'Advanced Responsive Design'
        ]
      }
    ];
  // Eliminados estados y variables no utilizados
  // Estado para controlar qué tarjetas están abiertas
  const [openCards, setOpenCards] = useState<Record<string, boolean>>({});

  const toggleCard = (title: string) => {
    setOpenCards(prev => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <section id="skills" className="section py-10 xxs:py-8">
      <h2 className="text-2xl sm:text-3xl font-bold mb-4">{title}</h2>
      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-5 sm:gap-x-8 gap-y-6 sm:gap-y-10 items-stretch w-full justify-items-stretch">
        {categories.map((cat, idx) => {
          const accentByCat: Record<string, { ring: string; from: string; to: string; dot: string }> = {
            'lenguajes':   { ring: 'ring-violet-400/60', from: 'from-violet-400/25', to: 'to-fuchsia-400/25', dot: 'bg-violet-500' },
            'languages':   { ring: 'ring-violet-400/60', from: 'from-violet-400/25', to: 'to-fuchsia-400/25', dot: 'bg-violet-500' },
            'frameworks':  { ring: 'ring-blue-400/60',   from: 'from-blue-400/25',   to: 'to-cyan-400/25',    dot: 'bg-blue-500' },
            'testing':     { ring: 'ring-pink-400/60',   from: 'from-pink-400/25',   to: 'to-rose-400/25',    dot: 'bg-pink-500' },
            'bases de datos': { ring: 'ring-amber-400/60', from: 'from-amber-400/25', to: 'to-orange-400/25',  dot: 'bg-amber-500' },
            'databases':   { ring: 'ring-amber-400/60',  from: 'from-amber-400/25',  to: 'to-orange-400/25',  dot: 'bg-amber-500' },
            'trabajo en equipo': { ring: 'ring-indigo-400/60', from: 'from-indigo-400/25', to: 'to-blue-400/25', dot: 'bg-indigo-500' },
            'teamwork':    { ring: 'ring-indigo-400/60', from: 'from-indigo-400/25', to: 'to-blue-400/25',    dot: 'bg-indigo-500' },
            'metodologías': { ring: 'ring-fuchsia-400/60', from: 'from-fuchsia-400/25', to: 'to-purple-400/25', dot: 'bg-fuchsia-500' },
            'methodologies': { ring: 'ring-fuchsia-400/60', from: 'from-fuchsia-400/25', to: 'to-purple-400/25', dot: 'bg-fuchsia-500' },
            'otros':       { ring: 'ring-teal-400/60',   from: 'from-teal-400/25',   to: 'to-emerald-400/25', dot: 'bg-teal-500' },
            'other':       { ring: 'ring-teal-400/60',   from: 'from-teal-400/25',   to: 'to-emerald-400/25', dot: 'bg-teal-500' },
          };
          const acc = accentByCat[cat.title.toLowerCase()] ?? { ring: 'ring-blue-400/60', from: 'from-blue-100/40', to: 'to-gray-100/60', dot: 'bg-blue-500' };
          const Icon = () => {
            switch(cat.title.toLowerCase()) {
              case 'lenguajes':
              case 'languages':
                return (<svg width="24" height="24" viewBox="0 0 24 24" className="text-blue-600 dark:text-blue-400"><path fill="currentColor" d="M4 4h9v2H6v3h5v2H6v5h7v2H4V4Zm12.7 4.3l1.9 1.9l-3.8 3.8L13 19h8l-2.3-5l3.2-3.2q.4-.4.4-.9t-.4-.9l-2.2-2.2l-1 1Z"/></svg>);
              case 'frameworks':
                return (<svg width="24" height="24" viewBox="0 0 24 24" className="text-emerald-600 dark:text-emerald-400"><path fill="currentColor" d="M12 2L1 21h22L12 2Zm0 4.8L18.93 19H5.07L12 6.8Z"/></svg>);
              case 'testing':
                return (<svg width="24" height="24" viewBox="0 0 24 24" className="text-pink-600 dark:text-pink-400"><path fill="currentColor" d="M7 2v2H2v2h2v12a2 2 0 0 0 2 2h12v2h2v-2h2v-2H7V4h10v4h4V2H7Zm4.5 6l-1.75 7h2l.5-2h3l.5 2h2L16 8h-4.5Zm1.25 2.67L14.62 13h-2.24l.37-2.33Z"/></svg>);
              case 'bases de datos':
              case 'databases':
                return (<svg width="24" height="24" viewBox="0 0 24 24" className="text-amber-600 dark:text-amber-400"><path fill="currentColor" d="M12 2C7 2 2 3.79 2 6v12c0 2.21 5 4 10 4s10-1.79 10-4V6c0-2.21-5-4-10-4Zm0 2c4.84 0 8 .99 8 2s-3.16 2-8 2s-8-.99-8-2s3.16-2 8-2Zm0 6c4.84 0 8 .99 8 2s-3.16 2-8 2s-8-.99-8-2s3.16-2 8-2Zm0 8c-4.84 0-8-.99-8-2v-1.17C5.61 15.54 8.46 16 12 16s6.39-.46 8-1.17V16c0 1.01-3.16 2-8 2Z"/></svg>);
              case 'trabajo en equipo':
              case 'teamwork':
                return (<svg width="24" height="24" viewBox="0 0 24 24" className="text-indigo-600 dark:text-indigo-400"><path fill="currentColor" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4s-4 1.79-4 4s1.79 4 4 4Zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4Zm6.5-4c0 1.11-.89 2-2 2c-.23 0-.46-.04-.67-.12c.42-.58.67-1.29.67-2.06s-.25-1.48-.67-2.06c.21-.08.44-.12.67-.12c1.11 0 2 .89 2 2Zm2.5 8v2h-3v-1c0-.91-.37-1.72-1-2.36c2.01.46 4 1.32 4 2.36Z"/></svg>);
              case 'metodologías':
              case 'methodologies':
                return (<svg width="24" height="24" viewBox="0 0 24 24" className="text-fuchsia-600 dark:text-fuchsia-400"><path fill="currentColor" d="M3 13h8V3H3v10Zm0 8h8v-6H3v6Zm10 0h8V11h-8v10Zm0-18v6h8V3h-8Z"/></svg>);
              case 'otros':
              case 'other':
                return (<svg width="24" height="24" viewBox="0 0 24 24" className="text-teal-600 dark:text-teal-400"><path fill="currentColor" d="M12 12q-1.65 0-2.825-1.175T8 8q0-1.65 1.175-2.825T12 4q1.65 0 2.825 1.175T16 8q0 1.65-1.175 2.825T12 12Zm0 8q-2.75 0-5.075-1.2T2 15.65Q2 14 3.175 13T6 12.35q1.4 0 2.512.725T10.35 15h3.3q.575-1.2 1.675-1.925T17.85 12.35q1.825 0 3 1T22 15.65q0 1.55-2.325 2.875T12 20Z"/></svg>);
              default:
                return null;
            }
          };
          const isOpen = !!openCards[cat.title];
          return (
            <motion.div key={cat.title} className={`relative rounded-2xl p-[1px] bg-gradient-to-br ${acc.from} ${acc.to} dark:from-transparent dark:to-transparent transition-all duration-300 group hover:brightness-105`}>
              <button
                type="button"
                aria-expanded={isOpen ? true : false}
                aria-controls={`skills-list-${idx}`}
                onClick={() => toggleCard(cat.title)}
                className={`w-full flex items-center gap-2.5 px-4 py-4 sm:py-5 rounded-[0.95rem] border border-blue-100/80 dark:border-zinc-800 bg-gradient-to-br from-blue-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-md hover:shadow-xl focus:ring-2 ${acc.ring} transition-all duration-300 cursor-pointer outline-none focus:outline-none will-change-transform ring-offset-1 ring-offset-white dark:ring-offset-zinc-900`}
                style={{ userSelect: 'none' }}
              >
                <span className={`inline-block w-2.5 h-2.5 rounded-full shadow-sm ${acc.dot}`} aria-hidden />
                <Icon />
                <span className="text-base sm:text-lg font-bold text-gray-900 dark:text-zinc-100 tracking-tight flex-1 text-left">{cat.title}</span>
                <motion.span
                  animate={{ rotate: isOpen ? 90 : 0 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className="ml-2 text-blue-600 dark:text-blue-400"
                  aria-hidden
                >
                  <svg width="22" height="22" viewBox="0 0 24 24"><path fill="currentColor" d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`skills-list-${idx}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.04, ease: 'easeInOut' }}
                    className="overflow-hidden px-4 pb-4"
                  >
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-2">
                      {cat.items.map((item, i) => (
                        <span
                          key={i}
                          className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[11.5px] sm:text-[12.5px] font-medium bg-gradient-to-br from-zinc-50 to-white dark:from-zinc-800/60 dark:to-zinc-800/30 border border-zinc-200/80 dark:border-zinc-700/60 text-gray-700 dark:text-zinc-200 shadow-sm hover:shadow transition-colors inline-flex items-center"
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${acc.dot} mr-1.5 shrink-0 inline-block`} aria-hidden />
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}


import Certificaciones from './Certificaciones';

export default function Sections() {
  return (
    <>
      <PresentationSection />
      <section id="projects" className="w-full px-0" style={{marginLeft:0, marginRight:0, maxWidth:'100vw'}}>
        <ErrorBoundary>
          <Scene3DLazy />
        </ErrorBoundary>
      </section>
      <ProjectsGallery />
      <SkillsSection />
      <Certificaciones />
    </>
  );
}
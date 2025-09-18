"use client";
import { Scene3D } from '@/components/Scene3D';
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from './SectionHeading';
import { useState } from "react";
import { useLanguage } from '@/context/LanguageContext';

function PresentationSection() {
  const { language } = useLanguage();
  const title = language === 'es' ? 'Presentación' : 'Presentation';
  const text = language === 'es'
    ? 'Hola, soy Ian Gorski. Soy desarrollador full stack con experiencia en JavaScript, TypeScript, React, Node.js y tecnologías modernas para el desarrollo de aplicaciones web. Me apasiona resolver problemas mediante la programación, crear interfaces intuitivas y construir soluciones robustas tanto en el frontend como en el backend. En este portfolio encontrarás proyectos de práctica, aplicaciones completas y ejercicios que reflejan mi evolución como profesional.'
    : "Hi, I'm Ian Gorski. I'm a Full Stack Developer with experience in JavaScript, TypeScript, React, Node.js and modern web technologies. I'm passionate about solving problems through code, creating intuitive interfaces, and building robust solutions for both frontend and backend. In this portfolio you'll find practice projects, complete applications, and exercises that showcase my growth as a professional.";
  return (
    <section id="presentacion" className="section pt-10">
  <SectionHeading text={title} tag="h2" className="text-3xl mb-4" />
      <motion.p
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
            style={char === ' ' ? { display: 'inline-block', width: '0.3em' } : {}}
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
      { title: 'Lenguajes', items: ['JavaScript', 'TypeScript', 'HTML', 'CSS'] },
      { title: 'Frameworks', items: ['React', 'Next.js', 'Express', 'Node.js', 'Material-UI', 'Electron'] },
      { title: 'Testing', items: ['Pruebas automatizadas', 'Validación avanzada'] },
      { title: 'Bases de datos', items: ['(Completar)'] },
      { title: 'Trabajo en equipo', items: ['(Completar)'] },
      { title: 'Metodologías', items: ['Desarrollo incremental', 'Documentación', 'Buenas prácticas'] },
      { title: 'Otros', items: ['Diseño de interfaces', 'Animaciones', 'Gestión de sesión', 'Autenticación robusta'] }
    ]
    : [
      { title: 'Languages', items: ['JavaScript', 'TypeScript', 'HTML', 'CSS'] },
      { title: 'Frameworks', items: ['React', 'Next.js', 'Express', 'Node.js', 'Material-UI', 'Electron'] },
      { title: 'Testing', items: ['Automated tests', 'Advanced validation'] },
      { title: 'Databases', items: ['(To complete)'] },
      { title: 'Teamwork', items: ['(To complete)'] },
      { title: 'Methodologies', items: ['Incremental development', 'Documentation', 'Best practices'] },
      { title: 'Other', items: ['Interface design', 'Animations', 'Session management', 'Robust authentication'] }
    ];
  const [selected, setSelected] = useState('Todas');
  const [mobileOpen, setMobileOpen] = useState(false);
  const tabNames = ['Todas', ...categories.map(c => c.title)];
  return (
    <section id="skills" className="section flex justify-center items-center py-10 xxs:py-8">
      <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 md:px-10">
        <SectionHeading text={title} tag="h2" withLine className="text-3xl sm:text-4xl" />
        {/* Botón de categorías para móviles/tablets */}
        <div className="md:hidden mb-6">
          <button
            type="button"
            onClick={() => setMobileOpen(o => !o)}
            className="w-full inline-flex items-center justify-between rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white/80 dark:bg-zinc-900/70 px-3 py-2 text-sm font-medium text-gray-800 dark:text-zinc-200 shadow-sm hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
          >
            <span>{language === 'es' ? 'Categorías' : 'Categories'}: {selected}</span>
            <span aria-hidden>▾</span>
          </button>
            <AnimatePresence>
              {mobileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="mt-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/90 backdrop-blur p-2 max-h-64 overflow-y-auto shadow-lg"
                  style={{ originY: 0 }}
                >
                  <div className="grid grid-cols-1 gap-2">
                    {tabNames.map(tab => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => { setSelected(tab); setMobileOpen(false); }}
                        className={`w-full text-left px-3 py-2 rounded-md border transition-colors text-[13px] ${selected===tab ? 'bg-blue-600 text-white border-blue-600' : 'bg-zinc-100/70 dark:bg-zinc-800/60 text-gray-800 dark:text-zinc-200 border-zinc-300 dark:border-zinc-700 hover:bg-zinc-200/70 dark:hover:bg-zinc-700/60'}`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
        </div>

        {/* Chips/grilla desde md+ */}
        <div className="hidden md:grid md:grid-cols-4 gap-4 mb-8">
          {tabNames.map(tab => {
            const isActive = selected === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={()=> setSelected(tab)}
                className={`inline-flex items-center justify-center w-full rounded-full border px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400/60 ${isActive ? 'bg-blue-600 text-white border-blue-600 shadow' : 'bg-zinc-100/70 dark:bg-zinc-800/60 text-gray-700 dark:text-zinc-200 border-zinc-300 dark:border-zinc-700'}`}
              >
                {tab}
              </button>
            );
          })}
        </div>
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-5 sm:gap-x-8 gap-y-6 sm:gap-y-10 items-stretch w-full justify-items-stretch">
        {(selected==='Todas' ? categories : categories.filter(c => c.title===selected)).map((cat, idx) => {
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
          const handleMove: React.MouseEventHandler<HTMLDivElement> = (e) => {
            const card = e.currentTarget;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rx = ((y / rect.height) - 0.5) * 10; // rotateX
            const ry = ((x / rect.width) - 0.5) * 14; // rotateY
            card.style.transform = `translateY(-6px) rotateX(${ -rx }deg) rotateY(${ ry }deg)`;
          };
          const handleLeave: React.MouseEventHandler<HTMLDivElement> = (e) => {
            const card = e.currentTarget;
            card.style.transform = '';
          };
          return (
            <motion.div
              key={cat.title}
              role="group"
              aria-label={cat.title}
              tabIndex={0}
              onFocus={(e)=>{ e.currentTarget.classList.add('ring-2','ring-blue-500/50','scale-[1.015]','shadow-xl'); }}
              onBlur={(e)=>{ e.currentTarget.classList.remove('ring-2','ring-blue-500/50','scale-[1.015]','shadow-xl'); }}
              className="relative bg-white/80 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-lg p-4 sm:p-5 flex flex-col items-start hover:shadow-xl transition-all duration-300 cursor-pointer backdrop-blur outline-none will-change-transform focus:shadow-xl"
              style={{ transformStyle: 'preserve-3d' }}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28, delay: idx * 0.07 }}
              onMouseMove={(e)=>{ if(window.innerWidth >= 640) handleMove(e); }}
              onMouseLeave={handleLeave}
            >
              <div className="absolute inset-x-0 top-0 h-1 rounded-t-xl bg-gradient-to-r from-blue-500/70 via-sky-400/70 to-cyan-400/70 dark:from-blue-400/60 dark:via-sky-300/60 dark:to-cyan-300/60 opacity-60 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                <Icon />
                <span className="text-base sm:text-lg font-bold text-gray-900 dark:text-zinc-100 tracking-tight">{cat.title}</span>
              </div>
              <motion.div
                className="flex flex-wrap gap-1.5 sm:gap-2 mt-1.5 sm:mt-2"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } }
                }}
              >
                {cat.items.map((item, i) => (
                  <motion.span
                    key={i}
                    variants={{
                      hidden: { opacity: 0, y: 10, scale: 0.9, filter: 'blur(4px)' },
                      visible: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: { type: 'spring', stiffness: 380, damping: 22 } }
                    }}
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.92 }}
                    className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[11.5px] sm:text-[12.5px] font-medium bg-gradient-to-br from-zinc-100/70 to-white/60 dark:from-zinc-800/60 dark:to-zinc-800/30 border border-zinc-200/70 dark:border-zinc-700/60 text-gray-700 dark:text-zinc-200 shadow-sm hover:shadow transition-colors"
                  >
                    {item}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          );
        })}
      </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const { language } = useLanguage();
  const title = language === 'es' ? 'Contacto' : 'Contact';
  const items = language === 'es'
    ? [
      'Email: agrega@tu.email',
      'GitHub: github.com/IanGorski',
      'LinkedIn: Agregar perfil',
      'Otras redes: Agregar'
    ]
    : [
      'Email: add@your.email',
      'GitHub: github.com/IanGorski',
      'LinkedIn: Add profile',
      'Other networks: Add'
    ];
  return (
    <section id="contacto" className="section">
  <SectionHeading text={title} tag="h2" className="text-3xl mb-4" />
      <ul className="space-y-1">
        {items.map((item, idx) => (
          <motion.li
            key={idx}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.7 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.012, delayChildren: 0.2 } }
            }}
          >
            {item.split('').map((char, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, filter: 'blur(8px)', x: 30 },
                  visible: { opacity: 1, filter: 'blur(0px)', x: 0, transition: { type: 'spring', stiffness: 500, damping: 18 } }
                }}
                style={char === ' ' ? { display: 'inline-block', width: '0.3em' } : {}}
              >{char}</motion.span>
            ))}
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

export default function Sections() {
  return (
    <>
      <div className="flex flex-col gap-12 xxs:gap-10 w-full max-w-screen-lg overflow-x-hidden px-4 items-start">
        <PresentationSection />
      </div>
      <section id="projects" className="section px-0">
        <div className="w-full">
          <Scene3D />
        </div>
      </section>
      <div className="flex flex-col gap-12 xxs:gap-10 w-full max-w-screen-lg overflow-x-hidden px-4 items-start">
        <SkillsSection />
        <ContactSection />
      </div>
    </>
  );
}
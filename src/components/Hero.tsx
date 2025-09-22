"use client";
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

const Hero = () => {
  const { language } = useLanguage();
  // Limpieza: eliminados comentarios innecesarios
  const title = language === 'es'
    ? 'Hola, soy Ian Gorski'
    : 'Hi, I am Ian Gorski';
  const subtitle = language === 'es'
    ? 'Desarrollador full stack con experiencia en JavaScript, TypeScript, React y Node.js. Me apasiona construir interfaces claras y soluciones escalables.'
    : 'Full stack developer experienced in JavaScript, TypeScript, React and Node.js. I am passionate about building clear interfaces and scalable solutions.';

  return (
    <section className="section text-center flex flex-col items-center justify-center min-h-[60vh]">
      <motion.h1
  className="text-[clamp(2.6rem,6vw,4.25rem)] font-extrabold leading-tight gradient-animado tracking-tight drop-shadow-[0_0_12px_rgba(56,189,248,0.25)]"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.06 } }
        }}
      >
        {title.split('').map((char, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 400, damping: 20 } }
            }}
            style={char === ' ' ? { display: 'inline-block', width: '0.4em' } : {}}
            className={char === 'I' && title.slice(i,i+10)===(language==='es'?'Ian Gorski':'Ian Gorski') ? 'text-[color:var(--accent)]' : ''}
          >{char}</motion.span>
        ))}
      </motion.h1>
      <motion.p
        className="max-w-[720px] text-lg mt-6"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.03, delayChildren: 1.2 } }
        }}
      >
        {subtitle.split('').map((char, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 400, damping: 20 } }
            }}
            style={char === ' ' ? { display: 'inline-block', width: '0.3em' } : {}}
          >{char}</motion.span>
        ))}
      </motion.p>
    </section>
  );
};

export default Hero;
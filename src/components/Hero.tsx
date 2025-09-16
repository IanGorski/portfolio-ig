"use client";
import { motion } from 'framer-motion';

export default function Hero(){
  return (
    <section className="section text-center flex flex-col items-center justify-center min-h-[60vh]">
      <motion.h1 initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:0.8}} className="text-[clamp(2.5rem,6vw,4rem)] font-semibold leading-tight">
        Hola, soy <span className="text-[color:var(--accent)]">Ian Gorski</span>
      </motion.h1>
      <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.25,duration:0.8}} className="max-w-[720px] text-lg mt-6">
        Desarrollador full stack con experiencia en JavaScript, TypeScript, React y Node.js. Me apasiona construir interfaces claras y soluciones escalables.
      </motion.p>
    </section>
  );
}
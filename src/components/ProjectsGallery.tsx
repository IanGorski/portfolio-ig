"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import { useLanguage } from '../context/LanguageContext';

export default function ProjectsGallery() {
  const { language } = useLanguage();

  return (
    <section className="section py-8">
      <h2 className="text-2xl sm:text-3xl font-bold mb-4">{language === 'es' ? 'Proyectos' : 'Projects'}</h2>
  <p className="mb-6 text-lg leading-normal font-normal dark:font-normal text-[color:var(--foreground)] max-w-none mix-blend-normal">
        {language === 'es'
          ? 'Acá te muestro algunos de mis proyectos favoritos. Podés ver el video, chusmear el código en GitHub y leer una mini descripción. ¡Espero que te gusten!'
          : "Here's a few of my favorite projects. You can watch a demo, check out the code on GitHub, and read a short description. Hope you like them!"}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, idx) => {
          // Puedes personalizar el color/acento por proyecto si lo deseas
          // Nuevo degradado para light mode: azul claro a gris
          const accent = {
            ring: 'ring-blue-400/60',
            from: 'from-blue-100/40',
            to: 'to-gray-100/60',
            dot: 'bg-blue-500'
          };
          return (
            <motion.div key={p.id} className={`relative rounded-2xl p-[1px] bg-gradient-to-br ${accent.from} ${accent.to} dark:from-transparent dark:to-transparent transition-all duration-300 group hover:brightness-105`}>
              <motion.div
                className={`relative bg-gradient-to-br from-blue-50 to-white dark:from-zinc-900 dark:to-zinc-900 border border-blue-100/80 dark:border-zinc-800 rounded-[0.95rem] shadow-md p-4 sm:p-5 flex flex-col items-start hover:shadow-xl group-hover:shadow-2xl transition-all duration-300 cursor-pointer backdrop-blur outline-none focus:outline-none will-change-transform focus:shadow-xl ring-offset-1 ring-offset-white dark:ring-offset-zinc-900 ${accent.ring} group-hover:ring-2`}
                initial={{ opacity: 0, y: 40, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ type: 'spring', stiffness: 420, damping: 28, delay: idx * 0.07 }}
              >
                {/* Borde superior con brillo sutil */}
                <div className={`absolute inset-x-0 top-0 h-1 rounded-t-[0.95rem] bg-gradient-to-r ${accent.from.replace('/25','/60')} ${accent.to.replace('/25','/60')} opacity-70 group-hover:opacity-100 transition-opacity`} />
                <div className="flex items-center gap-2.5 mb-1.5 sm:mb-2">
                  {/* Punto de color por proyecto */}
                  <span className={`inline-block w-2.5 h-2.5 rounded-full shadow-sm ${accent.dot}`} aria-hidden />
                  <span className="text-base sm:text-lg font-bold text-gray-900 dark:text-zinc-100 tracking-tight">{p.title}</span>
                </div>
                <div className="relative aspect-video bg-black mb-2 rounded-lg overflow-hidden">
                  <video
                    src={p.videoUrl}
                    poster={p.posterUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm text-gray-700 dark:text-zinc-300 mb-2">
                  {language === 'es' ? p.descriptionEs : p.descriptionEn}
                </p>
                <div className="mt-1 flex items-center gap-4">
                  <a
                    href={p.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-600 dark:text-sky-300 font-medium hover:underline"
                    aria-label={language === 'es' ? 'Ver repositorio en GitHub' : 'View repository on GitHub'}
                    title="GitHub"
                  >
                    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path fillRule="evenodd" d="M12 2a10 10 0 0 0-3.16 19.49c.5.1.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.61.07-.61 1 .07 1.53 1.05 1.53 1.05.89 1.52 2.33 1.08 2.9.82.09-.64.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.96 0-1.1.39-2 .1-2.7 0 0 .84-.27 2.75 1.03a9.56 9.56 0 0 1 5 0c1.9-1.3 2.74-1.03 2.74-1.03.19.7.1 1.6.05 2.7 0 3.85-2.34 4.7-4.57 4.95.36.32.67.95.67 1.92v2.84c0 .27.18.59.69.48A10 10 0 0 0 12 2Z" clipRule="evenodd" /></svg>
                    <span className="sr-only">GitHub</span>
                  </a>
                  {p.deployUrl && (
                    <a
                      href={p.deployUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-300 font-medium hover:underline"
                      aria-label={language === 'es' ? 'Ver despliegue en Vercel' : 'View deployment on Vercel'}
                      title="Vercel"
                    >
                      {/* Icono de Vercel */}
                      <svg aria-hidden="true" viewBox="0 0 1155 1000" className="h-5 w-5 fill-current"><path d="M577.3 0L1154.7 1000H0L577.3 0z"/></svg>
                      <span className="sr-only">Vercel</span>
                    </a>
                  )}
                </div>
                {p.techs && p.techs.length > 0 && (
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {p.techs.map(t => (
                      <li key={t} className="text-[11px] px-2 py-1 rounded-full bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 border border-zinc-200/70 dark:border-zinc-700/60">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

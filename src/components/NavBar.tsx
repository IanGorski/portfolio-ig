"use client";
import React, { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import styles from './styles/NavBar.module.css';


const sections = {
  es: [
    { id: "hero", label: "Inicio" },
    { id: "about", label: "Sobre mí" },
    { id: "projects", label: "Proyectos" },
    { id: "skills", label: "Habilidades" },
    { id: "certificaciones", label: "Certificaciones" },
    { id: "contacto", label: "Contacto" }
  ],
  en: [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "certificaciones", label: "Certificates" },
    { id: "contacto", label: "Contact" }
  ]
};


export const NavBar: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(()=>{ setMounted(true); },[]);
  return (
  <nav className={`fixed top-0 left-0 w-full z-50 backdrop-blur bg-gradient-to-br from-blue-100/60 to-gray-100/80 dark:from-blue-900/40 dark:to-gray-800/60 border-b border-blue-300/40 dark:border-blue-900/40 shadow-md transition-all duration-300 ${styles.nav}`}>
      <div className={`${styles.inner} px-4 sm:px-6 py-2 flex items-center justify-between`}>
  <span className={`font-bold text-base sm:text-lg tracking-wide text-gray-900 dark:text-zinc-100 ${styles.brand} px-3 py-1 rounded-xl bg-white/80 dark:bg-gray-900/80 shadow-sm border border-blue-300/40 dark:border-blue-900/40`}>{language === "es" ? "Mi Portfolio" : "My Portfolio"}</span>
        <ul className={`hidden sm:flex md:gap-6 ${styles.menu}`}>
          {sections[language].map(sec => (
            <li key={sec.id} className={styles.link}>
              <a
                href={`#${sec.id}`}
                className="relative px-3 py-1 rounded-xl font-medium text-sm md:text-base text-gray-700 dark:text-gray-200 bg-white/80 dark:bg-gray-900/80 border border-blue-300/40 dark:border-blue-900/40 shadow-sm transition-all duration-200 hover:bg-gradient-to-br hover:from-blue-200/60 hover:to-gray-100/80 dark:hover:from-blue-800/40 dark:hover:to-gray-700/60 hover:shadow-md hover:ring-2 hover:ring-blue-400/60 dark:hover:ring-blue-700/60"
              >
                {sec.label}
              </a>
            </li>
          ))}
        </ul>
  <div className={`ml-3 sm:ml-6 flex items-center gap-2 sm:gap-3 ${styles.actions}`}>
          {/* Botón menú móvil */}
          <button
            className="sm:hidden h-9 w-9 flex items-center justify-center rounded-xl border border-blue-300/40 dark:border-blue-900/40 bg-white/80 dark:bg-gray-900/80 text-gray-700 dark:text-gray-200 shadow-sm hover:bg-gradient-to-br hover:from-blue-200/60 hover:to-gray-100/80 dark:hover:from-blue-800/40 dark:hover:to-gray-700/60 hover:shadow-md transition-all duration-200"
            onClick={()=> setOpen(o=> !o)}
            aria-label={language==='es' ? (open? 'Cerrar menú' : 'Abrir menú') : (open? 'Close menu' : 'Open menu')}
          >
            ☰
          </button>
          <button
            className="h-9 w-9 sm:h-10 sm:w-10 flex items-center justify-center rounded-xl border border-blue-300/40 dark:border-blue-900/40 bg-white/80 dark:bg-gray-900/80 text-gray-700 dark:text-gray-200 shadow-sm hover:bg-gradient-to-br hover:from-blue-200/60 hover:to-gray-100/80 dark:hover:from-blue-800/40 dark:hover:to-gray-700/60 hover:shadow-md hover:text-blue-700 dark:hover:text-blue-400 font-semibold transition-all duration-200 text-xs sm:text-sm"
            onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
            aria-label={language === 'es' ? 'Cambiar a inglés' : 'Switch to Spanish'}
          >
            <span className="select-none">
              {language === 'es' ? 'EN' : 'ES'}
            </span>
          </button>
          <button
            onClick={toggleTheme}
            aria-label={mounted ? (theme === 'dark' ? (language === 'es' ? 'Cambiar a modo claro' : 'Switch to light mode') : (language === 'es' ? 'Cambiar a modo oscuro' : 'Switch to dark mode')) : (language === 'es' ? 'Cambiar tema' : 'Toggle theme')}
            className="h-9 w-9 sm:h-10 sm:w-10 flex items-center justify-center rounded-xl border border-blue-300/40 dark:border-blue-900/40 bg-white/80 dark:bg-gray-900/80 text-gray-700 dark:text-gray-200 shadow-sm hover:bg-gradient-to-br hover:from-blue-200/60 hover:to-gray-100/80 dark:hover:from-blue-800/40 dark:hover:to-gray-700/60 hover:shadow-md hover:text-blue-700 dark:hover:text-blue-400 transition-all duration-200"
          >
            {mounted ? (
              theme === 'dark' ? (
                <span className="text-base sm:text-lg" role="img" aria-hidden="true">🌙</span>
              ) : (
                <span className="text-base sm:text-lg" role="img" aria-hidden="true">☀️</span>
              )
            ) : (
              <span className="text-base sm:text-lg" role="img" aria-hidden="true">◐</span>
            )}
          </button>
        </div>
      </div>
      {/* Dropdown móvil */}
      {open && (
        <div className={`sm:hidden border-t border-blue-300/40 dark:border-blue-900/40 bg-gradient-to-br from-blue-100/60 to-gray-100/80 dark:from-blue-900/40 dark:to-gray-800/60 px-4 py-2 ${styles.dropdown}`}>
          <ul className="flex flex-col gap-2">
            {sections[language].map(sec => (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  className={`block py-1 px-3 rounded-xl font-medium text-gray-700 dark:text-gray-200 bg-white/80 dark:bg-gray-900/80 border border-blue-300/40 dark:border-blue-900/40 shadow-sm transition-all duration-200 hover:bg-gradient-to-br hover:from-blue-200/60 hover:to-gray-100/80 dark:hover:from-blue-800/40 dark:hover:to-gray-700/60 hover:shadow-md hover:ring-2 hover:ring-blue-400/60 dark:hover:ring-blue-700/60`}
                  onClick={()=> setOpen(false)}
                >
                  {sec.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default NavBar;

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
    { id: "contacto", label: "Contacto" } 
  ],
  en: [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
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
    <nav className={`fixed top-0 left-0 w-full bg-white/80 dark:bg-zinc-900/80 border-b border-gray-200 dark:border-zinc-700 z-50 shadow-sm transition-colors ${styles.nav}`}>
      <div className={`${styles.inner} px-4 sm:px-6 py-2`}>
        <span className={`font-bold text-base sm:text-lg tracking-wide text-gray-900 dark:text-zinc-100 ${styles.brand}`}>{language === "es" ? "Mi Portfolio" : "My Portfolio"}</span>
        <ul className={`hidden sm:flex md:gap-6 ${styles.menu}`}>
          {sections[language].map(sec => (
            <li key={sec.id} className={styles.link}>
              <a
                href={`#${sec.id}`}
                className="text-gray-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium text-sm md:text-base transition-colors duration-150"
              >
                {sec.label}
              </a>
            </li>
          ))}
        </ul>
        <div className={`ml-3 sm:ml-6 flex items-center gap-2 sm:gap-3 ${styles.actions}`}>
          {/* Botón menú móvil */}
          <button
            className="sm:hidden h-9 w-9 flex items-center justify-center rounded-lg border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-gray-700 dark:text-zinc-200 shadow-sm hover:bg-blue-100 dark:hover:bg-zinc-700 transition-colors"
            onClick={()=> setOpen(o=> !o)}
            aria-label={language==='es' ? (open? 'Cerrar menú' : 'Abrir menú') : (open? 'Close menu' : 'Open menu')}
          >
            ☰
          </button>
          <button
            className="h-9 w-9 sm:h-10 sm:w-10 flex items-center justify-center rounded-lg border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-gray-700 dark:text-zinc-200 shadow-sm hover:bg-blue-100 dark:hover:bg-zinc-700 hover:text-blue-700 dark:hover:text-blue-400 font-semibold transition-colors duration-150 text-xs sm:text-sm"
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
            className="h-9 w-9 sm:h-10 sm:w-10 flex items-center justify-center rounded-lg border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-gray-700 dark:text-zinc-200 shadow-sm hover:bg-blue-100 dark:hover:bg-zinc-700 hover:text-blue-700 dark:hover:text-blue-400 transition-colors duration-150"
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
        <div className={`sm:hidden border-t border-gray-200 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/90 px-4 py-2 ${styles.dropdown}`}>
          <ul className="flex flex-col gap-2">
            {sections[language].map(sec => (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  className={`block py-1 text-gray-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium ${styles.dropdownLink}`}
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

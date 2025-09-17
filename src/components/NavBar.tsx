"use client";
import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";


const sections = {
  es: [
    { id: "hero", label: "Inicio" },
    { id: "about", label: "Sobre mí" },
    { id: "projects", label: "Proyectos" },
    { id: "contact", label: "Contacto" }
  ],
  en: [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" }
  ]
};


export const NavBar: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur border-b border-gray-200 dark:border-zinc-700 z-50 shadow-sm transition-colors">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-6 py-2">
        <span className="font-bold text-lg tracking-wide text-gray-900 dark:text-zinc-100">{language === "es" ? "Mi Portfolio" : "My Portfolio"}</span>
        <ul className="flex gap-6">
          {sections[language].map(sec => (
            <li key={sec.id}>
              <a
                href={`#${sec.id}`}
                className="text-gray-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors duration-150"
              >
                {sec.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-6 flex items-center gap-3">
          <button
            className="h-10 w-10 flex items-center justify-center rounded-lg border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-gray-700 dark:text-zinc-200 shadow-sm hover:bg-blue-100 dark:hover:bg-zinc-700 hover:text-blue-700 dark:hover:text-blue-400 font-semibold transition-colors duration-150 text-sm"
            onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
            aria-label={language === 'es' ? 'Cambiar a inglés' : 'Switch to Spanish'}
          >
            <span className="select-none">
              {language === 'es' ? 'EN' : 'ES'}
            </span>
          </button>
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? (language === 'es' ? 'Cambiar a modo claro' : 'Switch to light mode') : (language === 'es' ? 'Cambiar a modo oscuro' : 'Switch to dark mode')}
            className="h-10 w-10 flex items-center justify-center rounded-lg border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-gray-700 dark:text-zinc-200 shadow-sm hover:bg-blue-100 dark:hover:bg-zinc-700 hover:text-blue-700 dark:hover:text-blue-400 transition-colors duration-150"
          >
            {theme === 'dark' ? (
              <span className="text-lg" role="img" aria-hidden="true">🌙</span>
            ) : (
              <span className="text-lg" role="img" aria-hidden="true">☀️</span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;

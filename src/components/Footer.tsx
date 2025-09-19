"use client";
import React, { useState } from "react";
import ContactModal from "./ContactModal";
import { useLanguage } from '@/context/LanguageContext';

const IconLink: React.FC<{ href: string; label: string; children: React.ReactNode }> = ({ href, label, children }) => {
    const isHttp = href.startsWith('http');
    return (
        <a
            href={href}
            {...(isHttp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            aria-label={label}
            className="h-9 w-9 sm:h-10 sm:w-10 md:h-11 md:w-11 flex items-center justify-center rounded-md text-blue-600 dark:text-blue-400 opacity-100 drop-shadow-sm md:drop-shadow hover:text-blue-500 dark:hover:text-sky-300 transition-colors transition-transform duration-150 ease-out hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500/60 focus-visible:outline-offset-2"
        >
            {children}
        </a>
    );
};

export default function Footer() {
    const { language } = useLanguage();
    const title = language === 'es' ? 'Contacto' : 'Contact';
    const LINKS = {
        email: 'gorskiandev@gmail.com',
        github: 'https://github.com/IanGorski',
        linkedin: 'https://www.linkedin.com/',
        instagram: 'https://www.instagram.com/resistirseguir'
    } as const;
    const [modalOpen, setModalOpen] = useState(false);

    return (
        <footer id="contacto" className="section relative z-30 mt-8 sm:mt-10 md:mt-12 pb-6 sm:pb-7 md:pb-8 pt-2 sm:pt-3" tabIndex={-1} aria-label={title}>
            {/* Solo íconos, sin fondo ni bordes */}
            <div className="flex items-center justify-center flex-wrap gap-2.5 xxs:gap-3 sm:gap-4">
                <div className="flex items-center justify-center flex-wrap gap-2.5 xxs:gap-3 sm:gap-4" role="navigation" aria-label={language === 'es' ? 'Redes sociales' : 'Social links'}>
                    <button
                        type="button"
                        aria-label={language === 'es' ? 'Enviar email' : 'Send email'}
                        onClick={() => setModalOpen(true)}
                        className="h-9 w-9 sm:h-10 sm:w-10 md:h-11 md:w-11 flex items-center justify-center rounded-md text-blue-600 dark:text-blue-400 opacity-100 drop-shadow-sm md:drop-shadow hover:text-blue-500 dark:hover:text-sky-300 transition-colors transition-transform duration-150 ease-out hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500/60 focus-visible:outline-offset-2"
                    >
                        <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 opacity-100 mix-blend-normal drop-shadow-sm md:drop-shadow"><path d="M1.5 6.75A2.25 2.25 0 0 1 3.75 4.5h16.5A2.25 2.25 0 0 1 22.5 6.75v10.5A2.25 2.25 0 0 1 20.25 19.5H3.75A2.25 2.25 0 0 1 1.5 17.25V6.75Zm1.91-.53a.75.75 0 0 0-1.07 1.06l8.25 8.25a.75.75 0 0 0 1.06 0l8.25-8.25a.75.75 0 1 0-1.06-1.06L12 13.69 3.41 6.22Z" /></svg>
                    </button>
                    <IconLink href={LINKS.github} label={language === 'es' ? 'Abrir GitHub' : 'Open GitHub'}>
                        <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 opacity-100 mix-blend-normal drop-shadow-sm md:drop-shadow"><path fillRule="evenodd" d="M12 2a10 10 0 0 0-3.16 19.49c.5.1.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.61.07-.61 1 .07 1.53 1.05 1.53 1.05.89 1.52 2.33 1.08 2.9.82.09-.64.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.96 0-1.1.39-2 .1-2.7 0 0 .84-.27 2.75 1.03a9.56 9.56 0 0 1 5 0c1.9-1.3 2.74-1.03 2.74-1.03.19.7.1 1.6.05 2.7 0 3.85-2.34 4.7-4.57 4.95.36.32.67.95.67 1.92v2.84c0 .27.18.59.69.48A10 10 0 0 0 12 2Z" clipRule="evenodd" /></svg>
                    </IconLink>
                    <IconLink href={LINKS.linkedin} label={language === 'es' ? 'Abrir LinkedIn' : 'Open LinkedIn'}>
                        <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 opacity-100 mix-blend-normal drop-shadow-sm md:drop-shadow"><path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.8v2h.05c.53-1 1.82-2 3.75-2C20.5 8.5 23 11 23 15.2V23h-4v-6.8c0-1.6-.03-3.6-2.2-3.6-2.2 0-2.54 1.7-2.54 3.5V23h-4V8.5z" /></svg>
                    </IconLink>
                    <IconLink href={LINKS.instagram} label={language === 'es' ? 'Abrir Instagram' : 'Open Instagram'}>
                        <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 opacity-100 mix-blend-normal drop-shadow-sm md:drop-shadow"><path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm0 2h10c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3zm11 1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" /></svg>
                    </IconLink>
                </div>
            </div>
            <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
        </footer>
    );
}

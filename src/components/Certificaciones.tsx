import React, { useState } from "react";
import Image from "next/image";
import { useLanguage } from '@/context/LanguageContext';

const CERT_IMG = "/photos/Certificado.png";

export default function Certificaciones() {
    const { language } = useLanguage();
    const title = language === 'es' ? 'Certificaciones' : 'Certifications';
    const desc = language === 'es'
        ? 'Certificado validado en blockchain: Desarrollo Web Front-end Developer.'
        : 'Blockchain-validated certificate: Front-end Web Development.';
    const verifyText = language === 'es' ? 'Verificar' : 'Verify';
    // Si tienes un enlace de verificación, reemplaza la URL abajo:
    const verifyUrl = null; // ejemplo: "https://blockchain-cert.com/verify/123"

    // Estado para desplegar/cerrar
    const [open, setOpen] = useState(false);

    return (
        <section id="certificaciones" className="section py-10 xxs:py-8">
            <button
                type="button"
                aria-expanded={open}
                aria-controls="cert-list"
                onClick={() => setOpen(o => !o)}
                className="w-full flex items-center gap-2.5 px-4 py-4 sm:py-5 rounded-[0.95rem] border border-blue-100/80 dark:border-zinc-800 bg-gradient-to-br from-blue-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-md hover:shadow-xl focus:ring-2 ring-blue-400/60 transition-all duration-300 cursor-pointer outline-none focus:outline-none will-change-transform ring-offset-1 ring-offset-white dark:ring-offset-zinc-900 mb-4"
                style={{ userSelect: 'none' }}
            >
                <span className="inline-block w-2.5 h-2.5 rounded-full shadow-sm bg-blue-500" aria-hidden />
                <span className="text-base sm:text-lg font-bold text-gray-900 dark:text-zinc-100 tracking-tight flex-1 text-left">{title}</span>
                <span
                    style={{ transition: 'transform 0.2s', transform: open ? 'rotate(90deg)' : 'rotate(0deg)' }}
                    className="ml-2 text-blue-600 dark:text-blue-400"
                    aria-hidden
                >
                    <svg width="22" height="22" viewBox="0 0 24 24"><path fill="currentColor" d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z" /></svg>
                </span>
            </button>
            <div
                id="cert-list"
                className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'} px-2`}
                aria-hidden={!open}
            >
                <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 bg-gradient-to-br from-blue-50 to-white dark:from-zinc-900 dark:to-zinc-900 rounded-2xl p-5 md:p-8 shadow-md w-full">
                    <a
                        href={CERT_IMG}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={language === 'es' ? 'Ver imagen completa' : 'View full image'}
                        className="flex-shrink-0 rounded-xl overflow-hidden shadow-lg border border-blue-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-400/60"
                        tabIndex={0}
                    >
                        <Image
                            src={CERT_IMG}
                            alt={desc}
                            width={360}
                            height={260}
                            className="w-[360px] h-[260px] object-contain rounded-xl cursor-zoom-in"
                            priority
                        />
                    </a>
                    <div className="flex-1 flex flex-col items-start justify-center">
                        <p className="mb-2 text-base sm:text-lg font-medium">{desc}</p>
                        {verifyUrl && (
                            <a href={verifyUrl} target="_blank" rel="noopener noreferrer" className="mt-2 px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition-colors duration-150">
                                {verifyText}
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

"use client";
import React from "react";

/**
 * SVG decorativo: íconos de código y rutas tipo circuito, animación stroke-dashoffset lenta.
 * Componente limpiado de duplicados y marcado inválido.
 */
export const BackgroundDecor: React.FC = () => {
    return (
        <>
            <svg
                aria-hidden="true"
                className="decor-svg-root absolute inset-0 w-full h-full -z-40 pointer-events-none"
                viewBox="0 0 1920 1080"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Rutas tipo circuito */}
                <path className="decor-circuit will-change-auto" d="M200 200 Q400 100 600 200 T1000 200 T1600 400" />
                <path className="decor-circuit will-change-auto" d="M300 800 Q600 900 900 800 T1500 900" />
                <path className="decor-circuit2 will-change-auto" d="M100 600 Q300 500 500 600 T900 500 T1300 700" />
                <path className="decor-circuit2 will-change-auto" d="M1700 200 Q1600 300 1500 200 T1200 300" />
                <path className="decor-circuit3 will-change-auto" d="M600 300 Q800 400 1000 300 T1400 400" />
                <path className="decor-circuit3 will-change-auto" d="M400 1000 Q700 950 1000 1000 T1600 950" />
                <path className="decor-circuit2 will-change-auto" d="M200 900 Q350 950 500 900 T900 950 T1300 900" />
                <path className="decor-circuit3 will-change-auto" d="M1600 800 Q1700 850 1800 800 T1900 850" />
                <path className="decor-circuit2 will-change-auto" d="M100 500 Q200 400 300 500 T500 400 T700 500" />
                <path className="decor-circuit3 will-change-auto" d="M1700 600 Q1750 700 1800 600 T1900 700" />

                {/* Figuras geométricas pequeñas */}
                <circle cx="400" cy="400" r="18" stroke="#7C7CFF" strokeWidth="2" opacity="0.11" />
                <rect x="1700" y="900" width="28" height="28" rx="7" stroke="#00BFFF" strokeWidth="2" opacity="0.09" />
                <circle cx="1200" cy="900" r="10" stroke="#FF8C00" strokeWidth="2" opacity="0.09" />
                <rect x="100" y="100" width="16" height="16" rx="4" stroke="#FF8C00" strokeWidth="2" opacity="0.07" />
                <circle cx="1800" cy="1000" r="12" stroke="#7C7CFF" strokeWidth="2" opacity="0.07" />
                <circle cx="250" cy="700" r="8" stroke="#00BFFF" strokeWidth="2" opacity="0.13" />
                <rect x="600" y="300" width="12" height="12" rx="3" stroke="#FF8C00" strokeWidth="2" opacity="0.12" />
                <circle cx="1700" cy="300" r="7" stroke="#7C7CFF" strokeWidth="2" opacity="0.12" />
                <rect x="300" y="800" width="10" height="10" rx="2" stroke="#00BFFF" strokeWidth="2" opacity="0.11" />
                <circle cx="900" cy="600" r="6" stroke="#FF8C00" strokeWidth="2" opacity="0.13" />
                <rect x="1500" y="700" width="14" height="14" rx="4" stroke="#7C7CFF" strokeWidth="2" opacity="0.12" />
                <circle cx="120" cy="80" r="14" stroke="#FF8C00" strokeWidth="2" opacity="0.14" />
                <rect x="60" y="40" width="20" height="20" rx="5" stroke="#00BFFF" strokeWidth="2" opacity="0.13" />

                {/* Símbolos de código dispersos */}
                <text x="600" y="200" fontSize="18" fontFamily="monospace" fill="#00BFFF" opacity="0.13">{'{}'}</text>
                <text x="300" y="300" fontSize="16" fontFamily="monospace" fill="#FF8C00" opacity="0.13">{'<>'}</text>
                <text x="1700" y="600" fontSize="16" fontFamily="monospace" fill="#7C7CFF" opacity="0.13">{'[]'}</text>
                <text x="1200" y="800" fontSize="18" fontFamily="monospace" fill="#00BFFF" opacity="0.13">{'</>'}</text>
                <text x="90" y="60" fontSize="22" fontFamily="monospace" fill="#7C7CFF" opacity="0.15">{'[]'}</text>
                <text x="1780" y="90" fontSize="20" fontFamily="monospace" fill="#00BFFF" opacity="0.14">{'<>'}</text>
                <text x="950" y="270" fontSize="24" fontFamily="monospace" fill="#7C7CFF" opacity="0.15">{'{}'}</text>
                <text x="140" y="1010" fontSize="18" fontFamily="monospace" fill="#7C7CFF" opacity="0.14">{'</>'}</text>
                <text x="1720" y="1010" fontSize="18" fontFamily="monospace" fill="#7C7CFF" opacity="0.14">{'[]'}</text>
                <text x="180" y="180" fontSize="44" fontFamily="monospace" fill="#7C7CFF" opacity="0.15">{'<>'}</text>
                <text x="1550" y="420" fontSize="38" fontFamily="monospace" fill="#00BFFF" opacity="0.13">{'{}'}</text>
                <text x="900" y="1050" fontSize="36" fontFamily="monospace" fill="#FF8C00" opacity="0.13">{'[]'}</text>
                <text x="300" y="950" fontSize="28" fontFamily="monospace" fill="#7C7CFF" opacity="0.11">{'</>'}</text>
                <text x="1800" y="200" fontSize="24" fontFamily="monospace" fill="#00BFFF" opacity="0.10">{'{}'}</text>
                <text x="1700" y="1050" fontSize="22" fontFamily="monospace" fill="#FF8C00" opacity="0.10">{'<>'}</text>
                <text x="100" y="1050" fontSize="22" fontFamily="monospace" fill="#00BFFF" opacity="0.10">{'[]'}</text>

                {/* Zona inferior adicional */}
                <circle cx="400" cy="1040" r="22" stroke="#7C7CFF" strokeWidth="3" opacity="0.22" />
                <rect x="800" y="1020" width="36" height="36" rx="8" stroke="#00BFFF" strokeWidth="3" opacity="0.18" />
                <text x="1200" y="1060" fontSize="38" fontFamily="monospace" fill="#FF8C00" opacity="0.18">{'<>'}</text>
                <text x="1500" y="1040" fontSize="38" fontFamily="monospace" fill="#7C7CFF" opacity="0.18">{'{}'}</text>
                <circle cx="1800" cy="1040" r="18" stroke="#00BFFF" strokeWidth="3" opacity="0.16" />
            </svg>
        </>
    );
};

export default BackgroundDecor;

"use client";
import React from "react";

type LogoVariant = "universal" | "serif" | "doublebar" | "diagonal";

interface LogoIGVariantsProps {
    variant?: LogoVariant;
    size?: number; // px lado
    animate?: boolean; // trazo animado para mono / minimal
    className?: string;
}

/*
    Variantes implementadas:
    - block (Primary / Geometric Block)
    - rounded (Secondary / Rounded Capsule)
    - mono (Accent / Mono-Line Monogram)
    - ornamental (Signature / Ornamental Refinada) -> reutiliza la versión actual de LogoAnimated de forma simplificada
    - minimal (Minimal Line / Favicon)
    Convenio geométrico base:
    viewBox 0 0 120 120
    Centro G: (62,60)  (desplazamos a y=60 para dar respiro arriba)
    Radio exterior G: 36
    Gap derecha: ~40° (ángulos 320° -> 40°)
    Barra interna: longitud ≈ 38% diámetro = 27.4, y = top + 0.52*diam ≈ (60-36)+0.52*72 = 24 + 37.4 = 61.4
    I ancho ≈ 0.28*diam = 20 (para variantes rellenas); en mono/minimal se usa stroke.
*/

// Coordenadas calculadas para el arco de la G (gap derecha):
// startAngle = 320°, endAngle = 40° (recorremos gran arco CCW). Precomputadas:
const G_ARC_START = {
    x: 62 + 36 * Math.cos((320 * Math.PI) / 180),
    y: 60 + 36 * Math.sin((320 * Math.PI) / 180),
}; // superior derecha
const G_ARC_END = {
    x: 62 + 36 * Math.cos((40 * Math.PI) / 180),
    y: 60 + 36 * Math.sin((40 * Math.PI) / 180),
}; // inferior derecha

// Path para arco grande (280° aprox)
const G_ARC_PATH = `M${G_ARC_START.x.toFixed(2)} ${G_ARC_START.y.toFixed(
    2
)} A36 36 0 1 1 ${G_ARC_END.x.toFixed(2)} ${G_ARC_END.y.toFixed(2)}`;

// Barra interna
const BAR_Y = 61.4;
const BAR_END_X = 62 + 36 - 6; // margen 6
const BAR_LEN = 27.4;
const BAR_START_X = BAR_END_X - BAR_LEN; // ~64.6

export const LogoIGVariants: React.FC<LogoIGVariantsProps> = ({
    variant = "block",
    size = 160,
    animate = true,
    className = "",
}) => {
    // Animación stroke-dash para paths con data-animate="stroke"
    React.useEffect(() => {
        if (!animate) return;
        const root = document.getElementById("__logo-ig-var-root");
        if (!root) return;
        const animPaths = root.querySelectorAll('path[data-animate="stroke"]');
        animPaths.forEach((p, i) => {
            const len = (p as SVGPathElement).getTotalLength();
            (p as SVGPathElement).style.strokeDasharray = String(len);
            (p as SVGPathElement).style.strokeDashoffset = String(len);
            // force layout
            (p as SVGPathElement).getBoundingClientRect();
            (p as SVGPathElement).style.transition = `stroke-dashoffset 1.2s ease ${i * 0.25
                }s`;
        });
        requestAnimationFrame(() => {
            animPaths.forEach((p) => {
                (p as SVGPathElement).style.strokeDashoffset = "0";
            });
        });
    }, [variant, animate]);

    const gradientDef = (
        <defs>
            <linearGradient
                id="ig-grad"
                x1="0"
                y1="0"
                x2="120"
                y2="120"
                gradientUnits="userSpaceOnUse"
            >
                <stop offset="0%" stopColor="#5fb3ff" />
                <stop offset="55%" stopColor="#7a5bff" />
                <stop offset="100%" stopColor="#ff4fa3" />
            </linearGradient>
            <mask id="g-block-mask" maskUnits="userSpaceOnUse">
                {/* Bloque de la G (anillo) */}
                <rect x="0" y="0" width="120" height="120" fill="black" />
                {/* Dibujamos el anillo con stroke grueso blanco para máscara */}
                <path
                    d={G_ARC_PATH}
                    stroke="white"
                    strokeWidth={14}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                />
                {/* Barra interna */}
                <rect
                    x={BAR_START_X}
                    y={BAR_Y - 7}
                    width={BAR_LEN}
                    height={14}
                    rx={2}
                    fill="white"
                />
            </mask>
            <mask id="g-negative-mask" maskUnits="userSpaceOnUse">
                <rect x="0" y="0" width="120" height="120" fill="white" />
                {/* Recortamos la I del relleno */}
                <rect x={20} y={24} width={20} height={72} rx={4} fill="black" />
            </mask>
        </defs>
    );

    let IPart: React.ReactNode = null;
    let GPart: React.ReactNode = null;

    switch (variant) {
        case "universal":
            IPart = null;
            GPart = (
                <>
                    {/* G geométrica universal inspirada en Helvetica/Futura */}
                    <path
                        data-animate="stroke"
                        d="M90 40 A36 36 0 1 1 90 80"
                        stroke="url(#ig-grad)"
                        strokeWidth={10}
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        data-animate="stroke"
                        d="M90 65 H70"
                        stroke="url(#ig-grad)"
                        strokeWidth={10}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </>
            );
            break;
        case "serif":
            IPart = null;
            GPart = (
                <>
                    {/* G con serif sutil */}
                    <path
                        data-animate="stroke"
                        d="M90 40 A36 36 0 1 1 90 80"
                        stroke="url(#ig-grad)"
                        strokeWidth={10}
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        data-animate="stroke"
                        d="M90 65 H70"
                        stroke="url(#ig-grad)"
                        strokeWidth={10}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        data-animate="stroke"
                        d="M90 65 Q95 67 90 69"
                        stroke="url(#ig-grad)"
                        strokeWidth={6}
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </>
            );
            break;
        case "doublebar":
            IPart = null;
            GPart = (
                <>
                    {/* G con doble barra interna */}
                    <path
                        data-animate="stroke"
                        d="M90 40 A36 36 0 1 1 90 80"
                        stroke="url(#ig-grad)"
                        strokeWidth={10}
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        data-animate="stroke"
                        d="M90 60 H70"
                        stroke="url(#ig-grad)"
                        strokeWidth={10}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        data-animate="stroke"
                        d="M90 75 H70"
                        stroke="url(#ig-grad)"
                        strokeWidth={10}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </>
            );
            break;
        case "diagonal":
            IPart = null;
            GPart = (
                <>
                    {/* G con barra interna diagonal */}
                    <path
                        data-animate="stroke"
                        d="M90 40 A36 36 0 1 1 90 80"
                        stroke="url(#ig-grad)"
                        strokeWidth={10}
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        data-animate="stroke"
                        d="M90 65 L70 80"
                        stroke="url(#ig-grad)"
                        strokeWidth={10}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </>
            );
            break;
        default:
            IPart = null;
            GPart = null;
            break;
    }

    return (
        <div
            id="__logo-ig-var-root"
            className={`logo-ig-var inline-flex items-center justify-center ${className}`}
            aria-label={`Logo IG variante ${variant}`}
            data-size={size}
        >
            <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
                {gradientDef}
                {/* Círculo envolvente opcional (estético) */}
                <circle
                    cx={60}
                    cy={60}
                    r={56}
                    stroke="url(#ig-grad)"
                    strokeWidth={2}
                    opacity={0.35}
                />
                {IPart}
                {GPart}
            </svg>
        </div>
    );
};

// Estilo dinámico: aplicamos tamaño vía attribute selector (al cargar en cliente)
if (typeof document !== "undefined") {
    const styleId = "logo-ig-variants-dynamic";
    if (!document.getElementById(styleId)) {
        const s = document.createElement("style");
        s.id = styleId;
        s.textContent = `
      .logo-ig-var[data-size] { width: attr(data-size px); height: attr(data-size px); }
    `;
        document.head.appendChild(s);
    }
}

export default LogoIGVariants;

"use client";
import { useEffect, useRef } from 'react';

// Componente para previsualizar solo la G y validar su forma sin interferencias.
export default function GPreview() {
    const gRef = useRef<SVGGElement | null>(null);
    useEffect(() => {
        const paths = gRef.current?.querySelectorAll('path[data-animate="true"]');
        if (!paths) return;
        paths.forEach((p, i) => {
            const len = (p as SVGPathElement).getTotalLength();
            (p as SVGPathElement).style.strokeDasharray = String(len);
            (p as SVGPathElement).style.strokeDashoffset = String(len);
            // flush
            (p as SVGPathElement).getBoundingClientRect();
            (p as SVGPathElement).style.transition = `stroke-dashoffset 1s ease ${i * 0.5}s`;
        });
        requestAnimationFrame(() => {
            paths.forEach(p => { (p as SVGPathElement).style.strokeDashoffset = '0'; });
        });
    }, []);

    return (
        <div className="flex flex-col items-center gap-4">
            <svg width={180} height={180} viewBox="0 0 110 110">
                <defs>
                    <linearGradient id="grad-g" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#5fb3ff" />
                        <stop offset="55%" stopColor="#7a5bff" />
                        <stop offset="100%" stopColor="#ff4fa3" />
                    </linearGradient>
                </defs>
                <circle cx={55} cy={55} r={52} stroke="url(#grad-g)" strokeWidth={2} opacity={0.35} />
                <g ref={gRef}>
                    <path data-animate="true" d="M76 43 A24 24 0 1 1 76 67" stroke="url(#grad-g)" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <path data-animate="true" d="M76 55 H60" stroke="url(#grad-g)" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </g>
            </svg>
            <p className="text-[14px] opacity-70 m-0 font-sans">Previsualización aislada de la G</p>
        </div>
    );
}

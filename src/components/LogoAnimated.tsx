"use client";
import { useEffect, useRef } from 'react';

export default function LogoAnimated(){
  const groupRef = useRef<SVGGElement | null>(null);

  useEffect(()=>{
    const paths = groupRef.current?.querySelectorAll('path[data-animate="true"]') as NodeListOf<SVGPathElement> | undefined;
    if(!paths) return;
    paths.forEach((p, i)=>{
      const length = p.getTotalLength();
      p.style.strokeDasharray = String(length);
      p.style.strokeDashoffset = String(length);
      // layout flush
      p.getBoundingClientRect();
      const base = 1.1; // duracion base
      const delay = i * 0.65; // escalonado
      p.style.transition = `stroke-dashoffset ${base}s ease ${delay}s`;
    });
    requestAnimationFrame(()=>{
      paths.forEach(p=>{ p.style.strokeDashoffset = '0'; });
    });
  },[]);

  return (
    <div className="mb-6" aria-label="Logo IG">{/* Animación secuencial I -> G -> unión */}
  {/* Ampliamos el viewBox para que la G no se recorte y recentramos todo */}
  <svg width="140" height="140" viewBox="0 0 110 110" fill="none" className="animate-[floatSlow_6s_ease-in-out_infinite]">
        <defs>
          <linearGradient id="grad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5fb3ff" />
            <stop offset="55%" stopColor="#7a5bff" />
            <stop offset="100%" stopColor="#ff4fa3" />
          </linearGradient>
        </defs>
  <circle cx="55" cy="55" r="52" stroke="url(#grad)" strokeWidth="2" opacity="0.35" />
        <g ref={groupRef}>
          {/* I (recentrada) */}
          <path data-animate="true" d="M35 25 L35 75" stroke="url(#grad)" strokeWidth="5" strokeLinecap="round" />
          {/* G clásica: arco casi completo con gap derecho */}
          <path
            data-animate="true"
            d="M92 43 A18 18 0 1 1 92 67"
            stroke="url(#grad)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="transparent"
          />
          {/* Barra interna horizontal (definiendo la G) */}
          <path
            data-animate="true"
            d="M92 55 H78"
            stroke="url(#grad)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="transparent"
          />
        </g>
      </svg>
    </div>
  );
}
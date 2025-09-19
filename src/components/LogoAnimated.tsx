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
    <div className="mb-6 flex justify-center items-center w-full">
      {/* Animación secuencial I -> G -> unión, viewBox ampliado y centrado */}
      <svg
        viewBox="0 0 110 110"
        fill="none"
        className="w-20 xxs:w-16 xs:w-20 sm:w-24 md:w-28 lg:w-32 h-auto max-w-full animate-[floatSlow_6s_ease-in-out_infinite] logo-animated-svg"
        aria-label="Logo IG"
      >
        <defs>
          <linearGradient id="grad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5fb3ff" />
            <stop offset="55%" stopColor="#7a5bff" />
            <stop offset="100%" stopColor="#ff4fa3" />
          </linearGradient>
        </defs>
  <circle cx="55" cy="55" r="52" stroke="url(#grad)" strokeWidth="2" opacity="0.35" />
        <g>
          {/* Animación escalonada, rebote y gradiente animado */}
          <style>{`
            .logo-ig-i {
              opacity: 0;
              transform: scale(0.7) translateY(20px);
              filter: drop-shadow(0 0 8px #5fb3ff88);
              animation: logoIGFadeInI 1s cubic-bezier(.5,1.5,.5,1) 0.2s forwards;
            }
            .logo-ig-g {
              opacity: 0;
              transform: scale(0.7) translateY(20px);
              filter: drop-shadow(0 0 8px #ff4fa388);
              animation: logoIGFadeInG 1s cubic-bezier(.5,1.5,.5,1) 0.7s forwards;
            }
            @keyframes logoIGFadeInI {
              60% { transform: scale(1.15) translateY(-6px); }
              80% { transform: scale(0.95) translateY(2px); }
              100% { opacity: 1; transform: scale(1) translateY(0); }
            }
            @keyframes logoIGFadeInG {
              60% { transform: scale(1.15) translateY(-6px); }
              80% { transform: scale(0.95) translateY(2px); }
              100% { opacity: 1; transform: scale(1) translateY(0); }
            }
            .logo-ig-gradient {
              animation: gradMove 3s linear infinite alternate;
            }
            @keyframes gradMove {
              0% { stop-color: #5fb3ff; }
              50% { stop-color: #ff4fa3; }
              100% { stop-color: #5fb3ff; }
            }
          `}</style>
          <text
            x="55"
            y="56"
            textAnchor="middle"
            dominantBaseline="middle"
            fontFamily="Helvetica, Arial, sans-serif"
            fontWeight="bold"
            fontSize="40"
            letterSpacing="2"
            fill="url(#grad)"
            className="logo-ig-i"
          >I G</text>
          <defs>
            <linearGradient id="grad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" className="logo-ig-gradient" />
              <stop offset="55%" stopColor="#7a5bff" />
              <stop offset="100%" className="logo-ig-gradient" />
            </linearGradient>
          </defs>
        </g>
      </svg>
    </div>
  );
}
"use client";
import React from "react";

interface AnimatedGradientBackgroundProps {
    className?: string;
    speedSeconds?: number; // ciclo completo de animación
    opacity?: number; // opacidad global de la capa
    blur?: number; // blur opcional para suavizar
}

/**
 * Capa de gradiente animado de muy bajo ruido visual.
 * Usa múltiples radial-gradient superpuestos y un keyframe lento.
 */
export const AnimatedGradientBackground: React.FC<AnimatedGradientBackgroundProps> = ({
    className,
    speedSeconds = 75,
    opacity = 0.65,
    blur = 0
}) => {
    const duration = `${speedSeconds}s`;
    return (
        <div aria-hidden="true" className={`pointer-events-none fixed inset-0 -z-50 overflow-hidden ${className || ''} agb-root`} data-blur={blur} data-opacity={opacity} data-duration={duration}>
            <div className="absolute inset-0 animate-gradientMotion agb-layer" />
            <div className="absolute inset-0 mix-blend-overlay opacity-[0.15] dark:opacity-[0.22] agb-overlay" />
            <style jsx global>{`
        .agb-root { opacity: var(--agb-opacity); }
        .agb-root[data-blur] { filter: blur(var(--agb-blur)); }
        .agb-layer {
          animation-duration: var(--agb-duration);
          background-image: radial-gradient(circle at 20% 30%, rgba(120,119,198,0.35), transparent 60%),
            radial-gradient(circle at 80% 40%, rgba(0,126,255,0.25), transparent 65%),
            radial-gradient(circle at 40% 70%, rgba(255,140,0,0.25), transparent 60%),
            radial-gradient(circle at 75% 80%, rgba(255,0,128,0.18), transparent 65%);
          background-size: 200% 200%;
          background-attachment: fixed;
        }
        .agb-overlay { background: linear-gradient(115deg, rgba(255,255,255,0.12), rgba(255,255,255,0) 60%); }
        .agb-root { --agb-duration: ${duration}; --agb-opacity: ${opacity}; --agb-blur: ${blur}px; }
        @keyframes gradientMotion {
          0% { transform: translate3d(0%,0%,0); }
          25% { transform: translate3d(-10%, 5%, 0); }
          50% { transform: translate3d(5%, -10%, 0); }
          75% { transform: translate3d(-5%, 10%, 0); }
          100% { transform: translate3d(0%,0%,0); }
        }
        .animate-gradientMotion { animation: gradientMotion linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .animate-gradientMotion { animation: none; }
        }
      `}</style>
        </div>
    );
};

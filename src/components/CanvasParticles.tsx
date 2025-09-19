"use client";
import { useEffect, useRef } from 'react';

interface Particle { x: number; y: number; vx: number; vy: number; size: number; }

const BASE_PARTICLES = 90;
const SPEED = 0.25;
const LINK_DIST = 140;

export default function CanvasParticles() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number | null>(null);
  const mouse = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // init particles (menos partículas en móvil o DPR alto)
    const dpr = window.devicePixelRatio || 1;
    const small = window.innerWidth < 380;
    const count = Math.max(40, Math.round(BASE_PARTICLES * (small ? 0.6 : 1) * (dpr > 2 ? 0.7 : 1)));
    particlesRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * SPEED,
      vy: (Math.random() - 0.5) * SPEED,
      size: 1 + Math.random() * 2
    }));

    const tick = () => {
      if (!canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 0.6;
      const particles = particlesRef.current;

      // Actualiza la posición de cada partícula según su velocidad
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width; else if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height; else if (p.y > canvas.height) p.y = 0;
      }

      // conexiones entre partículas
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DIST) {
            const alpha = 1 - dist / LINK_DIST;
            ctx.strokeStyle = `rgba(95,179,255,${alpha * 0.45})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }

      // atracción del mouse
      if (mouse.current.active) {
        for (const p of particles) {
          const dx = mouse.current.x - p.x;
          const dy = mouse.current.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          if (dist < 160) {
            p.vx += (dx / dist) * 0.002;
            p.vy += (dy / dist) * 0.002;
          }
        }
      }

      // dibuja las partículas
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationRef.current = requestAnimationFrame(tick);
    };
    tick();

    const onMove = (e: PointerEvent) => { mouse.current.x = e.clientX; mouse.current.y = e.clientY; };
    const onEnter = () => { mouse.current.active = true; };
    const onLeave = () => { mouse.current.active = false; };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerdown', onEnter);
    window.addEventListener('pointerup', onLeave);
    window.addEventListener('pointerleave', onLeave);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onEnter);
      window.removeEventListener('pointerup', onLeave);
      window.removeEventListener('pointerleave', onLeave);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="fixed inset-0 -z-10 opacity-60 xxs:opacity-50 [mask-image:radial-gradient(circle_at_center,rgba(0,0,0,.9),rgba(0,0,0,0.3))]"
      aria-hidden="true"
    />
  );
}
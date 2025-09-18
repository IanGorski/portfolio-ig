"use client";
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { useRef, useState, useEffect, Suspense } from 'react';
import * as THREE from 'three';

function RotatingTorus({ paused, hover, lowDetail }: { paused: boolean; hover: boolean; lowDetail: boolean; }){
  const meshRef = useRef<THREE.Mesh>(null!);
  const startRef = useRef<number | null>(null);
  const tubularSegments = lowDetail ? 120 : 220; // menos segmentos si dispositivo de alta densidad o móvil
  const radialSegments = lowDetail ? 20 : 32;
  useFrame((state, delta)=>{
    if (!meshRef.current) return;
    if (startRef.current === null) startRef.current = state.clock.elapsedTime;
    const t = Math.min(1, ((state.clock.elapsedTime - startRef.current) / 1.2));
    const ease = t*t*(3-2*t);
    meshRef.current.scale.setScalar(0.4 + ease * 0.6);
    const mat = meshRef.current.material as THREE.MeshStandardMaterial;
    if (mat) mat.opacity = 0.1 + ease * 0.9;
    if (paused) return;
    const speedFactor = hover ? 2.2 : 1;
    meshRef.current.rotation.x += delta * 0.3 * speedFactor;
    meshRef.current.rotation.y += delta * 0.45 * speedFactor;
  });
  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      <torusKnotGeometry args={[1,0.35,tubularSegments,radialSegments,2,5]} />
      <meshStandardMaterial transparent color="#5fb3ff" metalness={0.4} roughness={0.25} envMapIntensity={0.9} />
    </mesh>
  );
}

export function Scene3D() {
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [showEnv, setShowEnv] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [lowDetail, setLowDetail] = useState<undefined | boolean>(undefined);
  // Detectar condiciones para reducir geometría SOLO en cliente
  useEffect(()=>{
    if (typeof window !== 'undefined') {
      const dpr = window.devicePixelRatio || 1;
      const small = window.innerWidth < 640;
      setLowDetail(dpr > 2 || small);
    }
  },[]);
  useEffect(()=>{
    const id = setTimeout(()=> setShowEnv(true), 800); // lazy load env para LCP
    return ()=> clearTimeout(id);
  },[]);
  // Ocultar hint tras 4s o primera interacción
  useEffect(()=>{
    const id = setTimeout(()=> setShowHint(false), 4000);
    return ()=> clearTimeout(id);
  },[]);
  return (
    <div className="w-full relative group h-[52vh] xxs:h-[48vh] min-h-[360px] xxs:min-h-[320px] md:min-h-[420px] max-h-[560px]"
      onMouseEnter={()=> setHover(true)}
      onMouseLeave={()=> setHover(false)}
      onPointerDown={()=> setShowHint(false)}
    >
      {/* Capa decorativa minimalista (sin borde marcado) */}
      <div className="pointer-events-none absolute inset-0 rounded-xl overflow-hidden">
        {/* Gradiente base suave */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(120,170,255,0.28),transparent_70%)] dark:bg-[radial-gradient(circle_at_70%_60%,rgba(120,170,255,0.18),transparent_75%)]" />
        {/* Glow animado */}
        <div className="absolute inset-0 mix-blend-screen opacity-70 dark:opacity-50 animate-glow-grad bg-[conic-gradient(from_0deg,rgba(99,155,255,0.25),rgba(0,0,0,0)_120deg,rgba(99,155,255,0.25)_240deg)]" />
        {/* Sutil borde interior usando mask */}
        <div className="absolute inset-0 rounded-xl ring-1 ring-white/20 dark:ring-white/10" />
      </div>
      <Canvas
        shadows
        gl={{ antialias: true, alpha: true }}
        camera={{ position:[4,3,5], fov:50 }}
        className="!absolute inset-0 !bg-transparent"
      >
        {/* Iluminación más suave y neutra para integrarse con el fondo */}
        <ambientLight intensity={0.55} />
        <directionalLight position={[5,8,4]} intensity={1} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
        <spotLight position={[-6,6,-4]} angle={0.5} intensity={0.5} penumbra={0.6} />
        <group position={[0,0,0]}> 
          <RotatingTorus paused={paused} hover={hover} lowDetail={lowDetail ?? false} />
          {/* Sombra de contacto suave en lugar del disco oscuro */}
          <ContactShadows
            position={[0,-1.4,0]}
            opacity={0.4}
            width={8}
            height={8}
            blur={2.4}
            far={8}
            resolution={256}
            color="#1d2732"
          />
        </group>
        {showEnv && (
          <Suspense fallback={null}>
            <Environment preset="studio" />
          </Suspense>
        )}
        <OrbitControls enablePan={false} minDistance={3} maxDistance={10} />
      </Canvas>
      <div className="absolute top-5 left-6 flex items-center gap-2 z-10">
        {showHint && (
          <div className="text-[11px] px-2 py-1 rounded-md bg-white/70 dark:bg-zinc-900/60 backdrop-blur border border-white/40 dark:border-white/10 text-gray-800 dark:text-zinc-200 shadow-sm transition-all duration-500 will-change-[opacity,transform] animate-[fadeOutHint_4s_forwards]">
            Arrastra para rotar
          </div>
        )}
        <button
          onClick={()=> setPaused(p=> !p)}
          className="h-7 w-7 flex items-center justify-center rounded-md bg-white/70 dark:bg-zinc-800/60 backdrop-blur border border-white/50 dark:border-white/10 text-gray-700 dark:text-zinc-200 text-xs font-medium hover:bg-blue-100 dark:hover:bg-zinc-700 transition-colors shadow-sm"
          aria-label={paused ? 'Reanudar rotación' : 'Pausar rotación'}
        >
          {paused ? '▶' : 'Ⅱ'}
        </button>
      </div>
    </div>
  );
}
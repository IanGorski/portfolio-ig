"use client";
import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export default function Scene3DThree(){
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [showHint, setShowHint] = useState(true);

  useEffect(()=>{
    const container = containerRef.current;
    if(!container) return;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias:true, alpha:true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio ?? 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(4,3,5);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const dir = new THREE.DirectionalLight(0xffffff, 1);
    dir.position.set(5,8,4);
    dir.castShadow = true;
    dir.shadow.mapSize.set(1024,1024);
    scene.add(dir);
    const spot = new THREE.SpotLight(0xffffff, 0.5);
    spot.position.set(-6,6,-4);
    spot.angle = 0.5;
    spot.penumbra = 0.6;
    scene.add(spot);

    // Geometry
    const geometry = new THREE.TorusKnotGeometry(1, 0.35, 220, 32, 2, 5);
    const material = new THREE.MeshStandardMaterial({ color: '#5fb3ff', metalness: 0.4, roughness: 0.25, transparent: true, opacity: 1 });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);

    // Simple fake contact shadow via plane with gradient texture
    const planeGeo = new THREE.PlaneGeometry(8,8);
    const shadowTex = new THREE.TextureLoader().load(
      // Tiny radial gradient encoded as data URL (keeps it self‑contained)
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">
           <defs>
             <radialGradient id="g" cx="50%" cy="50%" r="50%">
               <stop offset="0%" stop-color="black" stop-opacity="0.35"/>
               <stop offset="100%" stop-color="black" stop-opacity="0"/>
             </radialGradient>
           </defs>
           <rect width="256" height="256" fill="url(#g)"/>
         </svg>`)
    );
    shadowTex.colorSpace = THREE.SRGBColorSpace;
    const planeMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true });
    const plane = new THREE.Mesh(planeGeo, planeMat);
    plane.rotation.x = -Math.PI/2;
    plane.position.y = -1.4;
    scene.add(plane);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.minDistance = 3;
    controls.maxDistance = 10;

    // Resize
    const onResize = () => {
      if(!container) return;
      const { clientWidth, clientHeight } = container;
      renderer.setSize(clientWidth, clientHeight);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    // Animation
    let raf = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      if(!paused){
        mesh.rotation.x += delta * 0.3;
        mesh.rotation.y += delta * 0.45;
      }
      renderer.render(scene, camera);
    };
    animate();

    const cleanup = () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      geometry.dispose();
      material.dispose();
      planeGeo.dispose();
      planeMat.dispose();
      renderer.dispose();
      renderer.domElement?.remove();
    };
    return cleanup;
  },[paused]);

  useEffect(()=>{
    const id = setTimeout(()=> setShowHint(false), 4000);
    return ()=> clearTimeout(id);
  },[]);

  return (
    <div ref={containerRef} className="w-full relative group h-[52vh] xxs:h-[48vh] min-h-[360px] xxs:min-h-[320px] md:min-h-[420px] max-h-[560px]"
      onPointerDown={()=> setShowHint(false)}
    >
      {/* Decor capa */}
      <div className="pointer-events-none absolute inset-0 rounded-xl overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(120,170,255,0.28),transparent_70%)] dark:bg-[radial-gradient(circle_at_70%_60%,rgba(120,170,255,0.18),transparent_75%)]" />
        <div className="absolute inset-0 mix-blend-screen opacity-70 dark:opacity-50 animate-glow-grad bg-[conic-gradient(from_0deg,rgba(99,155,255,0.25),rgba(0,0,0,0)_120deg,rgba(99,155,255,0.25)_240deg)]" />
        <div className="absolute inset-0 rounded-xl ring-1 ring-white/20 dark:ring-white/10" />
      </div>

      <div className="absolute top-5 left-6 flex items-center gap-2 z-10">
        {showHint && (
          <div className="text-[11px] px-2 py-1 rounded-md bg-white/70 dark:bg-zinc-900/60 backdrop-blur border border-white/40 dark:border-white/10 text-gray-800 dark:text-zinc-200 shadow-sm transition-all duration-500 will-change-[opacity,transform] animate-[fadeOutHint_4s_forwards]">
            Arrastra para rotar
          </div>
        )}
        <button
          onClick={()=> setPaused(p=>!p)}
          className="h-7 w-7 flex items-center justify-center rounded-md bg-white/70 dark:bg-zinc-800/60 backdrop-blur border border-white/50 dark:border-white/10 text-gray-700 dark:text-zinc-200 text-xs font-medium hover:bg-blue-100 dark:hover:bg-zinc-700 transition-colors shadow-sm"
          aria-label={paused ? 'Reanudar rotación' : 'Pausar rotación'}
        >
          {paused ? '▶' : 'Ⅱ'}
        </button>
      </div>
    </div>
  );
}

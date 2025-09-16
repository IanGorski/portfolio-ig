"use client";
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function RotatingTorus(){
  const meshRef = useRef<THREE.Mesh>(null!);
  useFrame((_, delta)=>{
    meshRef.current.rotation.x += delta * 0.3;
    meshRef.current.rotation.y += delta * 0.45;
  });
  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      <torusKnotGeometry args={[1,0.35,220,32,2,5]} />
      <meshStandardMaterial color="#5fb3ff" metalness={0.4} roughness={0.25} envMapIntensity={0.9} />
    </mesh>
  );
}

export default function Scene3D(){
  return (
    <div className="w-full h-[480px] relative">
      <Canvas shadows camera={{ position:[4,3,5], fov:50 }}>
        <color attach="background" args={["#0f1115"]} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[5,8,4]} intensity={1.1} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
        <spotLight position={[-6,6,-4]} angle={0.4} intensity={0.6} penumbra={0.5} />
        <group position={[0,0,0]}>
          <RotatingTorus />
          <mesh rotation={[-Math.PI/2,0,0]} position={[0,-1.6,0]} receiveShadow>
            <circleGeometry args={[6,64]} />
            <shadowMaterial transparent opacity={0.25} />
          </mesh>
        </group>
        <Environment preset="city" />
        <OrbitControls enablePan={false} minDistance={3} maxDistance={10} />
      </Canvas>
      <div className="absolute top-3 left-3 text-xs px-2 py-1 rounded bg-[rgba(0,0,0,0.4)] backdrop-blur-sm border border-white/10">Interacción: arrastra para rotar</div>
    </div>
  );
}
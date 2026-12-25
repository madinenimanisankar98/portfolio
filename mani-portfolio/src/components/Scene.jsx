import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, Stars } from '@react-three/drei';
import { useRef } from 'react';

function Planet() {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.15;
  });
  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={1.2}>
      <Sphere ref={ref} args={[1.3, 64, 64]}>
        <MeshDistortMaterial color="#7c3aed" emissive="#4c1d95" roughness={0.3} metalness={0.6} distort={0.25} speed={1.5} />
      </Sphere>
      <mesh rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.1, 0.04, 16, 120]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.7} />
      </mesh>
    </Float>
  );
}

// Fixed background behind all sections (same universe everywhere).
export function BackgroundScene() {
  return (
    <div className="fixed-scene">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} color="#a855f7" intensity={2} />
        <pointLight position={[-5, -3, 2]} color="#22d3ee" intensity={1.5} />
        <Stars radius={80} depth={50} count={2500} factor={3} fade speed={0.6} />
      </Canvas>
    </div>
  );
}

// Interactive planet used in the hero.
export function HeroPlanet() {
  return (
    <div className="h-[360px] w-full md:h-[520px]">
      <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.5} />
        <pointLight position={[4, 4, 4]} color="#a855f7" intensity={3} />
        <pointLight position={[-4, -2, 3]} color="#22d3ee" intensity={2} />
        <Planet />
      </Canvas>
    </div>
  );
}

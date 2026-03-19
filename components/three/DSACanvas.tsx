"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles, Float } from "@react-three/drei";
import * as THREE from "three";

function DSABrain() {
  const torusKnotRef = useRef<THREE.Mesh>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (torusKnotRef.current) {
      torusKnotRef.current.rotation.x = t * 0.2;
      torusKnotRef.current.rotation.y = t * 0.3;
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.z = t * 0.1;
    }
  });

  return (
    <group>
      {/* Central torus knot — "data brain" */}
      <Float speed={1.2} floatIntensity={0.4}>
        <mesh ref={torusKnotRef}>
          <torusKnotGeometry args={[1.2, 0.35, 128, 20, 2, 3]} />
          <meshStandardMaterial
            color="#7000FF"
            emissive="#5500CC"
            emissiveIntensity={1.2}
            roughness={0}
            metalness={1}
            wireframe={false}
          />
        </mesh>
      </Float>

      {/* Wireframe overlay */}
      <Float speed={0.8} floatIntensity={0.2}>
        <mesh>
          <torusKnotGeometry args={[1.22, 0.37, 64, 12, 2, 3]} />
          <meshBasicMaterial color="#00F0FF" wireframe transparent opacity={0.2} />
        </mesh>
      </Float>

      {/* Glowing rings */}
      <group ref={ringsRef}>
        {[2.5, 3.0, 3.5].map((r, i) => (
          <mesh key={i} rotation={[Math.PI / 2 + (i * Math.PI) / 6, 0, 0]}>
            <torusGeometry args={[r, 0.02, 8, 80]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? "#7000FF" : "#00F0FF"}
              transparent
              opacity={0.4 - i * 0.1}
            />
          </mesh>
        ))}
      </group>

      <Sparkles count={120} scale={7} size={2} speed={0.4} color="#7000FF" opacity={0.7} />
      <Sparkles count={60} scale={5} size={1.5} speed={0.2} color="#00F0FF" opacity={0.5} />
    </group>
  );
}

export default function DSACanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} color="#7000FF" intensity={5} />
      <pointLight position={[-5, -5, 5]} color="#00F0FF" intensity={3} />
      <pointLight position={[0, 0, -5]} color="#7000FF" intensity={2} />
      <DSABrain />
    </Canvas>
  );
}

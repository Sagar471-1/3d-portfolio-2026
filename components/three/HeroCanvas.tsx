"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Sparkles, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function NeuralCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ringsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.3;
      meshRef.current.rotation.x = Math.sin(t * 0.2) * 0.2;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = -t * 0.2;
      wireRef.current.rotation.z = t * 0.1;
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.y = t * 0.15;
    }
  });

  return (
    <group>
      {/* Core icosahedron */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <mesh ref={meshRef} castShadow>
          <icosahedronGeometry args={[1.5, 3]} />
          <MeshDistortMaterial
            color="#00F0FF"
            emissive="#00B8C8"
            emissiveIntensity={0.8}
            distort={0.3}
            speed={2}
            roughness={0}
            metalness={0.9}
            transparent
            opacity={0.9}
          />
        </mesh>
      </Float>

      {/* Wireframe shell */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[2.2, 2]} />
        <meshBasicMaterial color="#7000FF" wireframe transparent opacity={0.3} />
      </mesh>

      {/* Orbital rings */}
      <group ref={ringsRef}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[Math.PI / 3 * i, Math.PI / 4 * i, 0]}>
            <torusGeometry args={[2.8 + i * 0.4, 0.015, 8, 80]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? "#00F0FF" : "#7000FF"}
              transparent
              opacity={0.5 - i * 0.1}
            />
          </mesh>
        ))}
      </group>

      {/* Sparkle particles */}
      <Sparkles
        count={100}
        scale={8}
        size={1.5}
        speed={0.3}
        color="#00F0FF"
        opacity={0.6}
      />
    </group>
  );
}

export default function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} color="#00F0FF" intensity={3} />
      <pointLight position={[-5, -5, -5]} color="#7000FF" intensity={2} />
      <spotLight position={[0, 10, 0]} intensity={1} angle={0.5} />
      <NeuralCore />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI * 0.75}
      />
    </Canvas>
  );
}

"use client";

import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function TerminalBox() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.2;
      groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.1;
    }
  });

  return (
    <Float speed={1} floatIntensity={0.3}>
      <group ref={groupRef}>
        {/* Screen frame */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[5.5, 3.5, 0.1]} />
          <meshStandardMaterial color="#0F0F18" roughness={0.2} metalness={0.8} />
        </mesh>

        {/* Screen glow border */}
        <mesh position={[0, 0, 0.01]}>
          <boxGeometry args={[5.4, 3.4, 0.02]} />
          <meshStandardMaterial
            color="#00F0FF"
            emissive="#00F0FF"
            emissiveIntensity={0.5}
            wireframe
          />
        </mesh>

        {/* Screen inner (teal inner panel) */}
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[5.0, 3.0]} />
          <meshStandardMaterial color="#030810" roughness={1} />
        </mesh>

        {/* Top bar */}
        <mesh position={[0, 1.55, 0.06]}>
          <planeGeometry args={[5.0, 0.3]} />
          <meshStandardMaterial color="#0D1B2A" roughness={1} />
        </mesh>

        {/* Bullet dots on top bar */}
        {[-2.2, -1.95, -1.7].map((x, i) => (
          <mesh key={i} position={[x, 1.55, 0.07]}>
            <circleGeometry args={[0.08, 16]} />
            <meshStandardMaterial
              color={i === 0 ? "#FF5F57" : i === 1 ? "#FEBC2E" : "#28C840"}
              emissive={i === 0 ? "#FF5F57" : i === 1 ? "#FEBC2E" : "#28C840"}
              emissiveIntensity={0.8}
            />
          </mesh>
        ))}

        {/* Line glow effects */}
        {[0.9, 0.5, 0.1, -0.3, -0.7].map((y, i) => (
          <mesh key={i} position={[-0.5 + (i % 2) * 0.3, y, 0.07]}>
            <planeGeometry args={[3.5 - i * 0.3, 0.06]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#00F0FF" : "#7000FF"}
              emissive={i % 2 === 0 ? "#00F0FF" : "#7000FF"}
              emissiveIntensity={1}
              transparent
              opacity={0.7}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export default function ContactCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[3, 3, 3]} color="#00F0FF" intensity={3} />
      <pointLight position={[-3, -3, -3]} color="#7000FF" intensity={2} />
      <TerminalBox />
    </Canvas>
  );
}

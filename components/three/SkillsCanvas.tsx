"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";

const SKILLS = [
  { label: "C++", color: "#00F0FF", pos: [-2.5, 1.5, 0] },
  { label: "Python", color: "#7000FF", pos: [0, 2.2, 0.5] },
  { label: "DSA", color: "#00F0FF", pos: [2.5, 1.2, -0.5] },
  { label: "SQL", color: "#7000FF", pos: [-2.2, -1, 0.8] },
  { label: "Pandas", color: "#00F0FF", pos: [2.2, -1.2, 0] },
  { label: "NumPy", color: "#7000FF", pos: [-0.5, -2, -0.5] },
  { label: "ML", color: "#00F0FF", pos: [1.0, 0.5, 1.5] },
  { label: "OOP", color: "#7000FF", pos: [-1.5, 0.2, -1.5] },
  { label: "Java", color: "#00F0FF", pos: [0.5, -0.8, 2] },
  { label: "Git", color: "#7000FF", pos: [-0.8, 1.8, -1.2] },
];

function SkillVoxel({
  label,
  color,
  pos,
  index,
}: {
  label: string;
  color: string;
  pos: number[];
  index: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.position.y =
        pos[1] + Math.sin(t * 0.8 + index * 0.7) * 0.3;
      meshRef.current.rotation.y = t * 0.3 + index;
    }
  });

  return (
    <Float speed={1 + index * 0.1} rotationIntensity={0.2} floatIntensity={0.3}>
      <group position={pos as [number, number, number]}>
        <mesh ref={meshRef} castShadow>
          <boxGeometry args={[0.7, 0.7, 0.7]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.4}
            roughness={0.1}
            metalness={0.9}
            transparent
            opacity={0.85}
          />
        </mesh>
        <Text
          position={[0, 0.65, 0]}
          fontSize={0.22}
          color={color}
          anchorX="center"
          anchorY="middle"
          font={undefined}
        >
          {label}
        </Text>
      </group>
    </Float>
  );
}

export default function SkillsCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} color="#00F0FF" intensity={3} />
      <pointLight position={[-5, -5, -5]} color="#7000FF" intensity={2} />
      {SKILLS.map((skill, i) => (
        <SkillVoxel key={skill.label} {...skill} index={i} />
      ))}
    </Canvas>
  );
}

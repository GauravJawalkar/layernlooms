"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "@/app/context/ThemeContext";

const PARTICLE_COUNT = 600;

function createDeterministicPositions(count: number) {
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const s1 = Math.sin(i * 12.9898 + 1) * 43758.5453;
    const s2 = Math.sin(i * 78.233 + 2) * 43758.5453;
    const s3 = Math.sin(i * 45.164 + 3) * 43758.5453;
    pos[i * 3] = (s1 - Math.floor(s1) - 0.5) * 20;
    pos[i * 3 + 1] = (s2 - Math.floor(s2) - 0.5) * 20;
    pos[i * 3 + 2] = (s3 - Math.floor(s3) - 0.5) * 10 - 3;
  }
  return pos;
}

const STATIC_POSITIONS = createDeterministicPositions(PARTICLE_COUNT);

export default function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  const positions = STATIC_POSITIONS;
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.0005;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={positions.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color={isDark ? "#ffffff" : "#171717"}
        size={0.04}
        transparent
        opacity={isDark ? 0.35 : 0.22}
        sizeAttenuation
        blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
        depthWrite={false}
      />
    </points>
  );
}


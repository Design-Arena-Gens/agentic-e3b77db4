"use client";
import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";

export default function ThreeBackground() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 1.2], fov: 60 }}>
        <Stars
          radius={80}
          depth={50}
          count={2000}
          factor={4}
          saturation={0}
          fade
          speed={0.6}
        />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.04] via-transparent to-black" />
    </div>
  );
}

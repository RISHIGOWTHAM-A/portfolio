"use client";

import { Canvas } from "@react-three/fiber";
import Dot from "./Dot";
import ImpactRing from "./ImpactRing";
import ParticleField from "./ParticleField";

type Props = {
  onNameSettled: () => void;
  onFinished: () => void;
};

export default function RockScene({ onNameSettled, onFinished }: Props) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 40, near: 0.1, far: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 7, 9]} intensity={1.1} />
        <Dot />
        <ImpactRing />
        <ParticleField onNameSettled={onNameSettled} onFinished={onFinished} />
      </Canvas>
    </div>
  );
}

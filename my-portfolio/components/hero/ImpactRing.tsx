"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { T, BREAK_POINT } from "./timeline";

export default function ImpactRing() {
  const ring = useRef<THREE.Mesh>(null);
  const ringMat = useRef<THREE.MeshBasicMaterial>(null);
  const hidden = useRef(false);

  useFrame((state) => {
    if (hidden.current) return;
    const r = ring.current;
    const m = ringMat.current;
    if (!r || !m) return;

    const t = state.clock.elapsedTime;
    const p = (t - T.impact) / 0.7;

    if (p < 0 || p >= 1) {
      r.visible = false;
      if (p >= 1) hidden.current = true;
      return;
    }

    r.visible = true;
    r.position.set(BREAK_POINT[0], BREAK_POINT[1], -0.01);
    r.scale.setScalar(0.2 + p * 1.4);
    m.opacity = 0.16 * (1 - p);
  });

  return (
    <mesh ref={ring} visible={false}>
      <ringGeometry args={[0.3, 0.312, 64]} />
      <meshBasicMaterial ref={ringMat} color="#1a1a1a" transparent opacity={0} />
    </mesh>
  );
}

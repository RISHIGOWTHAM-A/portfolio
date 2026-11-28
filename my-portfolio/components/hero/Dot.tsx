"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { T, BREAK_POINT } from "./timeline";

const N = 36; // trail samples
const TRAIL_LEN = 0.85; // world units
const TRAIL_W = 0.11; // max width near the dot
const INK = new THREE.Color("#232323");
const PAPER = new THREE.Color("#f7f6f4");

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export default function Dot() {
  const mesh = useRef<THREE.Mesh>(null);
  const geom = useRef<THREE.BufferGeometry>(null);
  const done = useRef(false);
  const hist = useRef<number[]>([]); // flat [x0,y0, x1,y1, ...] newest first

  const { positions, colors, index } = useMemo(() => {
    const positions = new Float32Array(N * 2 * 3);
    const colors = new Float32Array(N * 2 * 3);
    const idx = new Uint16Array((N - 1) * 6);
    for (let i = 0; i < N - 1; i++) {
      const a = i * 2;
      idx.set([a, a + 1, a + 2, a + 1, a + 3, a + 2], i * 6);
    }
    return { positions, colors, index: idx };
  }, []);

  const col = useMemo(() => new THREE.Color(), []);

  useFrame((state) => {
    const m = mesh.current;
    if (!m || done.current) return;

    const t = state.clock.elapsedTime;
    const vp = state.viewport; // world units at z = 0

    if (t < T.enter) {
      m.visible = false;
      return;
    }

    const flight = (t - T.enter) / (T.impact - T.enter);

    if (flight <= 1) {
      // Bezier: top-right -> bow through center -> break point (left)
      const sx = vp.width / 2 + 1.8;
      const sy = vp.height / 2 + 1.2;
      const cx = 0.45;
      const cy = 0.6;
      const [ex, ey] = BREAK_POINT;
      const e = easeOutCubic(Math.max(0, flight));
      const u = 1 - e;
      m.position.set(
        u * u * sx + 2 * u * e * cx + e * e * ex,
        u * u * sy + 2 * u * e * cy + e * e * ey,
        0
      );
      m.visible = true;
      m.scale.setScalar(1);
      // record position for the trail
      hist.current.unshift(m.position.x, m.position.y);
      if (hist.current.length > N * 2) hist.current.length = N * 2;
    } else {
      // Break apart: shrink to nothing just past the break point
      const k = Math.max(0, 1 - (t - T.impact) / 0.22);
      m.scale.setScalar(k);
      // trail shrinks away from the tail end
      hist.current.splice(Math.max(0, hist.current.length - 6));
      if (k === 0) {
        m.visible = false;
        done.current = true;
      }
    }

    // Rebuild the tapered trail ribbon
    const g = geom.current;
    if (!g) return;
    const h = hist.current;
    const n = h.length / 2;
    if (n < 2) {
      g.setDrawRange(0, 0);
      return;
    }

    let dacc = 0;
    for (let i = 0; i < n; i++) {
      const x = h[i * 2];
      const y = h[i * 2 + 1];
      if (i > 0) {
        dacc += Math.hypot(x - h[(i - 1) * 2], y - h[(i - 1) * 2 + 1]);
      }
      const f = Math.max(0, 1 - dacc / TRAIL_LEN); // 1 at the dot -> 0 at tail
      const w = (TRAIL_W / 2) * Math.pow(f, 1.5);

      const pi = Math.max(0, i - 1);
      const ni = Math.min(n - 1, i + 1);
      let dx = h[ni * 2] - h[pi * 2];
      let dy = h[ni * 2 + 1] - h[pi * 2 + 1];
      const len = Math.hypot(dx, dy) || 1;
      dx /= len;
      dy /= len;

      positions[2 * i * 3] = x - dy * w;
      positions[2 * i * 3 + 1] = y + dx * w;
      positions[(2 * i + 1) * 3] = x + dy * w;
      positions[(2 * i + 1) * 3 + 1] = y - dx * w;

      col.copy(INK).lerp(PAPER, 1 - f);
      colors[2 * i * 3] = col.r;
      colors[2 * i * 3 + 1] = col.g;
      colors[2 * i * 3 + 2] = col.b;
      colors[(2 * i + 1) * 3] = col.r;
      colors[(2 * i + 1) * 3 + 1] = col.g;
      colors[(2 * i + 1) * 3 + 2] = col.b;
    }

    const posAttr = g.attributes.position as THREE.BufferAttribute;
    const colAttr = g.attributes.color as THREE.BufferAttribute;
    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
    g.setDrawRange(0, (n - 1) * 6);
  });

  return (
    <>
      <mesh frustumCulled={false}>
        <bufferGeometry ref={geom}>
          <bufferAttribute attach="index" args={[index, 1]} />
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <meshBasicMaterial vertexColors side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={mesh} visible={false}>
        <sphereGeometry args={[0.1, 32, 32]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.8} metalness={0} />
      </mesh>
    </>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { T, NAME, BREAK_POINT } from "./timeline";

type ParticleData = {
  count: number;
  initial: Float32Array;
  targets: Float32Array;
  velocities: Float32Array;
  delays: Float32Array;
};

type Props = {
  onNameSettled: () => void;
  onFinished: () => void;
};

// Read the hashed font-family that next/font exposed via --font-hurricane
function scriptFontFamily(): string {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--font-hurricane")
    .trim();
  if (!raw) return '"Hurricane", cursive';
  const fams = raw
    .split(",")
    .map((f) => f.trim().replace(/^['"]|['"]$/g, ""))
    .filter(Boolean);
  return fams.length ? fams.map((f) => `"${f}"`).join(", ") : '"Hurricane", cursive';
}

// Rasterize the name and convert dark pixels into world-space target points
function sampleTargets(
  family: string,
  count: number,
  cssW: number,
  cssH: number,
  vpW: number,
  vpH: number
): Float32Array {
  // Match the CSS clamp used for the DOM name
  const fsPx = Math.min(192, Math.max(56, cssW * 0.125));
  const canvas = document.createElement("canvas");
  canvas.width = cssW;
  canvas.height = cssH;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.fillStyle = "#000";
  ctx.font = `${fsPx}px ${family}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const nameCY = cssH * 0.48;
  ctx.fillText(NAME, cssW / 2, nameCY);
  ctx.lineWidth = fsPx * 0.014;
  ctx.strokeStyle = "#000";
  ctx.lineJoin = "round";
  ctx.strokeText(NAME, cssW / 2, nameCY);

  const img = ctx.getImageData(0, 0, cssW, cssH).data;
  const stride = Math.max(2, Math.round(Math.sqrt((cssW * cssH) / (count * 6))));
  const cand: number[] = [];
  for (let y = 0; y < cssH; y += stride) {
    for (let x = 0; x < cssW; x += stride) {
      if (img[(y * cssW + x) * 4 + 3] > 120) cand.push(x, y);
    }
  }
  // Shuffle so the formed letters look organic, not scan-lined
  for (let i = cand.length - 2; i > 0; i -= 2) {
    const j = Math.floor(Math.random() * (i / 2 + 1)) * 2;
    const tx = cand[i];
    const ty = cand[i + 1];
    cand[i] = cand[j];
    cand[i + 1] = cand[j + 1];
    cand[j] = tx;
    cand[j + 1] = ty;
  }

  const n = Math.min(count, cand.length / 2);
  const targets = new Float32Array(n * 3);
  const sx = vpW / cssW;
  const sy = vpH / cssH;
  for (let i = 0; i < n; i++) {
    targets[i * 3] = (cand[i * 2] - cssW / 2) * sx;
    targets[i * 3 + 1] = (cssH / 2 - cand[i * 2 + 1]) * sy;
    targets[i * 3 + 2] = (Math.random() - 0.5) * 0.08;
  }
  return targets;
}

async function buildParticleData(cssW: number, cssH: number, vpW: number, vpH: number): Promise<ParticleData | null> {
  const family = scriptFontFamily();
  try {
    await Promise.race([
      document.fonts.load(`160px ${family}`),
      new Promise((r) => setTimeout(r, 2500)),
    ]);
  } catch {
    // fall back to whatever is available
  }
  if (typeof document === "undefined") return null;

  const count = cssW < 768 ? 1400 : 2700;
  const targets = sampleTargets(family, count, cssW, cssH, vpW, vpH);
  const n = targets.length / 3;

  const initial = new Float32Array(n * 3);
  const velocities = new Float32Array(n * 3);
  const delays = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    initial[i * 3] = BREAK_POINT[0] + (Math.random() - 0.5) * 0.1;
    initial[i * 3 + 1] = BREAK_POINT[1] + (Math.random() - 0.5) * 0.1;
    initial[i * 3 + 2] = (Math.random() - 0.5) * 0.1;
    const a = Math.random() * Math.PI * 2;
    const sp = 1.4 + Math.random() * 2.4;
    velocities[i * 3] = Math.cos(a) * sp;
    velocities[i * 3 + 1] = Math.sin(a) * sp;
    velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.8;
    delays[i] = Math.random() * 0.55; // staggered homing start
  }
  return { count: n, initial, targets, velocities, delays };
}

// Soft round dot texture so points are circles, not squares
function makeDotTexture(): THREE.Texture {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(0,0,0,1)");
  g.addColorStop(0.55, "rgba(0,0,0,0.9)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function Particles({ data, onNameSettled, onFinished }: { data: ParticleData } & Props) {
  const points = useRef<THREE.Points>(null);
  const material = useRef<THREE.PointsMaterial>(null);
  const flags = useRef({ settled: false, finished: false });
  const positions = useRef<Float32Array | null>(null);
  const vels = useRef<Float32Array>(data.velocities.slice());
  const texture = useMemo(makeDotTexture, []);

  useEffect(() => () => texture.dispose(), [texture]);

  useFrame((state, delta) => {
    const pts = points.current;
    const mat = material.current;
    if (!pts || !mat) return;
    if (!positions.current) positions.current = data.initial.slice();

    const t = state.clock.elapsedTime;
    const age = t - T.impact;
    const attr = pts.geometry.attributes.position as THREE.BufferAttribute;
    const pos = positions.current;
    const vel = vels.current;
    const tgt = data.targets;
    const dly = data.delays;
    const dt = Math.min(delta, 0.05);

    // Opacity timeline: hidden until impact, fade out as the DOM name takes over
    if (t < T.impact) {
      mat.opacity = 0;
      return;
    }
    mat.opacity = t < T.settle ? 1 : Math.max(0, 1 - (t - T.settle) / (T.gone - T.settle));

    if (!flags.current.settled && t >= T.settle) {
      flags.current.settled = true;
      onNameSettled();
    }
    if (!flags.current.finished && t >= T.end) {
      flags.current.finished = true;
      onFinished();
      return;
    }
    if (flags.current.finished) return;

    const burstDamp = Math.exp(-2.4 * dt);
    const springK = 92;
    const springDamp = Math.exp(-9 * dt);

    for (let i = 0; i < data.count; i++) {
      const i3 = i * 3;
      if (age < dly[i]) {
        // Burst phase: fly outward from the break point, decelerating
        pos[i3] += vel[i3] * dt;
        pos[i3 + 1] += vel[i3 + 1] * dt;
        pos[i3 + 2] += vel[i3 + 2] * dt;
        vel[i3] *= burstDamp;
        vel[i3 + 1] *= burstDamp;
        vel[i3 + 2] *= burstDamp;
      } else {
        // Homing phase: damped spring toward the letter target
        vel[i3] = (vel[i3] + (tgt[i3] - pos[i3]) * springK * dt) * springDamp;
        vel[i3 + 1] = (vel[i3 + 1] + (tgt[i3 + 1] - pos[i3 + 1]) * springK * dt) * springDamp;
        vel[i3 + 2] = (vel[i3 + 2] + (tgt[i3 + 2] - pos[i3 + 2]) * springK * dt) * springDamp;
        pos[i3] += vel[i3] * dt;
        pos[i3 + 1] += vel[i3 + 1] * dt;
        pos[i3 + 2] += vel[i3 + 2] * dt;
      }
    }
    attr.array.set(pos);
    attr.needsUpdate = true;
  });

  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.initial, 3]} />
      </bufferGeometry>
      <pointsMaterial
        ref={material}
        size={0.052}
        sizeAttenuation
        map={texture}
        color="#0f0f0f"
        transparent
        opacity={0}
        depthWrite={false}
      />
    </points>
  );
}

export default function ParticleField(props: Props) {
  const [data, setData] = useState<ParticleData | null>(null);

  useEffect(() => {
    let cancelled = false;
    // Defer one frame so the first viewport measurement is stable
    const id = requestAnimationFrame(() => {
      const cssW = window.innerWidth;
      const cssH = window.innerHeight;
      // World units at z=0 for camera fov=40, z=10
      const vpH = 2 * Math.tan(THREE.MathUtils.degToRad(20)) * 10;
      const vpW = (vpH * cssW) / cssH;
      buildParticleData(cssW, cssH, vpW, vpH).then((d) => {
        if (!cancelled && d) setData(d);
      });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(id);
    };
  }, []);

  if (!data) return null;
  return <Particles data={data} {...props} />;
}

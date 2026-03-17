"use client";

import { useMemo } from "react";

interface ParticleFieldProps {
  count?: number;
}

const COLORS = ["#22D3EE", "#60A5FA", "#A78BFA"];
const COLOR_WEIGHTS = [0.4, 0.35, 0.25]; // cyan 40%, blue 35%, violet 25%
const DRIFT_ANIMATIONS = [
  "particle-drift-1",
  "particle-drift-2",
  "particle-drift-3",
  "particle-drift-4",
  "particle-drift-5",
];

function weightedRandomColor(): string {
  const r = Math.random();
  if (r < COLOR_WEIGHTS[0]) return COLORS[0];
  if (r < COLOR_WEIGHTS[0] + COLOR_WEIGHTS[1]) return COLORS[1];
  return COLORS[2];
}

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

export function ParticleField({ count = 50 }: ParticleFieldProps) {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: randomBetween(2, 98),
      y: randomBetween(2, 98),
      size: randomBetween(1.5, 4),
      opacity: randomBetween(0.12, 0.45),
      color: weightedRandomColor(),
      animation: DRIFT_ANIMATIONS[i % DRIFT_ANIMATIONS.length],
      duration: randomBetween(28, 45),
      delay: randomBetween(0, 12),
      // Mark even-indexed as mobile-hidden
      mobileHidden: i % 2 === 0,
    }));
  }, [count]);

  const lines = useMemo(() => {
    return Array.from({ length: 10 }, (_, i) => ({
      id: i,
      x: randomBetween(8, 92),
      y: randomBetween(8, 92),
      width: randomBetween(80, 180),
      rotation: randomBetween(0, 360),
      opacity: randomBetween(0.03, 0.08),
      animation: DRIFT_ANIMATIONS[i % DRIFT_ANIMATIONS.length],
      duration: randomBetween(35, 55),
      delay: randomBetween(0, 15),
    }));
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Particles */}
      {particles.map((p) => (
        <div
          key={`p-${p.id}`}
          className={p.mobileHidden ? "absolute rounded-full hidden md:block" : "absolute rounded-full"}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            opacity: p.opacity,
            animation: `${p.animation} ${p.duration}s ease-in-out ${p.delay}s infinite alternate`,
            willChange: "transform",
          }}
        />
      ))}

      {/* Connecting lines */}
      {lines.map((l) => (
        <div
          key={`l-${l.id}`}
          className="absolute hidden md:block"
          style={{
            left: `${l.x}%`,
            top: `${l.y}%`,
            width: l.width,
            height: 1,
            background: "linear-gradient(90deg, #22D3EE, transparent)",
            opacity: l.opacity,
            transform: `rotate(${l.rotation}deg)`,
            animation: `${l.animation} ${l.duration}s ease-in-out ${l.delay}s infinite alternate`,
            willChange: "transform",
          }}
        />
      ))}
    </div>
  );
}

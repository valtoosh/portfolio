"use client";

import { useEffect, useState } from "react";

interface ParticleData {
  id: number;
  left: string;
  size: string;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
}

interface ParticlesProps {
  count?: number;
  color?: string;
}

export default function Particles({
  count = 25,
  color = "#c9a84c",
}: ParticlesProps) {
  const [particles, setParticles] = useState<ParticleData[]>([]);

  useEffect(() => {
    // Generate on client only to avoid hydration mismatch
    setParticles(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        size: `${1 + Math.random() * 3}px`,
        duration: `${8 + Math.random() * 12}s`,
        delay: `${Math.random() * 15}s`,
        drift: `${-30 + Math.random() * 60}px`,
        opacity: 0.3 + Math.random() * 0.5,
      }))
    );
  }, [count]);

  if (particles.length === 0) return null;

  return (
    <div className="particle-container absolute inset-0 overflow-hidden pointer-events-none z-[2]">
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            ["--size" as string]: p.size,
            ["--duration" as string]: p.duration,
            ["--delay" as string]: p.delay,
            ["--drift" as string]: p.drift,
            ["--peak-opacity" as string]: p.opacity,
            background: color,
          }}
        />
      ))}
    </div>
  );
}

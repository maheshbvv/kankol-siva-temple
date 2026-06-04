"use client";

import { useMemo } from "react";
import { useReducedMotion } from "framer-motion";

type Particle = {
  left: string;
  size: string;
  duration: string;
  delay: string;
  opacity: number;
};

export function ParticleField() {
  const reduceMotion = useReducedMotion();
  const particles = useMemo<Particle[]>(
    () =>
      Array.from({ length: 54 }, (_, index) => {
        const seed = index + 1;
        const wave = (value: number, min: number, max: number) =>
          min + ((Math.sin(value) + 1) / 2) * (max - min);

        return {
          left: `${wave(seed * 1.37, 0, 100).toFixed(2)}%`,
          size: `${wave(seed * 2.11, 1, 3.2).toFixed(2)}px`,
          duration: `${wave(seed * 1.73, 10, 28).toFixed(2)}s`,
          delay: `${wave(seed * 0.91, 0, 8).toFixed(2)}s`,
          opacity: Number(wave(seed * 1.29, 0.08, 0.43).toFixed(2)),
        };
      }),
    [],
  );

  if (reduceMotion) return null;

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      {particles.map((particle, index) => (
        <span
          key={index}
          className="absolute bottom-[-10vh] rounded-full bg-[var(--color-gold-light)] animate-particle-drift"
          style={{
            left: particle.left,
            width: particle.size,
            height: particle.size,
            opacity: particle.opacity,
            animationDuration: particle.duration,
            animationDelay: particle.delay,
          }}
        />
      ))}
    </div>
  );
}

"use client";

import { useMemo } from "react";

type Star = {
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  opacity: number;
};

function rng(seed: number) {
  // Deterministic LCG so server/client markup matches and we don't get hydration drift.
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

export default function Starfield() {
  const stars = useMemo<Star[]>(() => {
    const random = rng(42);
    return Array.from({ length: 150 }, () => {
      const size = random() < 0.85 ? 1 : random() < 0.97 ? 2 : 3;
      return {
        left: `${(random() * 100).toFixed(2)}%`,
        top: `${(random() * 100).toFixed(2)}%`,
        size,
        delay: `${(random() * 4).toFixed(2)}s`,
        duration: `${(2 + random() * 4).toFixed(2)}s`,
        opacity: 0.4 + random() * 0.6,
      };
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 animate-drift">
        {stars.map((star, i) => (
          <span
            key={i}
            className="absolute block rounded-full bg-white animate-twinkle"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
              animationDuration: star.duration,
              opacity: star.opacity,
              boxShadow:
                star.size > 1 ? "0 0 4px rgba(255,255,255,0.8)" : undefined,
            }}
          />
        ))}
      </div>
      {/* Subtle nebula wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-space-black/60" />
    </div>
  );
}

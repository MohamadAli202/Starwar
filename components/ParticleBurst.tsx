"use client";

import { useMemo } from "react";

type Props = {
  /** Toggle: bumping this key replays the burst. */
  trigger: number;
  count?: number;
};

/**
 * Sparks that fly outward from the origin and fade. Pure CSS, GPU-accelerated.
 * Render absolutely positioned over the element you want to burst from.
 */
export default function ParticleBurst({ trigger, count = 14 }: Props) {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const distance = 60 + Math.random() * 50;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance;
      const size = 3 + Math.random() * 3;
      const duration = 0.55 + Math.random() * 0.35;
      const hue = Math.random() < 0.5 ? "#4ade80" : "#7dd3fc";
      return { dx, dy, size, duration, hue, delay: Math.random() * 0.05 };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger, count]);

  if (trigger === 0) return null;

  return (
    <span
      key={trigger}
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 z-10 motion-reduce:hidden"
    >
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute block rounded-full"
          style={
            {
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.hue,
              boxShadow: `0 0 8px ${p.hue}`,
              animation: `particle-fly ${p.duration}s ease-out ${p.delay}s forwards`,
              ["--dx" as string]: `${p.dx}px`,
              ["--dy" as string]: `${p.dy}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </span>
  );
}

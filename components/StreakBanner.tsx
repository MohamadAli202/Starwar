"use client";

type Props = {
  /** The text to show. When null, nothing renders. Bumping `trigger` replays animation. */
  text: string | null;
  trigger: number;
};

/**
 * Centered ephemeral banner used for streak milestones. Animates in, holds,
 * fades out — the parent is responsible for unmounting it via `text=null`
 * after the animation duration (~2.4s) elapses.
 */
export default function StreakBanner({ text, trigger }: Props) {
  if (!text) return null;

  return (
    <div
      key={trigger}
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed left-1/2 top-24 z-30 w-[min(92vw,38rem)] -translate-x-1/2 motion-safe:animate-banner-in"
    >
      <div className="rounded-xl border border-gold-crawl/70 bg-imperial-gray/85 px-6 py-4 text-center shadow-[0_0_28px_rgba(255,232,31,0.35)] backdrop-blur-sm">
        <p className="font-display text-[10px] uppercase tracking-[0.4em] text-gold-crawl">
          Force Surge
        </p>
        <p className="mt-1 font-display text-base font-bold text-white sm:text-lg">
          “{text}”
        </p>
      </div>
    </div>
  );
}

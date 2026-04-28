"use client";

type Props = {
  streak: number;
};

export default function StreakBadge({ streak }: Props) {
  const active = streak >= 2;
  const onFire = streak >= 3;

  return (
    <span
      aria-label={`Current streak: ${streak}`}
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-xs transition-colors ${
        onFire
          ? "border-gold-crawl/70 bg-gold-crawl/10 text-gold-crawl shadow-[0_0_12px_rgba(255,232,31,0.35)]"
          : active
            ? "border-jedi-green/70 bg-jedi-green/10 text-jedi-green"
            : "border-slate-700/50 bg-space-black/40 text-slate-500"
      }`}
    >
      <span aria-hidden="true" className={onFire ? "animate-pulse" : ""}>
        {onFire ? "🔥" : "✦"}
      </span>
      <span className="uppercase tracking-widest">Streak</span>
      <span className={onFire ? "font-bold text-gold-crawl" : ""}>
        {streak}
      </span>
    </span>
  );
}

"use client";

import { useEffect, useState } from "react";
import { recordRun, type BestRecord } from "@/lib/storage";
import { tierVoices, type TierKey } from "@/lib/quotes";

type Props = {
  score: number;
  total: number;
  maxStreak: number;
  onPlayAgain: () => void;
};

function getTier(score: number): {
  title: string;
  blurb: string;
  key: TierKey;
} {
  if (score >= 9)
    return {
      title: "Jedi Master 🌟",
      blurb: "The Force is strong with you. The Council would be impressed.",
      key: "master",
    };
  if (score >= 6)
    return {
      title: "Rebel Hero",
      blurb: "A worthy ally to the Rebellion. Hold the line, hero.",
      key: "hero",
    };
  if (score >= 3)
    return {
      title: "Padawan in Training",
      blurb: "Promising, but much to learn you still have.",
      key: "padawan",
    };
  return {
    title: "These aren't the answers you're looking for…",
    blurb: "Perhaps a refresher on the Skywalker saga is in order.",
    key: "novice",
  };
}

export default function ResultsScreen({
  score,
  total,
  maxStreak,
  onPlayAgain,
}: Props) {
  const tier = getTier(score);
  const [best, setBest] = useState<BestRecord>({ score: 0, streak: 0 });
  const [isNewBestScore, setIsNewBestScore] = useState(false);
  const [isNewBestStreak, setIsNewBestStreak] = useState(false);
  const [shared, setShared] = useState<"idle" | "copied" | "shared">("idle");

  // Persist + read previous bests once on mount.
  useEffect(() => {
    const result = recordRun(score, maxStreak);
    setBest({
      score: Math.max(result.prev.score, score),
      streak: Math.max(result.prev.streak, maxStreak),
    });
    setIsNewBestScore(result.isNewBestScore && score > 0);
    setIsNewBestStreak(result.isNewBestStreak && maxStreak > 0);
  }, [score, maxStreak]);

  async function handleShare() {
    const shareText = `I scored ${score}/${total} on the Galactic Trivia Challenge — ${tier.title} (best streak: ${maxStreak})`;
    const url =
      typeof window !== "undefined" ? window.location.origin : undefined;

    type Navigator2 = Navigator & {
      share?: (data: { title: string; text: string; url?: string }) => Promise<void>;
    };
    const nav = navigator as Navigator2;

    if (typeof nav.share === "function") {
      try {
        await nav.share({
          title: "Galactic Trivia Challenge",
          text: shareText,
          url,
        });
        setShared("shared");
        return;
      } catch {
        // user cancelled — fall through to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(
        url ? `${shareText}\n${url}` : shareText,
      );
      setShared("copied");
      window.setTimeout(() => setShared("idle"), 2200);
    } catch {
      setShared("idle");
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 py-16 text-center">
      <div className="w-full rounded-2xl border border-lightsaber-blue/60 bg-imperial-gray/70 p-10 shadow-saber backdrop-blur-sm motion-safe:animate-fade-in">
        <p className="font-display text-sm uppercase tracking-[0.4em] text-hologram-cyan">
          Final Transmission
        </p>
        <p
          className="mt-6 font-display text-7xl font-black tracking-widest text-gold-crawl"
          style={{ textShadow: "0 0 24px rgba(255, 232, 31, 0.35)" }}
        >
          {score}
          <span className="text-slate-500"> / {total}</span>
        </p>
        <h2 className="mt-6 font-display text-3xl font-bold uppercase tracking-wider text-white">
          {tier.title}
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-slate-300">
          {tier.blurb}
        </p>

        <p
          className="mx-auto mt-4 max-w-lg font-display text-sm italic text-hologram-cyan sm:text-base"
          style={{ textShadow: "0 0 12px rgba(125, 211, 252, 0.35)" }}
        >
          {tierVoices[tier.key]}
        </p>

        {/* Stats grid */}
        <div className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-3 text-left font-mono text-sm">
          <Stat
            label="Best streak this run"
            value={String(maxStreak)}
            highlight={isNewBestStreak}
          />
          <Stat
            label="All-time best score"
            value={`${best.score} / ${total}`}
            highlight={isNewBestScore}
          />
        </div>

        {(isNewBestScore || isNewBestStreak) && (
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold-crawl/60 bg-gold-crawl/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.3em] text-gold-crawl">
            ✦ New personal best
          </p>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onPlayAgain}
            className="inline-flex items-center rounded-lg border border-lightsaber-blue bg-space-black/60 px-8 py-3 font-display text-base font-bold uppercase tracking-[0.3em] text-hologram-cyan shadow-saber transition hover:bg-lightsaber-blue/10 hover:text-white hover:shadow-saber-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lightsaber-blue"
          >
            Play Again
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 rounded-lg border border-hologram-cyan/60 bg-space-black/60 px-6 py-3 font-display text-sm font-bold uppercase tracking-[0.3em] text-hologram-cyan transition hover:border-lightsaber-blue hover:text-white hover:shadow-saber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lightsaber-blue"
          >
            {shared === "copied"
              ? "✓ Copied"
              : shared === "shared"
                ? "✓ Shared"
                : "Share"}
          </button>
        </div>
      </div>
    </main>
  );
}

function Stat({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-lg border px-3 py-2 ${
        highlight
          ? "border-gold-crawl/70 bg-gold-crawl/5"
          : "border-hologram-cyan/30 bg-space-black/40"
      }`}
    >
      <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">
        {label}
      </p>
      <p
        className={`mt-1 text-lg font-bold ${
          highlight ? "text-gold-crawl" : "text-white"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

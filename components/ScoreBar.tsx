"use client";

import MuteToggle from "./MuteToggle";
import StreakBadge from "./StreakBadge";

type Props = {
  score: number;
  total: number;
  current: number;
  streak: number;
};

export default function ScoreBar({ score, total, current, streak }: Props) {
  const progress = ((current + 1) / total) * 100;

  return (
    <header className="sticky top-0 z-20 border-b border-lightsaber-blue/40 bg-space-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3 font-mono text-sm sm:px-6">
        <div className="flex items-center gap-2 text-hologram-cyan">
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-jedi-green" />
          <span className="hidden text-xs uppercase tracking-[0.25em] sm:inline">
            Holonet
          </span>
        </div>

        <div className="flex flex-1 items-center justify-end gap-3 sm:gap-5">
          <StreakBadge streak={streak} />
          <span className="text-slate-400">
            <span className="text-hologram-cyan">Q</span>{" "}
            <span className="text-white">
              {String(current + 1).padStart(2, "0")}
            </span>
            <span className="text-slate-500">
              {" "}
              / {String(total).padStart(2, "0")}
            </span>
          </span>
          <span className="text-slate-400">
            <span className="text-hologram-cyan">SCORE</span>{" "}
            <span className="text-gold-crawl">
              {String(score).padStart(2, "0")}
            </span>
            <span className="text-slate-500">
              {" "}
              / {String(total).padStart(2, "0")}
            </span>
          </span>
          <MuteToggle />
        </div>
      </div>
      <div className="h-0.5 w-full bg-lightsaber-blue/10">
        <div
          className="h-full bg-lightsaber-blue shadow-saber transition-[width] duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}

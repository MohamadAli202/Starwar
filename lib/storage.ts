"use client";

const KEY_BEST_SCORE = "sw-trivia-best-score";
const KEY_BEST_STREAK = "sw-trivia-best-streak";

export type BestRecord = { score: number; streak: number };

export function readBest(): BestRecord {
  if (typeof window === "undefined") return { score: 0, streak: 0 };
  return {
    score: Number(window.localStorage.getItem(KEY_BEST_SCORE) ?? 0) || 0,
    streak: Number(window.localStorage.getItem(KEY_BEST_STREAK) ?? 0) || 0,
  };
}

export function recordRun(score: number, streak: number): {
  prev: BestRecord;
  isNewBestScore: boolean;
  isNewBestStreak: boolean;
} {
  const prev = readBest();
  const isNewBestScore = score > prev.score;
  const isNewBestStreak = streak > prev.streak;
  if (typeof window !== "undefined") {
    if (isNewBestScore)
      window.localStorage.setItem(KEY_BEST_SCORE, String(score));
    if (isNewBestStreak)
      window.localStorage.setItem(KEY_BEST_STREAK, String(streak));
  }
  return { prev, isNewBestScore, isNewBestStreak };
}

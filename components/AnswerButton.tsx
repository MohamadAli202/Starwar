"use client";

import { useEffect, useRef, useState } from "react";
import ParticleBurst from "./ParticleBurst";
import { useSound } from "@/lib/sound-context";

type Props = {
  label: string; // "A" | "B" | "C" | "D"
  text: string;
  index: number;
  selectedIndex: number | null;
  correctIndex: number;
  locked: boolean;
  onSelect: (index: number) => void;
};

export default function AnswerButton({
  label,
  text,
  index,
  selectedIndex,
  correctIndex,
  locked,
  onSelect,
}: Props) {
  const { play } = useSound();
  const isSelected = selectedIndex === index;
  const isCorrect = index === correctIndex;
  const showCorrect = locked && isCorrect;
  const showWrongPick = locked && isSelected && !isCorrect;

  // Bump this whenever this button enters the "user picked correctly" state
  // so ParticleBurst replays the burst.
  const [burst, setBurst] = useState(0);
  const playedRef = useRef(false);
  useEffect(() => {
    if (locked && isSelected && isCorrect && !playedRef.current) {
      setBurst((n) => n + 1);
      playedRef.current = true;
    }
    if (!locked) playedRef.current = false;
  }, [locked, isSelected, isCorrect]);

  let stateClasses =
    "border-hologram-cyan/40 bg-space-black/40 hover:border-lightsaber-blue hover:bg-lightsaber-blue/10 hover:shadow-saber";

  if (locked) {
    if (showCorrect) {
      stateClasses =
        "border-jedi-green bg-jedi-green/10 shadow-jedi animate-pulse-glow text-white";
    } else if (showWrongPick) {
      stateClasses =
        "border-sith-red bg-sith-red/10 shadow-sith animate-shake text-white";
    } else {
      stateClasses =
        "border-slate-700/60 bg-space-black/30 text-slate-500 opacity-60";
    }
  }

  let icon: React.ReactNode = null;
  if (locked) {
    if (showCorrect) {
      icon = (
        <span
          aria-label="Correct"
          className="ml-3 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-jedi-green/20 text-jedi-green"
        >
          ✓
        </span>
      );
    } else if (showWrongPick) {
      icon = (
        <span
          aria-label="Incorrect"
          className="ml-3 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sith-red/20 text-sith-red"
        >
          ✗
        </span>
      );
    }
  }

  return (
    <button
      type="button"
      disabled={locked}
      onClick={() => {
        if (locked) return;
        play("select");
        onSelect(index);
      }}
      aria-pressed={isSelected}
      className={`group relative flex w-full items-center gap-4 overflow-visible rounded-lg border px-4 py-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lightsaber-blue ${stateClasses} ${
        locked ? "cursor-not-allowed" : "cursor-pointer"
      }`}
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border font-display text-sm font-bold tracking-widest ${
          showCorrect
            ? "border-jedi-green text-jedi-green"
            : showWrongPick
              ? "border-sith-red text-sith-red"
              : "border-hologram-cyan/60 text-hologram-cyan group-hover:border-lightsaber-blue group-hover:text-white"
        }`}
      >
        {label}
      </span>
      <span className="flex-1 text-sm leading-snug text-slate-200 sm:text-base">
        {text}
      </span>
      {icon}
      <ParticleBurst trigger={burst} />
    </button>
  );
}

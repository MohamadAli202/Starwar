"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import QuestionCard from "@/components/QuestionCard";
import ResultsScreen from "@/components/ResultsScreen";
import ScoreBar from "@/components/ScoreBar";
import StreakBanner from "@/components/StreakBanner";
import { questions } from "@/lib/questions";
import { streakMilestones } from "@/lib/quotes";
import { useSound } from "@/lib/sound-context";
import type { GameState } from "@/lib/types";

type Action =
  | { type: "select"; index: number }
  | { type: "next" }
  | { type: "reset" };

const initialState: GameState = {
  phase: "playing",
  current: 0,
  score: 0,
  selected: null,
  locked: false,
  streak: 0,
  maxStreak: 0,
};

function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case "select": {
      if (state.phase !== "playing" || state.locked) return state;
      const correct = questions[state.current].correctIndex;
      const isCorrect = action.index === correct;
      const newStreak = isCorrect ? state.streak + 1 : 0;
      return {
        ...state,
        selected: action.index,
        locked: true,
        score: isCorrect ? state.score + 1 : state.score,
        streak: newStreak,
        maxStreak: Math.max(state.maxStreak, newStreak),
      };
    }
    case "next": {
      if (state.phase !== "playing" || !state.locked) return state;
      const nextIndex = state.current + 1;
      if (nextIndex >= questions.length) {
        return {
          phase: "results",
          score: state.score,
          maxStreak: state.maxStreak,
        };
      }
      return {
        phase: "playing",
        current: nextIndex,
        score: state.score,
        selected: null,
        locked: false,
        streak: state.streak,
        maxStreak: state.maxStreak,
      };
    }
    case "reset":
      return initialState;
    default:
      return state;
  }
}

export default function QuizPage() {
  const router = useRouter();
  const { play } = useSound();
  const [state, dispatch] = useReducer(reducer, initialState);

  // Track the action just dispatched so we can play the matching sound *after*
  // state updates (which gives us access to the resolved correct/wrong outcome).
  const lastSoundRef = useRef<{ phase: string; current: number; locked: boolean }>({
    phase: "playing",
    current: 0,
    locked: false,
  });

  const [banner, setBanner] = useState<{ text: string; trigger: number } | null>(
    null,
  );
  const lastStreakRef = useRef(0);

  useEffect(() => {
    const last = lastSoundRef.current;
    if (state.phase === "playing") {
      // Just locked an answer
      if (state.locked && (!last.locked || last.current !== state.current)) {
        const correct =
          state.selected === questions[state.current].correctIndex;
        play(correct ? "correct" : "wrong");
      }
      // Just advanced to a new question
      if (
        !state.locked &&
        last.locked &&
        last.current !== state.current &&
        last.phase === "playing"
      ) {
        play("next");
      }
      lastSoundRef.current = {
        phase: state.phase,
        current: state.current,
        locked: state.locked,
      };
    } else if (state.phase === "results" && last.phase !== "results") {
      play("fanfare");
      lastSoundRef.current = { phase: "results", current: -1, locked: false };
    }
  }, [state, play]);

  // Detect streak milestones (3, 5, 7, 10) → banner + power-up sound.
  useEffect(() => {
    if (state.phase !== "playing") {
      lastStreakRef.current = 0;
      return;
    }
    const prev = lastStreakRef.current;
    const cur = state.streak;
    lastStreakRef.current = cur;
    const milestone = streakMilestones[cur];
    if (cur > prev && milestone) {
      setBanner({ text: milestone, trigger: Date.now() });
      play("streak");
      const id = window.setTimeout(() => setBanner(null), 2400);
      return () => window.clearTimeout(id);
    }
  }, [state, play]);

  // Keyboard shortcuts: 1-4 / A-D to select, Enter or Space to advance.
  useEffect(() => {
    if (state.phase !== "playing") return;
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (state.phase !== "playing") return;
      const key = e.key.toLowerCase();
      // Advance with Enter / Space when locked.
      if (state.locked && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        dispatch({ type: "next" });
        return;
      }
      if (state.locked) return;
      const map: Record<string, number> = {
        "1": 0,
        "2": 1,
        "3": 2,
        "4": 3,
        a: 0,
        b: 1,
        c: 2,
        d: 3,
      };
      const idx = map[key];
      if (idx !== undefined) {
        e.preventDefault();
        dispatch({ type: "select", index: idx });
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state]);

  if (state.phase === "results") {
    return (
      <ResultsScreen
        score={state.score}
        total={questions.length}
        maxStreak={state.maxStreak}
        onPlayAgain={() => {
          dispatch({ type: "reset" });
          router.push("/");
        }}
      />
    );
  }

  if (state.phase !== "playing") return null;

  const question = questions[state.current];
  const isLast = state.current === questions.length - 1;

  return (
    <>
      <StreakBanner
        text={banner?.text ?? null}
        trigger={banner?.trigger ?? 0}
      />
      <ScoreBar
        score={state.score}
        total={questions.length}
        current={state.current}
        streak={state.streak}
      />
      <main className="mx-auto max-w-3xl px-6 py-10">
        <QuestionCard
          question={question}
          questionNumber={state.current + 1}
          totalQuestions={questions.length}
          selected={state.selected}
          locked={state.locked}
          onSelect={(index) => dispatch({ type: "select", index })}
          onNext={() => dispatch({ type: "next" })}
          isLast={isLast}
        />
        <p className="mt-6 text-center font-mono text-xs uppercase tracking-[0.3em] text-slate-500">
          Tip — keys{" "}
          <kbd className="rounded border border-hologram-cyan/30 px-1.5 py-0.5 text-hologram-cyan">
            1-4
          </kbd>{" "}
          or{" "}
          <kbd className="rounded border border-hologram-cyan/30 px-1.5 py-0.5 text-hologram-cyan">
            A-D
          </kbd>{" "}
          to answer · <kbd className="rounded border border-hologram-cyan/30 px-1.5 py-0.5 text-hologram-cyan">Enter</kbd> for next
        </p>
      </main>
    </>
  );
}

"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import QuestionCard from "@/components/QuestionCard";
import ResultsScreen from "@/components/ResultsScreen";
import ScoreBar from "@/components/ScoreBar";
import StreakBanner from "@/components/StreakBanner";
import { fetchQuestions } from "@/lib/questions";
import { streakMilestones } from "@/lib/quotes";
import { useSound } from "@/lib/sound-context";
import type { GameState, Question } from "@/lib/types";

type Action =
  | { type: "select"; index: number; correctIndex: number }
  | { type: "next"; total: number }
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
      const isCorrect = action.index === action.correctIndex;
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
      if (nextIndex >= action.total) {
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

  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setQuestions(null);
    setLoadError(null);
    fetchQuestions(controller.signal)
      .then((qs) => {
        if (qs.length === 0) {
          setLoadError("Trivia service returned no questions.");
          return;
        }
        setQuestions(qs);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setLoadError(
          err instanceof Error ? err.message : "Unable to load trivia questions.",
        );
      });
    return () => controller.abort();
  }, [loadAttempt]);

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
    if (!questions) return;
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
  }, [state, play, questions]);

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
    if (state.phase !== "playing" || !questions) return;
    const total = questions.length;
    const correctIndex = questions[state.current].correctIndex;
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (state.phase !== "playing") return;
      const key = e.key.toLowerCase();
      // Advance with Enter / Space when locked.
      if (state.locked && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        dispatch({ type: "next", total });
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
        dispatch({ type: "select", index: idx, correctIndex });
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state, questions]);

  if (loadError) {
    return (
      <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 py-16 text-center">
        <div className="w-full rounded-2xl border border-red-500/40 bg-imperial-gray/70 p-8 backdrop-blur-sm">
          <p className="font-display text-sm uppercase tracking-[0.4em] text-red-400">
            Transmission failed
          </p>
          <p className="mt-4 text-base text-slate-200">{loadError}</p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => setLoadAttempt((n) => n + 1)}
              className="inline-flex items-center justify-center rounded-lg border border-lightsaber-blue bg-space-black/60 px-6 py-2 font-display text-sm font-bold uppercase tracking-[0.3em] text-hologram-cyan hover:bg-lightsaber-blue/10 hover:text-white"
            >
              Retry
            </button>
            <button
              type="button"
              onClick={() => router.push("/")}
              className="inline-flex items-center justify-center rounded-lg border border-slate-600 px-6 py-2 font-display text-sm font-bold uppercase tracking-[0.3em] text-slate-300 hover:border-slate-400 hover:text-white"
            >
              Back
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (!questions) {
    return (
      <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 py-16 text-center">
        <div className="w-full rounded-2xl border border-lightsaber-blue/60 bg-imperial-gray/70 p-8 backdrop-blur-sm shadow-saber">
          <p className="font-display text-sm uppercase tracking-[0.4em] text-hologram-cyan motion-safe:animate-pulse">
            Receiving transmission…
          </p>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.25em] text-slate-500">
            Contacting the Holonet
          </p>
        </div>
      </main>
    );
  }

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
          onSelect={(index) =>
            dispatch({ type: "select", index, correctIndex: question.correctIndex })
          }
          onNext={() => dispatch({ type: "next", total: questions.length })}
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

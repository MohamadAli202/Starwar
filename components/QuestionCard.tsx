"use client";

import { useEffect, useState } from "react";
import type { Question } from "@/lib/types";
import { correctQuotes, pickQuote, wrongQuotes } from "@/lib/quotes";
import AnswerButton from "./AnswerButton";
import ReactionEmoji from "./ReactionEmoji";

const LETTERS = ["A", "B", "C", "D"] as const;

type Props = {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selected: number | null;
  locked: boolean;
  onSelect: (index: number) => void;
  onNext: () => void;
  isLast: boolean;
};

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selected,
  locked,
  onSelect,
  onNext,
  isLast,
}: Props) {
  const wasCorrect = locked && selected === question.correctIndex;
  const wasWrong = locked && !wasCorrect;

  const [reaction, setReaction] = useState<{
    quote: string;
    emoji: string;
    trigger: number;
  } | null>(null);

  useEffect(() => {
    if (locked) {
      setReaction({
        quote: pickQuote(wasCorrect ? correctQuotes : wrongQuotes),
        emoji: wasCorrect ? randomCorrectEmoji() : randomWrongEmoji(),
        trigger: Date.now(),
      });
    } else {
      setReaction(null);
    }
  }, [locked, wasCorrect]);

  return (
    <section
      // remount on each new question — replays fade-in
      key={question.id}
      aria-labelledby={`q-${question.id}-prompt`}
      className={`relative overflow-visible rounded-2xl border border-lightsaber-blue/50 bg-imperial-gray/70 p-6 shadow-saber backdrop-blur-sm motion-safe:animate-fade-in sm:p-8 ${
        wasWrong ? "motion-safe:animate-wrong-flash" : ""
      }`}
    >
      {/* Subtle scan-line — pure decoration */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-12 overflow-hidden motion-safe:animate-scan-line"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(125, 211, 252, 0.10) 50%, transparent 100%)",
        }}
      />

      {/* Floating reaction emoji springs from upper-right */}
      {reaction && (
        <ReactionEmoji
          trigger={reaction.trigger}
          emoji={reaction.emoji}
          className="right-6 top-6 sm:right-8 sm:top-8"
        />
      )}

      <p className="font-display text-xs uppercase tracking-[0.35em] text-hologram-cyan">
        Question {questionNumber} of {totalQuestions}
      </p>
      <h2
        id={`q-${question.id}-prompt`}
        className="mt-3 font-display text-xl font-bold leading-snug text-white sm:text-2xl"
      >
        {question.prompt}
      </h2>

      <div className="mt-6 grid gap-3">
        {question.options.map((option, i) => (
          <AnswerButton
            key={i}
            label={LETTERS[i]}
            text={option}
            index={i}
            selectedIndex={selected}
            correctIndex={question.correctIndex}
            locked={locked}
            onSelect={onSelect}
          />
        ))}
      </div>

      {locked && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-lg border border-hologram-cyan/30 bg-space-black/50 p-4 motion-safe:animate-fade-in"
        >
          <p
            className={`font-display text-sm font-bold uppercase tracking-widest ${
              wasCorrect ? "text-jedi-green" : "text-sith-red"
            }`}
          >
            {wasCorrect ? "Correct" : "Incorrect"}
          </p>

          {reaction && (
            <p
              className={`mt-1 font-display text-sm italic ${
                wasCorrect ? "text-hologram-cyan" : "text-sith-red/90"
              }`}
            >
              “{reaction.quote}”
            </p>
          )}

          {question.explanation && (
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {question.explanation}
            </p>
          )}
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={onNext}
              autoFocus
              className="inline-flex items-center rounded-lg border border-lightsaber-blue bg-space-black/60 px-6 py-2 font-display text-sm font-bold uppercase tracking-[0.3em] text-hologram-cyan shadow-saber transition hover:bg-lightsaber-blue/10 hover:text-white hover:shadow-saber-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lightsaber-blue"
            >
              {isLast ? "See Results" : "Next"}
              <span aria-hidden="true" className="ml-2">
                →
              </span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

const CORRECT_EMOJI = ["⚔️", "✨", "🌟", "🪐"];
const WRONG_EMOJI = ["💀", "⚡", "🌑"];

function randomCorrectEmoji(): string {
  return CORRECT_EMOJI[Math.floor(Math.random() * CORRECT_EMOJI.length)];
}
function randomWrongEmoji(): string {
  return WRONG_EMOJI[Math.floor(Math.random() * WRONG_EMOJI.length)];
}

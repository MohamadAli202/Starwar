"use client";

import MuteToggle from "./MuteToggle";
import { useSound } from "@/lib/sound-context";

type Props = {
  onBegin: () => void;
};

export default function StartScreen({ onBegin }: Props) {
  const { play } = useSound();

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 py-16 text-center">
      <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
        <MuteToggle />
      </div>

      <div className="relative w-full overflow-hidden rounded-2xl border border-lightsaber-blue/60 bg-imperial-gray/70 p-10 backdrop-blur-sm shadow-saber motion-safe:animate-fade-in">
        {/* decorative scan line */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-12 motion-safe:animate-scan-line"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(125, 211, 252, 0.10) 50%, transparent 100%)",
          }}
        />

        <p className="font-display text-sm uppercase tracking-[0.4em] text-hologram-cyan">
          A long time ago...
        </p>
        <h1
          className="mt-4 font-display text-4xl font-black uppercase tracking-widest text-gold-crawl sm:text-5xl"
          style={{ textShadow: "0 0 20px rgba(255, 232, 31, 0.35)" }}
        >
          A Galactic Trivia Challenge
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
          Ten questions stand between you and the rank of Jedi Master. Test your
          knowledge of the Skywalker saga, Mandalore, and the wider galaxy. May
          the Force be with you.
        </p>

        <button
          type="button"
          onClick={() => {
            play("select");
            onBegin();
          }}
          className="group mt-10 inline-flex items-center justify-center rounded-lg border border-lightsaber-blue bg-space-black/60 px-10 py-3 font-display text-base font-bold uppercase tracking-[0.3em] text-hologram-cyan shadow-saber transition hover:bg-lightsaber-blue/10 hover:text-white hover:shadow-saber-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lightsaber-blue focus-visible:ring-offset-2 focus-visible:ring-offset-space-black"
        >
          Begin
          <span
            aria-hidden="true"
            className="ml-3 inline-block transition-transform group-hover:translate-x-1"
          >
            →
          </span>
        </button>

        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.25em] text-slate-500">
          Sound effects on · use{" "}
          <kbd className="rounded border border-hologram-cyan/30 px-1 text-hologram-cyan">
            1-4
          </kbd>{" "}
          /{" "}
          <kbd className="rounded border border-hologram-cyan/30 px-1 text-hologram-cyan">
            A-D
          </kbd>{" "}
          to play with keyboard
        </p>
      </div>
    </main>
  );
}

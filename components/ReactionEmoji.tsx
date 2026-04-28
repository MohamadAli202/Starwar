"use client";

type Props = {
  /** Bumping this key replays the float. */
  trigger: number;
  /** Emoji to render. */
  emoji: string;
  /** Optional positioning override (defaults to top-right of parent). */
  className?: string;
};

/**
 * One-shot floating emoji. Render absolutely positioned over the element you
 * want it to spring from. Re-mounts on every trigger change to replay.
 */
export default function ReactionEmoji({ trigger, emoji, className = "" }: Props) {
  if (trigger === 0) return null;
  return (
    <span
      key={trigger}
      aria-hidden="true"
      className={`pointer-events-none absolute select-none text-3xl drop-shadow-[0_0_8px_rgba(125,211,252,0.6)] motion-reduce:hidden motion-safe:animate-float-up ${className}`}
    >
      {emoji}
    </span>
  );
}

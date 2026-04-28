"use client";

import { useSound } from "@/lib/sound-context";

type Props = {
  className?: string;
};

export default function MuteToggle({ className = "" }: Props) {
  const { muted, toggle } = useSound();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={muted}
      aria-label={muted ? "Unmute sounds" : "Mute sounds"}
      title={muted ? "Sound off — click to unmute" : "Sound on — click to mute"}
      className={`group inline-flex h-9 w-9 items-center justify-center rounded-md border border-hologram-cyan/40 bg-space-black/60 text-hologram-cyan transition hover:border-lightsaber-blue hover:text-white hover:shadow-saber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lightsaber-blue ${className}`}
    >
      {muted ? <SpeakerOff /> : <SpeakerOn />}
    </button>
  );
}

function SpeakerOn() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5L6 9H3v6h3l5 4V5z" />
      <path d="M15.5 8.5a4 4 0 010 7" />
      <path d="M18.5 5.5a8 8 0 010 13" />
    </svg>
  );
}

function SpeakerOff() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5L6 9H3v6h3l5 4V5z" />
      <line x1="22" y1="9" x2="16" y2="15" />
      <line x1="16" y1="9" x2="22" y2="15" />
    </svg>
  );
}

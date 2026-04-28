"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { audio, type SoundName } from "./audio";

const STORAGE_KEY = "sw-trivia-muted";

type Ctx = {
  muted: boolean;
  toggle: () => void;
  play: (name: SoundName) => void;
};

const SoundContext = createContext<Ctx | null>(null);

export function SoundProvider({ children }: { children: ReactNode }) {
  const [muted, setMuted] = useState(false);

  // Hydrate persisted preference on mount.
  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "1") {
      setMuted(true);
      audio.setMuted(true);
    }
  }, []);

  const toggle = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      audio.setMuted(next);
      window.localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
      // Brief feedback when un-muting so the user knows it worked.
      if (!next) audio.play("select");
      return next;
    });
  }, []);

  const play = useCallback((name: SoundName) => audio.play(name), []);

  const value = useMemo<Ctx>(
    () => ({ muted, toggle, play }),
    [muted, toggle, play],
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}

export function useSound(): Ctx {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error("useSound must be used inside <SoundProvider>");
  return ctx;
}

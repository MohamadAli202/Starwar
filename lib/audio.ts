"use client";

export type SoundName =
  | "select"
  | "correct"
  | "wrong"
  | "next"
  | "fanfare"
  | "streak";

class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private muted = false;

  setMuted(m: boolean): void {
    this.muted = m;
    if (this.master) {
      this.master.gain.cancelScheduledValues(this.master.context.currentTime);
      this.master.gain.value = m ? 0 : 0.55;
    }
  }

  isMuted(): boolean {
    return this.muted;
  }

  private ensure(): AudioContext | null {
    if (this.ctx) return this.ctx;
    if (typeof window === "undefined") return null;
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;
    this.ctx = new Ctor();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.55;
    this.master.connect(this.ctx.destination);
    return this.ctx;
  }

  play(name: SoundName): void {
    const ctx = this.ensure();
    if (!ctx || !this.master || this.muted) return;
    if (ctx.state === "suspended") void ctx.resume();
    const t = ctx.currentTime;
    switch (name) {
      case "select":
        this.tone(t, 880, 0.08, "sine", 0.35);
        break;
      case "next":
        this.tone(t, 660, 0.07, "sine", 0.3);
        this.tone(t + 0.05, 990, 0.09, "sine", 0.25);
        break;
      case "correct":
        // Bright rising arpeggio (C–E–G–C)
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
          this.tone(t + i * 0.07, f, 0.18, "sine", 0.32),
        );
        break;
      case "wrong":
        // Descending sawtooth + low thump
        this.sweep(t, 220, 80, 0.4, "sawtooth", 0.32);
        this.tone(t, 60, 0.25, "sine", 0.4);
        break;
      case "streak":
        // Power-up: rising sweep + a bright shimmer on top
        this.sweep(t, 220, 880, 0.38, "triangle", 0.32);
        this.tone(t + 0.28, 1318.51, 0.35, "sine", 0.22);
        this.tone(t + 0.36, 1760.0, 0.35, "sine", 0.18);
        break;
      case "fanfare":
        // Triumphant 5-note fanfare with a sustained final note
        [
          [0, 523.25, 0.18],
          [0.12, 659.25, 0.18],
          [0.24, 783.99, 0.18],
          [0.4, 1046.5, 0.22],
          [0.62, 1318.51, 0.5],
        ].forEach(([dt, f, dur]) =>
          this.tone(t + dt, f, dur, "triangle", 0.35),
        );
        // Soft sub-bass under the final note
        this.tone(t + 0.62, 130.81, 0.55, "sine", 0.25);
        break;
    }
  }

  private tone(
    when: number,
    freq: number,
    dur: number,
    type: OscillatorType,
    peak: number,
  ): void {
    if (!this.ctx || !this.master) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, when);
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(peak, when + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    osc.connect(g).connect(this.master);
    osc.start(when);
    osc.stop(when + dur + 0.02);
  }

  private sweep(
    when: number,
    fromFreq: number,
    toFreq: number,
    dur: number,
    type: OscillatorType,
    peak: number,
  ): void {
    if (!this.ctx || !this.master) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(fromFreq, when);
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(toFreq, 0.0001),
      when + dur,
    );
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(peak, when + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    osc.connect(g).connect(this.master);
    osc.start(when);
    osc.stop(when + dur + 0.02);
  }
}

export const audio = new AudioEngine();

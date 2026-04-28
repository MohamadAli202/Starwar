import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "space-black": "#0a0a0f",
        "imperial-gray": "#1a1a24",
        "lightsaber-blue": "#2b9cff",
        "sith-red": "#ff2d2d",
        "jedi-green": "#4ade80",
        "hologram-cyan": "#7dd3fc",
        "gold-crawl": "#ffe81f",
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui"],
        sans: ["var(--font-body)", "ui-sans-serif", "system-ui"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      boxShadow: {
        saber: "0 0 12px rgba(43, 156, 255, 0.55), 0 0 2px rgba(43, 156, 255, 0.9)",
        "saber-strong":
          "0 0 24px rgba(43, 156, 255, 0.8), 0 0 4px rgba(43, 156, 255, 1)",
        jedi: "0 0 18px rgba(74, 222, 128, 0.7), 0 0 3px rgba(74, 222, 128, 1)",
        sith: "0 0 18px rgba(255, 45, 45, 0.7), 0 0 3px rgba(255, 45, 45, 1)",
      },
      keyframes: {
        twinkle: {
          "0%, 100%": { opacity: "0.2" },
          "50%": { opacity: "1" },
        },
        drift: {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-20px)" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "20%": { transform: "translateX(-6px)" },
          "40%": { transform: "translateX(6px)" },
          "60%": { transform: "translateX(-4px)" },
          "80%": { transform: "translateX(4px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 18px rgba(74, 222, 128, 0.7)" },
          "50%": { boxShadow: "0 0 32px rgba(74, 222, 128, 1)" },
        },
        "particle-fly": {
          "0%": {
            transform: "translate(-50%, -50%) scale(1)",
            opacity: "1",
          },
          "100%": {
            transform:
              "translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(0.2)",
            opacity: "0",
          },
        },
        "wrong-flash": {
          "0%, 100%": { boxShadow: "0 0 0 rgba(255, 45, 45, 0)" },
          "30%": {
            boxShadow:
              "0 0 0 6px rgba(255, 45, 45, 0.35), 0 0 30px rgba(255, 45, 45, 0.45)",
          },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scan-line": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        "float-up": {
          "0%": {
            opacity: "0",
            transform: "translate(-50%, 20%) scale(0.6) rotate(-10deg)",
          },
          "20%": {
            opacity: "1",
            transform: "translate(-50%, -20%) scale(1.2) rotate(5deg)",
          },
          "100%": {
            opacity: "0",
            transform: "translate(-50%, -120%) scale(1) rotate(-5deg)",
          },
        },
        "banner-in": {
          "0%": {
            opacity: "0",
            transform: "translate(-50%, -120%) scale(0.92)",
            filter: "blur(8px)",
          },
          "15%": {
            opacity: "1",
            transform: "translate(-50%, 0) scale(1)",
            filter: "blur(0)",
          },
          "85%": {
            opacity: "1",
            transform: "translate(-50%, 0) scale(1)",
            filter: "blur(0)",
          },
          "100%": {
            opacity: "0",
            transform: "translate(-50%, -60%) scale(0.96)",
            filter: "blur(4px)",
          },
        },
      },
      animation: {
        twinkle: "twinkle 3s ease-in-out infinite",
        drift: "drift 30s linear infinite alternate",
        shake: "shake 0.4s ease-in-out",
        "pulse-glow": "pulseGlow 1.6s ease-in-out infinite",
        "wrong-flash": "wrong-flash 0.6s ease-out",
        "fade-in": "fade-in 0.35s ease-out",
        "scan-line": "scan-line 4s linear infinite",
        "float-up": "float-up 1.6s ease-out forwards",
        "banner-in": "banner-in 2.4s ease-in-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;

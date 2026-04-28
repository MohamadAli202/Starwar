export const correctQuotes: ReadonlyArray<string> = [
  "Impressive. Most impressive.",
  "Strong with the Force, you grow.",
  "The Force flows through you, Padawan.",
  "Wise, your answer is.",
  "A worthy choice. The Council would approve.",
  "Like your father, sharp you are.",
  "You give us hope.",
  "Trust your feelings — and clearly, you should.",
];

export const wrongQuotes: ReadonlyArray<string> = [
  "I find your lack of faith disturbing.",
  "A disturbance in the Force, I sense.",
  "These aren't the answers you're looking for.",
  "Strayed from the path, you have.",
  "You have failed me — for this question, anyway.",
  "Trust your feelings… next time.",
  "A great warrior? Hmm. Wars not make one great.",
];

export const streakMilestones: Readonly<Record<number, string>> = {
  3: "The Force is with you, young Skywalker.",
  5: "Always two there are. And you, the master, you have become.",
  7: "Strong with the Force, you have grown.",
  10: "A Jedi of legend, before me, I see. 🌟",
};

export type TierKey = "master" | "hero" | "padawan" | "novice";

export const tierVoices: Readonly<Record<TierKey, string>> = {
  master: "“A great Jedi, you have become.” — Yoda",
  hero: "“You give us hope.” — Princess Leia",
  padawan: "“Patience. You will learn, in time.” — Obi-Wan Kenobi",
  novice: "“I expected more.” — Darth Vader",
};

export function pickQuote(bank: ReadonlyArray<string>): string {
  return bank[Math.floor(Math.random() * bank.length)];
}

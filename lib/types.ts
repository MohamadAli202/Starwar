export type Question = {
  id: number;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation?: string;
};

export type GameState =
  | { phase: "start" }
  | {
      phase: "playing";
      current: number;
      score: number;
      selected: number | null;
      locked: boolean;
      streak: number;
      maxStreak: number;
    }
  | { phase: "results"; score: number; maxStreak: number };

import type { Question } from "./types";

const API_URL =
  "https://opentdb.com/api.php?amount=10&category=17&difficulty=medium&type=multiple";

type OpenTdbItem = {
  category: string;
  type: "multiple" | "boolean";
  difficulty: "easy" | "medium" | "hard";
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
};

type OpenTdbResponse = {
  response_code: number;
  results: OpenTdbItem[];
};

const RESPONSE_CODE_MESSAGES: Record<number, string> = {
  1: "No questions available for the requested parameters.",
  2: "Invalid request to the trivia service.",
  3: "Trivia session token not found.",
  4: "Trivia session has returned every available question.",
  5: "Trivia service rate limit reached — try again in a few seconds.",
};

function decodeHtml(input: string): string {
  if (typeof document === "undefined") {
    return input
      .replace(/&quot;/g, '"')
      .replace(/&#0?39;/g, "'")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">");
  }
  const el = document.createElement("textarea");
  el.innerHTML = input;
  return el.value;
}

function shuffle<T>(items: T[]): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export async function fetchQuestions(signal?: AbortSignal): Promise<Question[]> {
  const res = await fetch(API_URL, { signal, cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Trivia service responded with HTTP ${res.status}.`);
  }
  const data = (await res.json()) as OpenTdbResponse;
  if (data.response_code !== 0) {
    throw new Error(
      RESPONSE_CODE_MESSAGES[data.response_code] ??
        "Unable to load trivia questions.",
    );
  }
  return data.results.map((item, i) => {
    const correct = decodeHtml(item.correct_answer);
    const incorrect = item.incorrect_answers.map(decodeHtml);
    const options = shuffle([correct, ...incorrect]);
    return {
      id: i + 1,
      prompt: decodeHtml(item.question),
      options: options as [string, string, string, string],
      correctIndex: options.indexOf(correct) as 0 | 1 | 2 | 3,
    };
  });
}

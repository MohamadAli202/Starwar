# Star Wars Trivia

A small Next.js trivia game with 10 Star Wars questions, animated starfield, streaks, sound effects, and a results screen.

## Stack

- Next.js 14 (App Router) + React 18
- TypeScript
- Tailwind CSS

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run start` — run the production build
- `npm run lint` — lint with ESLint
- `npm run typecheck` — type-check with `tsc --noEmit`

## Project layout

- `app/` — routes (`/` start screen, `/quiz` gameplay)
- `components/` — UI: `QuestionCard`, `AnswerButton`, `Starfield`, `ScoreBar`, `StreakBadge`, `ResultsScreen`, etc.
- `lib/` — questions, quotes, audio, sound context, local storage helpers, types

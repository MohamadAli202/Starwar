import type { Question } from "./types";

export const questions: Question[] = [
  {
    id: 1,
    prompt: "Who trained Luke Skywalker on Dagobah?",
    options: ["Obi-Wan Kenobi", "Yoda", "Mace Windu", "Qui-Gon Jinn"],
    correctIndex: 1,
    explanation:
      "Yoda, the diminutive Jedi Master, trained Luke in the ways of the Force on the swamp planet Dagobah in The Empire Strikes Back.",
  },
  {
    id: 2,
    prompt: "What is the name of Han Solo's ship?",
    options: ["Ghost", "Millennium Falcon", "Razor Crest", "Tantive IV"],
    correctIndex: 1,
    explanation:
      "The Millennium Falcon is the modified YT-1300 Corellian freighter Han famously claims made the Kessel Run in less than 12 parsecs.",
  },
  {
    id: 3,
    prompt: "In Episode I, who discovers young Anakin Skywalker on Tatooine?",
    options: ["Mace Windu", "Obi-Wan Kenobi", "Qui-Gon Jinn", "Count Dooku"],
    correctIndex: 2,
    explanation:
      "Qui-Gon Jinn meets Anakin in Watto's junk shop in The Phantom Menace and senses his strong connection to the Force.",
  },
  {
    id: 4,
    prompt: "What planet does Padmé Amidala rule as queen?",
    options: ["Alderaan", "Naboo", "Coruscant", "Mandalore"],
    correctIndex: 1,
    explanation:
      "Padmé serves as the elected Queen of Naboo in The Phantom Menace before later becoming the planet's senator.",
  },
  {
    id: 5,
    prompt:
      "In The Force Awakens, what scavenger from Jakku becomes a key new hero?",
    options: ["Jyn Erso", "Rey", "Rose Tico", "Jannah"],
    correctIndex: 1,
    explanation:
      "Rey is the Jakku scavenger who joins the Resistance and discovers her own connection to the Force.",
  },
  {
    id: 6,
    prompt: "Who is revealed to be Rey's grandfather in The Rise of Skywalker?",
    options: [
      "Emperor Palpatine",
      "Darth Plagueis",
      "Obi-Wan Kenobi",
      "Luke Skywalker",
    ],
    correctIndex: 0,
    explanation:
      "The Rise of Skywalker reveals that Rey is the granddaughter of Emperor Palpatine, born from his secret son.",
  },
  {
    id: 7,
    prompt: "What is the name of Kylo Ren before he turned to the dark side?",
    options: ["Ben Solo", "Anakin Solo", "Jacen Solo", "Han Solo Jr."],
    correctIndex: 0,
    explanation:
      "Kylo Ren was born Ben Solo, son of Han Solo and Leia Organa, and was once trained as a Jedi by his uncle Luke.",
  },
  {
    id: 8,
    prompt:
      "In The Mandalorian, what species is the child known as 'Grogu' (a.k.a. The Child)?",
    options: [
      "Jawa",
      "Same species as Yoda",
      "Ewok",
      "Same species as Ahsoka",
    ],
    correctIndex: 1,
    explanation:
      "Grogu belongs to the same mysterious species as Yoda and Yaddle — a species whose name has never been revealed in canon.",
  },
  {
    id: 9,
    prompt:
      "In Rogue One, what is the codename of the Death Star plans the Rebels steal?",
    options: ["Hammer", "Stardust", "Skyhook", "Whisper"],
    correctIndex: 1,
    explanation:
      "Galen Erso called his daughter Jyn 'Stardust', and used the same codename for the file containing the Death Star plans.",
  },
  {
    id: 10,
    prompt:
      "In The Clone Wars, who is Anakin Skywalker's Padawan apprentice?",
    options: ["Barriss Offee", "Ahsoka Tano", "Aayla Secura", "Shaak Ti"],
    correctIndex: 1,
    explanation:
      "Ahsoka Tano, nicknamed 'Snips' by Anakin, is the young Togruta Padawan assigned to him at the start of The Clone Wars.",
  },
];

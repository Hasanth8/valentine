export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  wrongResponses: string[];
  /** Optional: show a specific message per wrong option index (e.g. "Being right" → "Not ego.") */
  wrongResponseByOption?: Record<number, string>;
  /** Optional: emoji shown beside "Nope!" in wrong-answer popup (matches question mood) */
  wrongPopupEmoji?: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    question: "If I have one last bite of food, what happens?",
    options: ["I offer you", "We split", "I say \"you don't want it\" and eat it", "We argue for 5 minutes"],
    correctIndex: 2,
    wrongPopupEmoji: "🍽️",
    wrongResponses: [
      "You trust me too much.",
      "Be realistic.",
      "You've seen this happen.",
      "Historical accuracy required.",
    ],
  },
  {
    question: "My overthinking usually lasts:",
    options: ["5 minutes", "30 minutes", "One day", "Until a new topic replaces it"],
    correctIndex: 3,
    wrongPopupEmoji: "🙃",
    wrongResponses: [
      "Optimistic.",
      "Very optimistic.",
      "Extremely optimistic.",
      "You know me better than this.",
    ],
  },
  {
    question: "How do our late night talks usually end?",
    options: ["Goodnight 😊", "One more topic", "Random nonsense", "Sleep accidentally"],
    correctIndex: 3,
    wrongPopupEmoji: "🌙",
    wrongResponses: [
      "That has never happened.",
      "We both know the truth.",
      "Memory mismatch detected.",
    ],
  },
  {
    question: "What matters most to me here?",
    options: ["Being right", "Being understood", "Being impressive", "Being dramatic"],
    correctIndex: 1, // B) Being understood
    wrongPopupEmoji: "🤔",
    wrongResponses: [
      "Not ego.",
      "Not performance.",
      "You know this.",
    ],
    wrongResponseByOption: {
      0: "Not ego.",       // A) Being right
      2: "Not performance.", // C) Being impressive
      3: "You know this.",   // D) Being dramatic
    },
  },
  {
    question: "What's my love language?",
    options: ["Words of affirmation", "Quality time", "Physical touch", "Acts of service"],
    correctIndex: 2,
    wrongPopupEmoji: "🤗",
    wrongResponses: [
      "Think about what I always want more of... 🤗",
      "I'm literally always trying to hold your hand.",
      "HOW DO YOU NOT KNOW THIS.",
      "⚠️ EMERGENCY: Love language translator has crashed.",
    ],
  },
  {
    question: "Where do I want us to travel together?",
    options: ["Paris", "Tokyo", "Bali", "Everywhere with you"],
    correctIndex: 3,
    wrongPopupEmoji: "🌍",
    wrongResponses: [
      "Think bigger... and more romantic 🌍",
      "It's less about the place and more about the company...",
      "You're overthinking this. It's the cheesy answer.",
      "⚠️ GPS MALFUNCTION: Romantic destination calculator offline.",
    ],
  },
  {
    question: "Final question: Am I the best thing that ever happened to you?",
    options: ["Absolutely yes", "Without a doubt", "Obviously", "All of the above"],
    correctIndex: 3,
    wrongPopupEmoji: "😏",
    wrongResponses: [
      "All of those are correct but pick the MOST correct one 😏",
      "You're so close! Think... more.",
      "IT'S THE OBVIOUS ONE COME ON.",
      "⚠️ FATAL ERROR: Girlfriend satisfaction levels critical. Choose wisely.",
    ],
  },
];

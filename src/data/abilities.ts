export type AbilityLevel = {
  id: string;
  title: string;
  description: string;
  estimatedCefr: string;
  spanishSupport: string;
};

export const abilityLevels: AbilityLevel[] = [
  {
    id: "beginner",
    title: "I’m starting from zero",
    description: "I know little or no Spanish yet.",
    estimatedCefr: "Pre-A1",
    spanishSupport: "High English support",
  },
  {
    id: "few_words",
    title: "I know some words and phrases",
    description: "I can recognize or say basic things like greetings and simple expressions.",
    estimatedCefr: "A1",
    spanishSupport: "Strong English support",
  },
  {
    id: "basic_conversation",
    title: "I can handle basic conversations",
    description: "I can introduce myself, order food, and answer simple questions.",
    estimatedCefr: "A1–A2",
    spanishSupport: "Balanced support",
  },
  {
    id: "intermediate",
    title: "I can speak, but I get stuck",
    description: "I understand a lot, but I still pause, translate in my head, or avoid harder topics.",
    estimatedCefr: "A2–B1",
    spanishSupport: "Mostly Spanish",
  },
  {
    id: "advanced",
    title: "I’m already conversational",
    description: "I can hold conversations and want more natural speed, vocabulary, and confidence.",
    estimatedCefr: "B1+",
    spanishSupport: "Immersion-first",
  },
];

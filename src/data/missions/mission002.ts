import { MissionDefinition } from "./types";

export const mission002Spanish: MissionDefinition = {
  id: "002-es",
  title: "Order a Coffee",
  world: "Spanish World",
  location: "Café",
  level: "A1",
  estimatedMinutes: 4,
  description:
    "Order a drink, choose a size, respond to a follow-up, and complete payment.",
  objectives: [
    { id: "order_drink", label: "Order a drink", description: "Ask for a drink.", required: true, xp: 25 },
    { id: "choose_size", label: "Choose a size", description: "Respond to the size question.", required: true, xp: 20 },
    { id: "follow_up", label: "Handle a follow-up", description: "Respond to one customization question.", required: true, xp: 25 },
    { id: "payment", label: "Complete payment", description: "Answer how you will pay.", required: true, xp: 30 },
  ],
  targetVocabulary: [
    { spanish: "quisiera", english: "I'd like", category: "ordering" },
    { spanish: "pequeño", english: "small", category: "size" },
    { spanish: "mediano", english: "medium", category: "size" },
    { spanish: "grande", english: "large", category: "size" },
    { spanish: "tarjeta", english: "card", category: "payment" },
    { spanish: "efectivo", english: "cash", category: "payment" },
  ],
  targetGrammar: [
    "Polite ordering with “Quisiera…” or “Me gustaría…”",
    "Simple choice responses.",
  ],
  successRules: [
    "Complete all four required objectives.",
    "Support may be used without failing the mission.",
  ],
  baseXp: 100,
  completionBonusXp: 25,
  assistancePolicy: {
    reduceXp: false,
    affectsMasteryEvidence: true,
    notes: "Assistance changes evidence confidence, not Alpha XP.",
  },
};

export const mission002English: MissionDefinition = {
  id: "002-en",
  title: "Order a Coffee",
  world: "English World",
  location: "Café",
  level: "A1",
  estimatedMinutes: 4,
  description:
    "Order a drink, choose a size, respond to a follow-up, and complete payment.",
  objectives: [
    { id: "order_drink", label: "Order a drink", description: "Ask for a drink.", required: true, xp: 25 },
    { id: "choose_size", label: "Choose a size", description: "Respond to the size question.", required: true, xp: 20 },
    { id: "follow_up", label: "Handle a follow-up", description: "Respond to one customization question.", required: true, xp: 25 },
    { id: "payment", label: "Complete payment", description: "Answer how you will pay.", required: true, xp: 30 },
  ],
  targetVocabulary: [
    { spanish: "I'd like", english: "quisiera", category: "ordering" },
    { spanish: "small", english: "pequeño", category: "size" },
    { spanish: "medium", english: "mediano", category: "size" },
    { spanish: "large", english: "grande", category: "size" },
    { spanish: "card", english: "tarjeta", category: "payment" },
    { spanish: "cash", english: "efectivo", category: "payment" },
  ],
  targetGrammar: [
    "Polite ordering with “I'd like…” or “Can I have…?”",
    "Simple choice responses.",
  ],
  successRules: [
    "Complete all four required objectives.",
    "Support may be used without failing the mission.",
  ],
  baseXp: 100,
  completionBonusXp: 25,
  assistancePolicy: {
    reduceXp: false,
    affectsMasteryEvidence: true,
    notes: "Assistance changes evidence confidence, not Alpha XP.",
  },
};

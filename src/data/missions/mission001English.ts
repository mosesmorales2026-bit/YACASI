import { MissionDefinition } from "./types";

export const mission001English: MissionDefinition = {
  id: "001-en",
  title: "Meet Alex",
  world: "English World",
  location: "Café",
  level: "A1",
  estimatedMinutes: 3,
  description:
    "Greet Alex, introduce yourself, answer one simple wellbeing question, and close the introduction naturally.",
  objectives: [
    { id: "greet", label: "Say hello", description: "Use a basic English greeting.", required: true, xp: 20 },
    { id: "name", label: "Introduce yourself", description: "Tell Alex your name.", required: true, xp: 30 },
    { id: "wellbeing", label: "Answer how you are", description: "Respond to a simple wellbeing question.", required: true, xp: 30 },
    { id: "close", label: "Close the introduction", description: "Use “Nice to meet you” or equivalent.", required: true, xp: 20 },
  ],
  targetVocabulary: [
    { spanish: "hello", english: "hola", category: "greeting" },
    { spanish: "my name is", english: "me llamo", category: "introduction" },
    { spanish: "I am", english: "soy", category: "introduction" },
    { spanish: "how are you?", english: "¿cómo estás?", category: "wellbeing" },
    { spanish: "I'm good", english: "estoy bien", category: "wellbeing" },
    { spanish: "nice to meet you", english: "mucho gusto", category: "social" },
  ],
  targetGrammar: [
    "Basic first-person introduction with “My name is…” or “I’m…”.",
    "Simple response to “How are you?”",
  ],
  successRules: [
    "All required objectives must be completed.",
    "Mission state is controlled by YACASI logic.",
    "Spanish support may be used without failing the mission.",
  ],
  baseXp: 100,
  completionBonusXp: 25,
  assistancePolicy: {
    reduceXp: false,
    affectsMasteryEvidence: true,
    notes: "Assistance does not reduce XP in Alpha.",
  },
};

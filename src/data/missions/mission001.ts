import { MissionDefinition } from "./types";

export const mission001: MissionDefinition = {
  id: "001",
  title: "Meet Sofia",
  world: "Spanish World",
  location: "Café",
  level: "A1",
  estimatedMinutes: 3,
  description:
    "Greet Sofia, introduce yourself, answer one simple wellbeing question, and close the introduction naturally.",
  objectives: [
    {
      id: "greet",
      label: "Say hello",
      description: "Use a basic greeting to begin the interaction.",
      required: true,
      xp: 20,
    },
    {
      id: "name",
      label: "Introduce yourself",
      description: "Tell Sofia your name in English or Spanish.",
      required: true,
      xp: 30,
    },
    {
      id: "wellbeing",
      label: "Answer how you are",
      description: "Respond to a simple question about how you feel today.",
      required: true,
      xp: 30,
    },
    {
      id: "close",
      label: "Close the introduction",
      description: "Use “Mucho gusto” or another appropriate phrase.",
      required: true,
      xp: 20,
    },
  ],
  targetVocabulary: [
    { spanish: "hola", english: "hello", category: "greeting" },
    { spanish: "me llamo", english: "my name is", category: "introduction" },
    { spanish: "soy", english: "I am", category: "introduction" },
    { spanish: "¿cómo estás?", english: "how are you?", category: "wellbeing" },
    { spanish: "bien", english: "good / well", category: "wellbeing" },
    { spanish: "mucho gusto", english: "nice to meet you", category: "social" },
  ],
  targetGrammar: [
    "Basic first-person introduction with “me llamo” or “soy”.",
    "Simple response to “¿Cómo estás?”",
  ],
  successRules: [
    "All required objectives must be completed.",
    "Mission state is determined by YACASI logic, not by the generative AI response.",
    "The learner may use English support without failing the mission.",
    "Assistance usage is recorded but does not block completion.",
  ],
  baseXp: 100,
  completionBonusXp: 25,
  assistancePolicy: {
    reduceXp: false,
    affectsMasteryEvidence: true,
    notes:
      "Assistance never removes earned XP in Alpha. It may reduce confidence in mastery evidence later.",
  },
};

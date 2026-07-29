import { MissionDefinition } from "./types";

export const mission004Spanish: MissionDefinition = {
  id: "004-es",
  title: "Find the Restroom",
  world: "Spanish World",
  location: "Café",
  level: "A1",
  estimatedMinutes: 4,
  description: "Ask where the restroom is, understand a short direction, and confirm the route.",
  objectives: [
    { id: "ask_location", label: "Ask where it is", description: "Use a location question.", required: true, xp: 35 },
    { id: "understand_direction", label: "Understand the direction", description: "Recognize the main location words.", required: true, xp: 35 },
    { id: "confirm_route", label: "Confirm the route", description: "Repeat the direction back.", required: true, xp: 30 },
  ],
  targetVocabulary: [
    { spanish: "¿Dónde está...?", english: "Where is...?", category: "location" },
    { spanish: "al fondo", english: "at the end", category: "direction" },
    { spanish: "pasillo", english: "hall", category: "place" },
    { spanish: "a la derecha", english: "on the right", category: "direction" },
    { spanish: "otra vez", english: "again", category: "clarification" },
  ],
  targetGrammar: [
    "Use “¿Dónde está...?” for a location question.",
    "Use short location phrases to repeat directions.",
  ],
  successRules: ["Ask for the restroom.", "Understand or clarify the direction.", "Confirm the route."],
  baseXp: 100,
  completionBonusXp: 25,
  assistancePolicy: {
    reduceXp: false,
    affectsMasteryEvidence: true,
    notes: "Clarification is valid communication and does not fail the mission.",
  },
};

export const mission004English: MissionDefinition = {
  id: "004-en",
  title: "Find the Restroom",
  world: "English World",
  location: "Café",
  level: "A1",
  estimatedMinutes: 4,
  description: "Ask where the restroom is, understand a short direction, and confirm the route.",
  objectives: [
    { id: "ask_location", label: "Ask where it is", description: "Use a location question.", required: true, xp: 35 },
    { id: "understand_direction", label: "Understand the direction", description: "Recognize the main location words.", required: true, xp: 35 },
    { id: "confirm_route", label: "Confirm the route", description: "Repeat the direction back.", required: true, xp: 30 },
  ],
  targetVocabulary: [
    { spanish: "Where is...?", english: "¿Dónde está...?", category: "location" },
    { spanish: "at the end", english: "al fondo", category: "direction" },
    { spanish: "hall", english: "pasillo", category: "place" },
    { spanish: "on the right", english: "a la derecha", category: "direction" },
    { spanish: "again", english: "otra vez", category: "clarification" },
  ],
  targetGrammar: [
    "Use “Where is...?” for a location question.",
    "Use short location phrases to repeat directions.",
  ],
  successRules: ["Ask for the restroom.", "Understand or clarify the direction.", "Confirm the route."],
  baseXp: 100,
  completionBonusXp: 25,
  assistancePolicy: {
    reduceXp: false,
    affectsMasteryEvidence: true,
    notes: "Clarification is valid communication and does not fail the mission.",
  },
};

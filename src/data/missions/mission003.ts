import { MissionDefinition } from "./types";

export const mission003Spanish: MissionDefinition = {
  id: "003-es",
  title: "Meet a Friend",
  world: "Spanish World",
  location: "Plaza",
  level: "A1",
  estimatedMinutes: 4,
  description:
    "Introduce yourself again in a new social context, share where you're from, and ask a reciprocal question.",
  objectives: [
    {
      id: "introduce_again",
      label: "Introduce yourself again",
      description: "Repeat your introduction successfully in a new context.",
      required: true,
      xp: 35,
    },
    {
      id: "share_origin",
      label: "Say where you're from",
      description: "Use a simple origin phrase.",
      required: true,
      xp: 35,
    },
    {
      id: "ask_back",
      label: "Ask a question back",
      description: "Keep the conversation two-sided.",
      required: true,
      xp: 30,
    },
  ],
  targetVocabulary: [
    { spanish: "soy de", english: "I'm from", category: "origin" },
    { spanish: "¿y tú?", english: "and you?", category: "social" },
    { spanish: "¿de dónde eres?", english: "where are you from?", category: "question" },
  ],
  targetGrammar: [
    "Use “soy de…” to state origin.",
    "Use a reciprocal question to keep a conversation going.",
  ],
  successRules: [
    "Repeat the introduction skill in a second context.",
    "State origin.",
    "Ask a reciprocal question.",
  ],
  baseXp: 100,
  completionBonusXp: 25,
  assistancePolicy: {
    reduceXp: false,
    affectsMasteryEvidence: true,
    notes: "Repeated independent success strengthens mastery evidence.",
  },
};

export const mission003English: MissionDefinition = {
  id: "003-en",
  title: "Meet a Friend",
  world: "English World",
  location: "Plaza",
  level: "A1",
  estimatedMinutes: 4,
  description:
    "Introduce yourself again in a new social context, share where you're from, and ask a reciprocal question.",
  objectives: [
    {
      id: "introduce_again",
      label: "Introduce yourself again",
      description: "Repeat your introduction successfully in a new context.",
      required: true,
      xp: 35,
    },
    {
      id: "share_origin",
      label: "Say where you're from",
      description: "Use a simple origin phrase.",
      required: true,
      xp: 35,
    },
    {
      id: "ask_back",
      label: "Ask a question back",
      description: "Keep the conversation two-sided.",
      required: true,
      xp: 30,
    },
  ],
  targetVocabulary: [
    { spanish: "I'm from", english: "soy de", category: "origin" },
    { spanish: "and you?", english: "¿y tú?", category: "social" },
    { spanish: "where are you from?", english: "¿de dónde eres?", category: "question" },
  ],
  targetGrammar: [
    "Use “I'm from…” to state origin.",
    "Use a reciprocal question to keep a conversation going.",
  ],
  successRules: [
    "Repeat the introduction skill in a second context.",
    "State origin.",
    "Ask a reciprocal question.",
  ],
  baseXp: 100,
  completionBonusXp: 25,
  assistancePolicy: {
    reduceXp: false,
    affectsMasteryEvidence: true,
    notes: "Repeated independent success strengthens mastery evidence.",
  },
};

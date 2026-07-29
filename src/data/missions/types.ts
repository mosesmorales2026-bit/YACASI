export type MissionObjective = {
  id: string;
  label: string;
  description: string;
  required: boolean;
  xp: number;
};

export type MissionVocabularyItem = {
  spanish: string;
  english: string;
  category: string;
};

export type MissionAssistanceType =
  | "hint"
  | "translate"
  | "repeat"
  | "slow";

export type MissionDefinition = {
  id: string;
  title: string;
  world: string;
  location: string;
  level: string;
  estimatedMinutes: number;
  description: string;
  objectives: MissionObjective[];
  targetVocabulary: MissionVocabularyItem[];
  targetGrammar: string[];
  successRules: string[];
  baseXp: number;
  completionBonusXp: number;
  assistancePolicy: {
    reduceXp: boolean;
    affectsMasteryEvidence: boolean;
    notes: string;
  };
};

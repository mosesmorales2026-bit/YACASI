import { SkillMastery } from "./mastery";
import { LearningObservation, LearningSkill } from "../learning/types";

export type AdaptiveSkillProfile = {
  skill: LearningSkill;
  successes: number;
  practiceSignals: number;
  independentSuccesses: number;
  assistedSuccesses: number;
  confidenceScore: number;
  status: "new" | "developing" | "strong";
  lastSeenAt?: string;
  nextPractice?: string;
};

export type LearnerProfile = {
  version: 1;
  totalXp: number;
  missionsCompleted: string[];
  observations: LearningObservation[];
  skills: AdaptiveSkillProfile[];
  updatedAt: string;
  mastery?: SkillMastery[];
};

export type AdaptiveRecommendation = {
  skill: LearningSkill;
  reason: string;
  priority: number;
  suggestedActivity: string;
};

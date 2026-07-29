export type LearningSkill =
  | "self_introduction" | "wellbeing_response" | "social_closing"
  | "listening_independence" | "natural_expression";

export type LearningObservation = {
  id: string;
  missionId: string;
  skill: LearningSkill;
  evidence: string;
  result: "success" | "needs_practice";
  confidence: "low" | "medium" | "high";
  assistanceUsed: boolean;
  recommendation?: string;
  createdAt: string;
};

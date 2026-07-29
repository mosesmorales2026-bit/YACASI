export type ReviewCorrection = {
  original: string;
  improved: string;
  explanation: string;
  category: "grammar" | "naturalness" | "vocabulary" | "pronunciation";
};

export type ConversationReview = {
  missionId: string;
  summary: string;
  strengths: string[];
  corrections: ReviewCorrection[];
  nextPractice: string[];
  assistanceInsight?: string;
};

export type SocialPersonality =
  | "outgoing"
  | "quiet"
  | "funny"
  | "formal"
  | "curious"
  | "busy"
  | "talkative"
  | "helpful";

export const socialPersonalityProfiles: Record<
  SocialPersonality,
  { responseStyle: string; followUpRate: number; patience: number }
> = {
  outgoing: { responseStyle: "warm_and_energetic", followUpRate: 0.9, patience: 0.8 },
  quiet: { responseStyle: "brief_and_reserved", followUpRate: 0.4, patience: 0.9 },
  funny: { responseStyle: "light_humor", followUpRate: 0.8, patience: 0.8 },
  formal: { responseStyle: "polite_and_structured", followUpRate: 0.6, patience: 0.9 },
  curious: { responseStyle: "question_driven", followUpRate: 1.0, patience: 0.9 },
  busy: { responseStyle: "brief_and_direct", followUpRate: 0.3, patience: 0.5 },
  talkative: { responseStyle: "detailed_and_expressive", followUpRate: 0.9, patience: 0.8 },
  helpful: { responseStyle: "supportive_and_clear", followUpRate: 0.7, patience: 1.0 },
};

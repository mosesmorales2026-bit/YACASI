export const coachingProfiles = {
  encouraging: {
    feedbackRatio: "two strengths before one correction",
    language:
      "warm, confidence-building, and specific",
    correctionIntensity: "light",
  },
  direct: {
    feedbackRatio:
      "correction first, then short explanation",
    language:
      "clear, concise, and performance-focused",
    correctionIntensity: "high",
  },
  balanced: {
    feedbackRatio:
      "one strength and one priority correction",
    language:
      "supportive, efficient, and practical",
    correctionIntensity: "medium",
  },
} as const;

import {
  AdaptiveRecommendation,
  DailyPracticePlan,
  LearnerGoal,
  LearnerPreference,
  SkillSignal,
} from "../domain/personalization";
import { identifyWeaknesses } from "./weaknessEngine";

export function generateDailyPracticePlan(input: {
  learnerId: string;
  date: string;
  goals: LearnerGoal[];
  preferences: LearnerPreference;
  signals: SkillSignal[];
  dueReviewIds: string[];
  availableMissionIds: string[];
}): DailyPracticePlan {
  const weaknesses = identifyWeaknesses(
    input.signals
  );

  const recommendations:
    AdaptiveRecommendation[] = [];

  for (const reviewId of input.dueReviewIds.slice(0, 2)) {
    recommendations.push({
      learnerId: input.learnerId,
      recommendationType: "review",
      referenceId: reviewId,
      rationale:
        "This item is due for spaced review.",
      priority: 100,
      estimatedMinutes: 4,
      generatedAt: new Date().toISOString(),
    });
  }

  if (weaknesses[0]) {
    recommendations.push({
      learnerId: input.learnerId,
      recommendationType:
        weaknesses[0].dimension ===
        "pronunciation"
          ? "pronunciation"
          : "conversation",
      referenceId: weaknesses[0].skillKey,
      rationale:
        `Practice targets a recurring ${weaknesses[0].dimension} weakness.`,
      priority: 90,
      estimatedMinutes: 6,
      generatedAt: new Date().toISOString(),
    });
  }

  if (input.availableMissionIds[0]) {
    recommendations.push({
      learnerId: input.learnerId,
      recommendationType: "mission",
      referenceId: input.availableMissionIds[0],
      rationale:
        "This mission advances the learner's active pathway.",
      priority: 80,
      estimatedMinutes: 8,
      generatedAt: new Date().toISOString(),
    });
  }

  const targetMinutes =
    input.preferences.preferredSessionMinutes;

  const selected: AdaptiveRecommendation[] =
    [];
  let usedMinutes = 0;

  for (const recommendation of recommendations) {
    if (
      usedMinutes +
        recommendation.estimatedMinutes <=
      targetMinutes
    ) {
      selected.push(recommendation);
      usedMinutes +=
        recommendation.estimatedMinutes;
    }
  }

  if (selected.length === 0) {
    selected.push({
      learnerId: input.learnerId,
      recommendationType: "rest",
      rationale:
        "No high-confidence practice recommendation is available today.",
      priority: 1,
      estimatedMinutes: 0,
      generatedAt: new Date().toISOString(),
    });
  }

  const focusDimensions = [
    ...new Set(
      weaknesses
        .slice(0, 3)
        .map((item) => item.dimension)
    ),
  ];

  return {
    learnerId: input.learnerId,
    date: input.date,
    targetMinutes,
    recommendations: selected,
    focusDimensions,
    explanation:
      focusDimensions.length > 0
        ? `Today's plan focuses on ${focusDimensions.join(
            ", "
          )} while keeping the session manageable.`
        : "Today's plan continues the active learning pathway.",
  };
}

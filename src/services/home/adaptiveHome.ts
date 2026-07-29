import { LearnerProfile } from "../learner/types";
import { recommendNextPractice } from "../learner/adaptiveProfile";

export type HomeSkillCard = {
  label: string;
  status: string;
  confidence: number;
};

export type AdaptiveHomeModel = {
  totalXp: number;
  missionsCompleted: number;
  overallProgress: number;
  headline: string;
  recommendationTitle: string;
  recommendationReason: string;
  skillCards: HomeSkillCard[];
};

function titleCase(value: string) {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function buildAdaptiveHomeModel(
  profile: LearnerProfile | null
): AdaptiveHomeModel {
  if (!profile) {
    return {
      totalXp: 0,
      missionsCompleted: 0,
      overallProgress: 0,
      headline: "Your journey starts here",
      recommendationTitle: "Complete your first conversation",
      recommendationReason:
        "YACASI will begin adapting after it sees how you communicate.",
      skillCards: [],
    };
  }

  const knownMastery = (profile.mastery ?? []).filter(
    (item) => item.level !== "unseen"
  );
  const knownSkills = profile.skills.filter((skill) => skill.status !== "new");

  const average =
    knownMastery.length > 0
      ? Math.round(
          knownMastery.reduce((sum, item) => sum + item.score, 0) /
            knownMastery.length
        )
      : knownSkills.length > 0
      ? Math.round(
          knownSkills.reduce(
            (sum, skill) => sum + skill.confidenceScore,
            0
          ) / knownSkills.length
        )
      : 0;

  const recommendation = recommendNextPractice(profile)[0];

  return {
    totalXp: profile.totalXp,
    missionsCompleted: profile.missionsCompleted.length,
    overallProgress: average,
    headline:
      profile.missionsCompleted.length > 0
        ? "Keep your momentum going"
        : "Your journey starts here",
    recommendationTitle: recommendation
      ? titleCase(recommendation.skill)
      : "Keep speaking",
    recommendationReason:
      recommendation?.suggestedActivity ??
      "Complete another conversation to strengthen your skills.",
    skillCards:
      (profile.mastery ?? []).length > 0
        ? (profile.mastery ?? [])
            .filter((item) => item.level !== "unseen")
            .slice(0, 4)
            .map((item) => ({
              label: titleCase(item.skill),
              status: item.level,
              confidence: item.score,
            }))
        : profile.skills
            .filter((skill) => skill.status !== "new")
            .sort((a, b) => b.confidenceScore - a.confidenceScore)
            .slice(0, 4)
            .map((skill) => ({
              label: titleCase(skill.skill),
              status: skill.status,
              confidence: skill.confidenceScore,
            })),
  };
}

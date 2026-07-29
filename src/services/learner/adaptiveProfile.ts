import { LearningObservation, LearningSkill } from "../learning/types";
import { calculateAllMastery } from "./mastery";
import {
  AdaptiveRecommendation,
  AdaptiveSkillProfile,
  LearnerProfile,
} from "./types";

const ALL_SKILLS: LearningSkill[] = [
  "self_introduction",
  "wellbeing_response",
  "social_closing",
  "listening_independence",
  "natural_expression",
];

export function createEmptyLearnerProfile(): LearnerProfile {
  return {
    version: 1,
    totalXp: 0,
    missionsCompleted: [],
    observations: [],
    skills: ALL_SKILLS.map((skill) => ({
      skill,
      successes: 0,
      practiceSignals: 0,
      independentSuccesses: 0,
      assistedSuccesses: 0,
      confidenceScore: 0,
      status: "new",
    })),
    updatedAt: new Date().toISOString(),
    mastery: [],
  };
}

function buildSkillProfile(
  skill: LearningSkill,
  observations: LearningObservation[]
): AdaptiveSkillProfile {
  const evidence = observations.filter((item) => item.skill === skill);
  const successes = evidence.filter((item) => item.result === "success").length;
  const practiceSignals = evidence.filter(
    (item) => item.result === "needs_practice"
  ).length;
  const independentSuccesses = evidence.filter(
    (item) => item.result === "success" && !item.assistanceUsed
  ).length;
  const assistedSuccesses = evidence.filter(
    (item) => item.result === "success" && item.assistanceUsed
  ).length;

  // Alpha score: independent success is strongest evidence.
  const raw =
    independentSuccesses * 25 +
    assistedSuccesses * 14 -
    practiceSignals * 10;

  const confidenceScore = Math.max(0, Math.min(100, raw));

  const status: AdaptiveSkillProfile["status"] =
    confidenceScore >= 60 && independentSuccesses >= 2
      ? "strong"
      : evidence.length > 0
      ? "developing"
      : "new";

  const latest = evidence[evidence.length - 1];

  return {
    skill,
    successes,
    practiceSignals,
    independentSuccesses,
    assistedSuccesses,
    confidenceScore,
    status,
    lastSeenAt: latest?.createdAt,
    nextPractice: [...evidence]
      .reverse()
      .find((item) => item.recommendation)?.recommendation,
  };
}

export function mergeMissionIntoProfile(
  current: LearnerProfile,
  missionId: string,
  earnedXp: number,
  newObservations: LearningObservation[]
): LearnerProfile {
  const observations = [...current.observations, ...newObservations];

  return {
    ...current,
    totalXp: current.totalXp + earnedXp,
    missionsCompleted: current.missionsCompleted.includes(missionId)
      ? current.missionsCompleted
      : [...current.missionsCompleted, missionId],
    observations,
    skills: ALL_SKILLS.map((skill) =>
      buildSkillProfile(skill, observations)
    ),
    mastery: calculateAllMastery(observations),
    updatedAt: new Date().toISOString(),
  };
}

export function recommendNextPractice(
  profile: LearnerProfile
): AdaptiveRecommendation[] {
  return profile.skills
    .filter((skill) => skill.status !== "strong")
    .map((skill) => {
      const priority =
        skill.practiceSignals * 20 +
        (100 - skill.confidenceScore) +
        (skill.status === "new" ? 15 : 0);

      return {
        skill: skill.skill,
        priority,
        reason:
          skill.status === "new"
            ? "YACASI does not have enough evidence for this skill yet."
            : skill.practiceSignals > 0
            ? "Recent mission evidence shows this skill needs more practice."
            : "The learner has some success, but not enough independent evidence yet.",
        suggestedActivity:
          skill.nextPractice ??
          `Practice ${skill.skill.replace(/_/g, " ")} in a short conversation.`,
      };
    })
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 3);
}

import { LearningObservation, LearningSkill } from "../learning/types";

export type MasteryLevel =
  | "unseen"
  | "emerging"
  | "developing"
  | "strong"
  | "verified";

export type SkillMastery = {
  skill: LearningSkill;
  level: MasteryLevel;
  score: number;
  evidenceCount: number;
  successfulContexts: number;
  independentSuccesses: number;
  assistedSuccesses: number;
  practiceSignals: number;
  rationale: string;
};

function uniqueMissionCount(
  observations: LearningObservation[],
  result: "success" | "needs_practice"
) {
  return new Set(
    observations
      .filter((item) => item.result === result)
      .map((item) => item.missionId)
  ).size;
}

export function calculateSkillMastery(
  skill: LearningSkill,
  observations: LearningObservation[]
): SkillMastery {
  const evidence = observations.filter((item) => item.skill === skill);

  if (evidence.length === 0) {
    return {
      skill,
      level: "unseen",
      score: 0,
      evidenceCount: 0,
      successfulContexts: 0,
      independentSuccesses: 0,
      assistedSuccesses: 0,
      practiceSignals: 0,
      rationale: "YACASI has not observed this skill yet.",
    };
  }

  const successes = evidence.filter((item) => item.result === "success");
  const independentSuccesses = successes.filter(
    (item) => !item.assistanceUsed
  ).length;
  const assistedSuccesses = successes.filter(
    (item) => item.assistanceUsed
  ).length;
  const practiceSignals = evidence.filter(
    (item) => item.result === "needs_practice"
  ).length;

  const successfulContexts = uniqueMissionCount(evidence, "success");

  // Cross-mission evidence carries more weight than repeating one mission.
  let score =
    independentSuccesses * 24 +
    assistedSuccesses * 12 +
    Math.max(0, successfulContexts - 1) * 18 -
    practiceSignals * 12;

  score = Math.max(0, Math.min(100, Math.round(score)));

  let level: MasteryLevel = "emerging";

  if (
    successfulContexts >= 3 &&
    independentSuccesses >= 4 &&
    practiceSignals === 0 &&
    score >= 85
  ) {
    level = "verified";
  } else if (
    successfulContexts >= 2 &&
    independentSuccesses >= 2 &&
    score >= 60
  ) {
    level = "strong";
  } else if (
    successes.length >= 2 ||
    successfulContexts >= 2 ||
    score >= 35
  ) {
    level = "developing";
  }

  const rationale =
    level === "verified"
      ? `Consistent independent success across ${successfulContexts} different mission contexts.`
      : level === "strong"
      ? `Successful independent performance across ${successfulContexts} different contexts.`
      : level === "developing"
      ? "YACASI has repeated evidence, but the skill is not yet consistently independent."
      : "YACASI has early evidence but needs more repetition in different situations.";

  return {
    skill,
    level,
    score,
    evidenceCount: evidence.length,
    successfulContexts,
    independentSuccesses,
    assistedSuccesses,
    practiceSignals,
    rationale,
  };
}

export function calculateAllMastery(
  observations: LearningObservation[]
): SkillMastery[] {
  const skills = Array.from(
    new Set(observations.map((item) => item.skill))
  );

  return skills
    .map((skill) => calculateSkillMastery(skill, observations))
    .sort((a, b) => b.score - a.score);
}

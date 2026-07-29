import { missionCatalog } from "../../data/missions/catalog";
import { ConversationReview } from "../review/types";
import { LearningObservation, LearningSkill } from "./types";

type AssistanceCounts = {
  hints: number;
  translations: number;
  repeats: number;
  slows: number;
};

function observationId(
  missionId: string,
  skill: string,
  index: number
) {
  return `obs-${missionId}-${skill}-${Date.now()}-${index}`;
}

export function createGenericLearningObservations(
  missionId: string,
  review: ConversationReview,
  assistance: AssistanceCounts
): LearningObservation[] {
  const mission = missionCatalog.find((item) => item.id === missionId);
  const createdAt = new Date().toISOString();

  const helpUsed =
    assistance.hints +
      assistance.translations +
      assistance.repeats +
      assistance.slows >
    0;

  const focus = (mission?.skillFocus ?? []) as LearningSkill[];
  const observations: LearningObservation[] = [];

  focus.forEach((skill, index) => {
    observations.push({
      id: observationId(missionId, skill, index),
      missionId,
      skill,
      evidence: `Completed ${mission?.title ?? "mission"} with ${skill.replace(
        /_/g,
        " "
      )} as a target skill.`,
      result: "success",
      confidence: helpUsed ? "medium" : "high",
      assistanceUsed: helpUsed,
      recommendation:
        review.nextPractice[index] ?? review.nextPractice[0],
      createdAt,
    });
  });

  review.corrections.forEach((correction, index) => {
    observations.push({
      id: observationId(missionId, "natural_expression", 100 + index),
      missionId,
      skill: "natural_expression",
      evidence: `Learner said “${correction.original}”; review suggested “${correction.improved}”.`,
      result: "needs_practice",
      confidence: "medium",
      assistanceUsed: false,
      recommendation: correction.explanation,
      createdAt,
    });
  });

  if (assistance.repeats > 0 || assistance.slows > 0) {
    observations.push({
      id: observationId(missionId, "listening_independence", 200),
      missionId,
      skill: "listening_independence",
      evidence: "Learner used Repeat or Slow during the mission.",
      result: "needs_practice",
      confidence: "medium",
      assistanceUsed: true,
      recommendation:
        "Repeat a short listening exchange without slowing it down.",
      createdAt,
    });
  }

  return observations;
}

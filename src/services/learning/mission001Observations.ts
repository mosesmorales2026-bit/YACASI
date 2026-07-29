import { ConversationReview } from "../review/types";
import { LearningObservation } from "./types";

type A = { hints:number; translations:number; repeats:number; slows:number };

export function createMission001Observations(review: ConversationReview, a: A): LearningObservation[] {
  const now = new Date().toISOString();
  const help = a.hints+a.translations+a.repeats+a.slows > 0;
  const rows: LearningObservation[] = [
    { id:`obs-intro-${Date.now()}`, missionId:"001", skill:"self_introduction",
      evidence:"Completed the introduction objective.", result:"success",
      confidence:help?"medium":"high", assistanceUsed:help,
      recommendation:"Introduce yourself again in a different conversation.", createdAt:now },
    { id:`obs-wellbeing-${Date.now()}`, missionId:"001", skill:"wellbeing_response",
      evidence:"Responded to Sofia's wellbeing question.", result:"success",
      confidence:(a.translations||a.hints)?"medium":"high",
      assistanceUsed:a.translations>0||a.hints>0,
      recommendation:"Practice several answers to ¿Cómo estás?", createdAt:now },
    { id:`obs-close-${Date.now()}`, missionId:"001", skill:"social_closing",
      evidence:"Closed the introduction appropriately.", result:"success",
      confidence:a.hints?"medium":"high", assistanceUsed:a.hints>0,
      recommendation:"Use Mucho gusto with another character.", createdAt:now },
  ];

  if (a.translations || a.repeats || a.slows) rows.push({
    id:`obs-listening-${Date.now()}`, missionId:"001", skill:"listening_independence",
    evidence:"Used translation/repeat/slow support.", result:"needs_practice",
    confidence:"medium", assistanceUsed:true,
    recommendation:"Repeat a short introduction without support.", createdAt:now
  });

  review.corrections.forEach((c,i)=>rows.push({
    id:`obs-natural-${Date.now()}-${i}`, missionId:"001", skill:"natural_expression",
    evidence:`Learner said “${c.original}”; suggested “${c.improved}”.`,
    result:"needs_practice", confidence:"medium", assistanceUsed:false,
    recommendation:c.explanation, createdAt:now
  }));

  return rows;
}

export type MissionCompletionPayload = {
  missionId: string;
  learning: "en" | "es";
  earnedXp: number;
  learnerName?: string;
  hints: number;
  translations: number;
  repeats: number;
  slows: number;
  transcript: string;
};

export function toRouteParams(
  payload: MissionCompletionPayload
): Record<string, string> {
  return {
    missionId: payload.missionId,
    learning: payload.learning,
    earnedXp: String(payload.earnedXp),
    learnerName: payload.learnerName ?? "",
    hints: String(payload.hints),
    translations: String(payload.translations),
    repeats: String(payload.repeats),
    slows: String(payload.slows),
    transcript: payload.transcript,
  };
}

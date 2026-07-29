import { sofia } from "../../data/characters";

export function getSofiaIntro(ability?: string): string {
  if (!ability) return sofia.introductionByAbility.few_words;

  return (
    sofia.introductionByAbility[ability] ??
    sofia.introductionByAbility.few_words
  );
}

export function getSofiaBehaviorSummary(personality?: string): string {
  switch (personality) {
    case "supportive":
      return "Warm and reassuring. Correct gently after the conversation.";
    case "casual":
      return "Relaxed and natural, like a friendly local.";
    case "coach":
      return "Motivating and direct. Push the learner to answer independently.";
    case "teacher":
      return "Clear and instructional. Explain patterns when useful.";
    case "immersion":
      return "Use Spanish first. Keep English help minimal unless requested.";
    default:
      return "Warm, natural, and adaptive.";
  }
}

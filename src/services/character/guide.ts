import {
  getCharacterForLearningLanguage,
} from "../../data/characters";

export function getGuideIntro(
  learning?: string,
  ability?: string
): string {
  const guide = getCharacterForLearningLanguage(learning);

  if (!ability) return guide.introductionByAbility.few_words;

  return (
    guide.introductionByAbility[ability] ??
    guide.introductionByAbility.few_words
  );
}

export function getGuideBehaviorSummary(personality?: string): string {
  switch (personality) {
    case "supportive":
      return "Warm and reassuring. Correct gently after the conversation.";
    case "casual":
      return "Relaxed and natural, like practicing with a friend.";
    case "coach":
      return "Motivating and direct. Push the learner to answer independently.";
    case "teacher":
      return "Clear and instructional. Explain patterns when useful.";
    case "immersion":
      return "Use the target language first. Keep native-language help minimal unless requested.";
    default:
      return "Warm, natural, and adaptive.";
  }
}

import { LearnerProfile } from "../../domain/product";
import { upsertLearnerProfile } from "../profile/profileRepository";
import { clearOnboardingDraft, OnboardingDraft } from "./onboardingDraft";

export async function completeOnboarding(
  userId: string,
  draft: OnboardingDraft
): Promise<LearnerProfile> {
  const profile = await upsertLearnerProfile({
    id: userId,
    displayName: draft.displayName,
    nativeLanguage: draft.nativeLanguage,
    learningLanguage: draft.learningLanguage,
    estimatedLevel: draft.estimatedLevel ?? "A1",
    currentMissionSequence: draft.startingMissionSequence ?? 1,
  });

  await clearOnboardingDraft();
  return profile;
}

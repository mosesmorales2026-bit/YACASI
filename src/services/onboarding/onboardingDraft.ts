import AsyncStorage from "@react-native-async-storage/async-storage";
import { CefrLevel, SupportedLanguage } from "../../domain/product";

const STORAGE_KEY = "yacasi:onboarding-draft:v1";

export interface OnboardingDraft {
  displayName: string;
  nativeLanguage: SupportedLanguage;
  learningLanguage: SupportedLanguage;
  estimatedLevel?: CefrLevel;
  startingMissionSequence?: number;
}

export async function saveOnboardingDraft(draft: OnboardingDraft): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
}

export async function loadOnboardingDraft(): Promise<OnboardingDraft | null> {
  const value = await AsyncStorage.getItem(STORAGE_KEY);
  return value ? JSON.parse(value) as OnboardingDraft : null;
}

export async function clearOnboardingDraft(): Promise<void> {
  await AsyncStorage.removeItem(STORAGE_KEY);
}

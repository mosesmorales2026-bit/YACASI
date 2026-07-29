import AsyncStorage from "@react-native-async-storage/async-storage";
import { LearnerProfile } from "./types";
import { createEmptyLearnerProfile } from "./adaptiveProfile";

const PROFILE_KEY = "yacasi:learner-profile:v1";

export async function loadLearnerProfile(): Promise<LearnerProfile> {
  try {
    const stored = await AsyncStorage.getItem(PROFILE_KEY);
    if (!stored) return createEmptyLearnerProfile();
    return JSON.parse(stored) as LearnerProfile;
  } catch {
    return createEmptyLearnerProfile();
  }
}

export async function saveLearnerProfile(profile: LearnerProfile) {
  await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export async function resetLearnerProfile() {
  await AsyncStorage.removeItem(PROFILE_KEY);
}

import { getLearnerProfile } from "../profile/profileRepository";
import { listMissionProgress } from "../progress/progressRepository";
import { listVocabularyMastery } from "../vocabulary/masteryRepository";
import { listLearningWeaknesses } from "../weakness/weaknessRepository";
import { buildWeaknessBasedActivities } from "./recommendationEngine";
import { createDailyPracticeSession, getDailyPracticeSession } from "./practiceRepository";

export async function getOrCreateDailyPractice(learnerId: string) {
  const today=new Date().toISOString().slice(0,10); const existing=await getDailyPracticeSession(learnerId,today); if(existing) return existing;
  const [profile,progress,vocabulary,weaknesses]=await Promise.all([getLearnerProfile(learnerId),listMissionProgress(learnerId),listVocabularyMastery(learnerId),listLearningWeaknesses(learnerId)]);
  if(!profile) throw new Error('Learner profile not found.');
  return createDailyPracticeSession({ learnerId, practiceDate:today, language:profile.learningLanguage, level:profile.estimatedLevel, activities:buildWeaknessBasedActivities(profile,weaknesses,progress,vocabulary) });
}

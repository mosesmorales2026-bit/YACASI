import { LearningWeakness, LearnerProfile, MissionProgress } from "../../domain/product";
import { DailyPracticeActivity } from "../../domain/dailyPractice";
import { VocabularyMasteryState } from "../vocabulary/masteryRepository";

function activity(id: string, type: DailyPracticeActivity["type"], title: string, weaknessKeys: string[], estimatedMinutes: number, xpReward: number, missionId?: string, vocabularyIds?: string[]): DailyPracticeActivity {
  return { id, type, title, weaknessKeys, estimatedMinutes, xpReward, missionId, vocabularyIds };
}

export function buildWeaknessBasedActivities(profile: LearnerProfile, weaknesses: LearningWeakness[], progress: MissionProgress[], vocabulary: VocabularyMasteryState[]): DailyPracticeActivity[] {
  const ranked=[...weaknesses].sort((a,b)=>b.severity-a.severity || b.evidenceCount-a.evidenceCount);
  const completed=progress.filter(p=>p.completed).sort((a,b)=>(b.lastCompletedAt??'').localeCompare(a.lastCompletedAt??''));
  const dueVocabulary=vocabulary.filter(v=>!v.nextReviewAt || new Date(v.nextReviewAt)<=new Date()).sort((a,b)=>a.masteryScore-b.masteryScore).slice(0,5);
  const activities: DailyPracticeActivity[]=[];
  if (completed[0]) activities.push(activity(`review-${completed[0].missionId}`, 'mission_review', 'Replay a recent mission with a new scenario', ranked.slice(0,2).map(w=>w.key), 4, 40, completed[0].missionId));
  if (dueVocabulary.length) activities.push(activity('vocabulary-due','vocabulary','Review vocabulary due today', ranked.filter(w=>w.category==='vocabulary').slice(0,3).map(w=>w.key),3,30,undefined,dueVocabulary.map(v=>v.vocabularyId)));
  const grammar=ranked.find(w=>w.category==='grammar' || w.category==='naturalness');
  if (grammar) activities.push(activity(`grammar-${grammar.key}`,'grammar',`Practice: ${grammar.key}`,[grammar.key],3,35));
  const fluency=ranked.find(w=>w.category==='fluency' || w.category==='pronunciation');
  if (fluency) activities.push(activity(`fluency-${fluency.key}`, fluency.category==='pronunciation'?'pronunciation':'fluency', `Speaking practice: ${fluency.key}`,[fluency.key],3,40));
  if (!activities.length) activities.push(activity('daily-balanced','fluency','Complete a balanced conversation warm-up',[],8,60,String(profile.currentMissionSequence).padStart(3,'0')));
  return activities.slice(0,4);
}

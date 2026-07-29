import { CefrLevel, LearningWeakness, SupportedLanguage } from "../../domain/product";
export interface DailyPracticeRequest { learnerId: string; learningLanguage: SupportedLanguage; level: CefrLevel; completedMissionIds: string[]; weaknesses: LearningWeakness[]; seed: string; }
export interface DailyPracticePlan { reviewCategories: string[]; targetMissionIds: string[]; promptVariables: Record<string, string | number>; estimatedMinutes: number; }
function stableIndex(seed: string, size: number): number { let v=0; for (const c of seed) v=(v*31+c.charCodeAt(0))>>>0; return size ? v%size : 0; }
export function generateDailyPractice(r: DailyPracticeRequest): DailyPracticePlan {
  const ordered=[...r.weaknesses].sort((a,b)=>b.severity-a.severity||b.evidenceCount-a.evidenceCount);
  const candidates=r.completedMissionIds.slice(-15);
  const targets=candidates.length ? [candidates[stableIndex(r.seed,candidates.length)], candidates[stableIndex(r.seed+"-review",candidates.length)]].filter((id,i,a)=>a.indexOf(id)===i) : [];
  return { reviewCategories: ordered.slice(0,3).map(x=>x.category), targetMissionIds: targets, promptVariables: { city:["Denver","New York","San Juan","Chicago"][stableIndex(r.seed+"-city",4)], difficulty:r.level, requiredFollowUps:r.level==="A1"?1:r.level==="A2"?2:3 }, estimatedMinutes:10 };
}

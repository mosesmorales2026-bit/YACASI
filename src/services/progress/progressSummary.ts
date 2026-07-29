import { MissionProgress } from "../../domain/product";
export interface ProgressSummary { completedMissions:number; totalXp:number; averageScore:number; completionPercent:number; }
export function summarizeProgress(rows: MissionProgress[], totalMissionCount=70): ProgressSummary {
  const completed=rows.filter(r=>r.completed);
  return { completedMissions:completed.length, totalXp:completed.reduce((s,r)=>s+r.xpEarned,0), averageScore:completed.length?Math.round(completed.reduce((s,r)=>s+r.score,0)/completed.length):0, completionPercent:Math.round(completed.length/totalMissionCount*100) };
}

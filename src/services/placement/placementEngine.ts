import { CefrLevel } from "../../domain/product";
export interface PlacementEvidence { comprehension: number; grammar: number; vocabulary: number; fluency: number; taskCompletion: number; }
export interface PlacementResult { level: CefrLevel; score: number; startingMissionSequence: number; explanation: string; }
export function calculatePlacement(e: PlacementEvidence): PlacementResult {
  const score = Math.round(e.comprehension*.25 + e.grammar*.20 + e.vocabulary*.20 + e.fluency*.20 + e.taskCompletion*.15);
  if (score >= 85) return { level: "B2", score, startingMissionSequence: 61, explanation: "Ready for complex and advanced conversations." };
  if (score >= 70) return { level: "B1", score, startingMissionSequence: 41, explanation: "Ready for independent everyday conversations." };
  if (score >= 50) return { level: "A2", score, startingMissionSequence: 21, explanation: "Ready for routine situations with structured support." };
  return { level: "A1", score, startingMissionSequence: 1, explanation: "Start with foundational survival conversations." };
}

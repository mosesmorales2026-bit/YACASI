import { CefrLevel, SupportedLanguage } from "./product";

export type PracticeActivityType = "mission_review" | "vocabulary" | "grammar" | "fluency" | "pronunciation";

export interface WeaknessSignal {
  category: "grammar" | "pronunciation" | "vocabulary" | "listening" | "fluency" | "formality" | "naturalness";
  key: string;
  severity: number;
  evidenceCount: number;
  sourceMissionId?: string;
}

export interface DailyPracticeActivity {
  id: string;
  type: PracticeActivityType;
  title: string;
  missionId?: string;
  vocabularyIds?: string[];
  weaknessKeys: string[];
  estimatedMinutes: number;
  xpReward: number;
}

export interface DailyPracticeSession {
  id: string;
  learnerId: string;
  practiceDate: string;
  language: SupportedLanguage;
  level: CefrLevel;
  activities: DailyPracticeActivity[];
  status: "planned" | "in_progress" | "completed";
  completedActivityIds: string[];
  totalXpEarned: number;
  createdAt: string;
  completedAt?: string;
}

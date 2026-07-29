import { CefrLevel, SupportedLanguage } from "../../domain/product";
export interface VocabularyEntry { id: string; language: SupportedLanguage; term: string; translation: string; definition: string; pronunciation?: string; cefrLevel: CefrLevel; missionIds: string[]; example: string; tags: string[]; }
export interface VocabularyMastery { learnerId: string; vocabularyId: string; exposureCount: number; correctRecallCount: number; lastReviewedAt?: string; nextReviewAt?: string; masteryScore: number; }

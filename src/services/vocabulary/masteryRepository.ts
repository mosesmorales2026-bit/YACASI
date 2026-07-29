import { VocabularyMastery } from "./types";
import { supabase } from "../supabase/client";

interface VocabularyMasteryRow {
  learner_id: string;
  vocabulary_id: string;
  exposure_count: number;
  correct_recall_count: number;
  mastery_score: number;
  last_reviewed_at: string | null;
  next_review_at: string | null;
  interval_days: number;
  ease_factor: number;
  repetitions: number;
}

export interface VocabularyMasteryState extends VocabularyMastery {
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
}

function mapRow(row: VocabularyMasteryRow): VocabularyMasteryState {
  return {
    learnerId: row.learner_id,
    vocabularyId: row.vocabulary_id,
    exposureCount: row.exposure_count,
    correctRecallCount: row.correct_recall_count,
    masteryScore: Number(row.mastery_score),
    lastReviewedAt: row.last_reviewed_at ?? undefined,
    nextReviewAt: row.next_review_at ?? undefined,
    intervalDays: row.interval_days,
    easeFactor: Number(row.ease_factor),
    repetitions: row.repetitions,
  };
}

export async function getVocabularyMastery(
  learnerId: string,
  vocabularyId: string
): Promise<VocabularyMasteryState | null> {
  const { data, error } = await supabase
    .from("vocabulary_mastery")
    .select("*")
    .eq("learner_id", learnerId)
    .eq("vocabulary_id", vocabularyId)
    .maybeSingle<VocabularyMasteryRow>();

  if (error) throw error;
  return data ? mapRow(data) : null;
}

export async function listVocabularyMastery(
  learnerId: string
): Promise<VocabularyMasteryState[]> {
  const { data, error } = await supabase
    .from("vocabulary_mastery")
    .select("*")
    .eq("learner_id", learnerId);

  if (error) throw error;
  return (data as VocabularyMasteryRow[]).map(mapRow);
}

export async function saveVocabularyMastery(
  state: VocabularyMasteryState
): Promise<VocabularyMasteryState> {
  const { data, error } = await supabase
    .from("vocabulary_mastery")
    .upsert(
      {
        learner_id: state.learnerId,
        vocabulary_id: state.vocabularyId,
        exposure_count: state.exposureCount,
        correct_recall_count: state.correctRecallCount,
        mastery_score: state.masteryScore,
        last_reviewed_at: state.lastReviewedAt ?? null,
        next_review_at: state.nextReviewAt ?? null,
        interval_days: state.intervalDays,
        ease_factor: state.easeFactor,
        repetitions: state.repetitions,
      },
      { onConflict: "learner_id,vocabulary_id" }
    )
    .select("*")
    .single<VocabularyMasteryRow>();

  if (error) throw error;
  return mapRow(data);
}

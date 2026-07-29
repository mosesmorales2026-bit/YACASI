import { RecallRating, scheduleNextReview } from "./spacedRepetition";
import {
  VocabularyMasteryState,
  saveVocabularyMastery,
} from "./masteryRepository";

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setUTCDate(result.getUTCDate() + days);
  return result;
}

export async function recordVocabularyReview(
  learnerId: string,
  vocabularyId: string,
  existing: VocabularyMasteryState | null,
  rating: RecallRating,
  reviewedAt = new Date()
): Promise<VocabularyMasteryState> {
  const schedule = scheduleNextReview(
    {
      intervalDays: existing?.intervalDays ?? 0,
      easeFactor: existing?.easeFactor ?? 2.5,
      repetitions: existing?.repetitions ?? 0,
    },
    rating
  );

  const exposureCount = (existing?.exposureCount ?? 0) + 1;
  const correctRecallCount =
    (existing?.correctRecallCount ?? 0) + (rating >= 3 ? 1 : 0);
  const masteryScore = Math.round(
    (correctRecallCount / exposureCount) * 100
  );

  return saveVocabularyMastery({
    learnerId,
    vocabularyId,
    exposureCount,
    correctRecallCount,
    masteryScore,
    lastReviewedAt: reviewedAt.toISOString(),
    nextReviewAt: addDays(reviewedAt, schedule.intervalDays).toISOString(),
    intervalDays: schedule.intervalDays,
    easeFactor: schedule.easeFactor,
    repetitions: schedule.repetitions,
  });
}

import { VocabularyEntry } from "./types";
import { listVocabularyEntries } from "./dictionaryRepository";
import { VocabularyMasteryState } from "./masteryRepository";

export interface VocabularyReviewItem {
  entry: VocabularyEntry;
  mastery: VocabularyMasteryState | null;
  priority: number;
}

function timestamp(value?: string): number {
  return value ? new Date(value).getTime() : 0;
}

export function buildVocabularyReviewQueue(
  language: "en" | "es",
  masteryRows: VocabularyMasteryState[],
  now = new Date()
): VocabularyReviewItem[] {
  const masteryById = new Map(
    masteryRows.map((row) => [row.vocabularyId, row])
  );
  const nowMs = now.getTime();

  return listVocabularyEntries(language)
    .map((entry) => {
      const mastery = masteryById.get(entry.id) ?? null;
      const overdueDays = mastery?.nextReviewAt
        ? Math.max(0, Math.floor((nowMs - timestamp(mastery.nextReviewAt)) / 86400000))
        : 30;

      const lowMasteryBonus = mastery ? Math.max(0, 100 - mastery.masteryScore) : 100;
      const unseenBonus = mastery ? 0 : 75;
      const priority = overdueDays * 10 + lowMasteryBonus + unseenBonus;

      return { entry, mastery, priority };
    })
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 20);
}

import { VocabularyEntry } from "./types";
import { listVocabularyEntries } from "./dictionaryRepository";

export function getMissionVocabulary(
  missionId: string,
  language: "en" | "es"
): VocabularyEntry[] {
  return listVocabularyEntries(language)
    .filter((entry) => entry.missionIds.includes(missionId))
    .slice(0, 20);
}

export function getVocabularyByTags(
  tags: string[],
  language: "en" | "es"
): VocabularyEntry[] {
  const desired = new Set(tags.map((tag) => tag.toLocaleLowerCase()));

  return listVocabularyEntries(language)
    .filter((entry) =>
      entry.tags.some((tag) => desired.has(tag.toLocaleLowerCase()))
    )
    .slice(0, 30);
}

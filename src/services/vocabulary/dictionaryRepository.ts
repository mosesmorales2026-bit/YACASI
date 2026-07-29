import dictionary from "../../data/vocabulary/masterDictionary.json";
import { VocabularyEntry } from "./types";

const entries = dictionary as VocabularyEntry[];

export function listVocabularyEntries(
  language?: "en" | "es"
): VocabularyEntry[] {
  return language
    ? entries.filter((entry) => entry.language === language)
    : entries;
}

export function getVocabularyEntry(
  id: string
): VocabularyEntry | null {
  return entries.find((entry) => entry.id === id) ?? null;
}

export function searchVocabulary(
  query: string,
  language?: "en" | "es"
): VocabularyEntry[] {
  const normalized = query.trim().toLocaleLowerCase();
  if (!normalized) return listVocabularyEntries(language);

  return listVocabularyEntries(language)
    .filter((entry) => {
      const haystack = [
        entry.term,
        entry.translation,
        entry.definition,
        entry.example,
        ...entry.tags,
      ]
        .join(" ")
        .toLocaleLowerCase();

      return haystack.includes(normalized);
    })
    .slice(0, 50);
}

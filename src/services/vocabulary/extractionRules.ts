export const vocabularyStopWords = {
  en: new Set([
    "a","an","and","are","as","at","be","because","but","by","can","do","for",
    "from","have","how","i","if","in","is","it","my","need","of","on","or","that",
    "the","this","to","we","what","when","which","with","you","your"
  ]),
  es: new Set([
    "a","al","como","con","de","del","el","en","es","esta","este","la","las","lo",
    "los","mi","necesito","o","para","por","que","se","si","su","un","una","y","yo"
  ]),
};

export function normalizeVocabularyToken(value: string): string {
  return value
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9áéíóúüñ'-]/gi, "")
    .trim();
}

export function isVocabularyCandidate(
  token: string,
  language: "en" | "es"
): boolean {
  const normalized = normalizeVocabularyToken(token);
  return (
    normalized.length >= 3 &&
    !vocabularyStopWords[language].has(normalized) &&
    !/^\d+$/.test(normalized)
  );
}

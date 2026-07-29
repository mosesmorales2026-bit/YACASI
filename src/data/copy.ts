import { SupportedLanguageCode } from "./languageConfig";

export function nativeCopy(
  native: SupportedLanguageCode,
  english: string,
  spanish: string
) {
  return native === "es" ? spanish : english;
}

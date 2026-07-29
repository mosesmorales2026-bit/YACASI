export type SupportedLanguageCode = "en" | "es";

export type LearningDirection = {
  native: SupportedLanguageCode;
  learning: SupportedLanguageCode;
};

export type LanguageConfig = {
  code: SupportedLanguageCode;
  name: string;
  nativeName: string;
  emoji: string;
  worldName: string;
  defaultVoiceLocale: string;
  transcriptionLanguage: string;
};

export const languageConfigs: Record<SupportedLanguageCode, LanguageConfig> = {
  en: {
    code: "en",
    name: "English",
    nativeName: "English",
    emoji: "🇺🇸",
    worldName: "English World",
    defaultVoiceLocale: "en-US",
    transcriptionLanguage: "en",
  },
  es: {
    code: "es",
    name: "Spanish",
    nativeName: "Español",
    emoji: "🇪🇸",
    worldName: "Spanish World",
    defaultVoiceLocale: "es-MX",
    transcriptionLanguage: "es",
  },
};

export const supportedLearningDirections: LearningDirection[] = [
  { native: "en", learning: "es" },
  { native: "es", learning: "en" },
];

export function isSupportedLearningDirection(
  native?: string,
  learning?: string
): boolean {
  return supportedLearningDirections.some(
    (pair) => pair.native === native && pair.learning === learning
  );
}

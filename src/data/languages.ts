export type LanguageOption = {
  code: string;
  name: string;
  nativeName: string;
  emoji: string;
  enabledAsNative: boolean;
  enabledAsLearning: boolean;
};

export const languages: LanguageOption[] = [
  {
    code: "es",
    name: "Spanish",
    nativeName: "Español",
    emoji: "🇪🇸",
    enabledAsNative: true,
    enabledAsLearning: true,
  },
  {
    code: "en",
    name: "English",
    nativeName: "English",
    emoji: "🇺🇸",
    enabledAsNative: true,
    enabledAsLearning: true,
  },
  {
    code: "fr",
    name: "French",
    nativeName: "Français",
    emoji: "🇫🇷",
    enabledAsNative: false,
    enabledAsLearning: false,
  },
  {
    code: "it",
    name: "Italian",
    nativeName: "Italiano",
    emoji: "🇮🇹",
    enabledAsNative: false,
    enabledAsLearning: false,
  },
  {
    code: "pt",
    name: "Portuguese",
    nativeName: "Português",
    emoji: "🇧🇷",
    enabledAsNative: false,
    enabledAsLearning: false,
  },
  {
    code: "de",
    name: "German",
    nativeName: "Deutsch",
    emoji: "🇩🇪",
    enabledAsNative: false,
    enabledAsLearning: false,
  },
  {
    code: "ja",
    name: "Japanese",
    nativeName: "日本語",
    emoji: "🇯🇵",
    enabledAsNative: false,
    enabledAsLearning: false,
  },
  {
    code: "ko",
    name: "Korean",
    nativeName: "한국어",
    emoji: "🇰🇷",
    enabledAsNative: false,
    enabledAsLearning: false,
  },
  {
    code: "zh",
    name: "Mandarin",
    nativeName: "中文",
    emoji: "🇨🇳",
    enabledAsNative: false,
    enabledAsLearning: false,
  },
  {
    code: "ar",
    name: "Arabic",
    nativeName: "العربية",
    emoji: "🇸🇦",
    enabledAsNative: false,
    enabledAsLearning: false,
  },
];

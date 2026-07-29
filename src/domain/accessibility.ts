export interface AccessibilityPreferences {
  learnerId: string;
  textScale: number;
  reduceMotion: boolean;
  highContrast: boolean;
  screenReaderHints: boolean;
  preferredLocale: "en" | "es";
  updatedAt?: string;
}

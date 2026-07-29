import * as Localization from "expo-localization";
import {
  SupportedLocale,
  translations,
} from "./translations";

let activeLocale: SupportedLocale = "en";

export function detectSupportedLocale(): SupportedLocale {
  const locale = Localization.getLocales()[0]?.languageCode;
  return locale === "es" ? "es" : "en";
}

export function setActiveLocale(
  locale: SupportedLocale
): void {
  activeLocale = locale;
}

export function getActiveLocale(): SupportedLocale {
  return activeLocale;
}

export function initializeLocale(): SupportedLocale {
  const locale = detectSupportedLocale();
  setActiveLocale(locale);
  return locale;
}

export function t(
  key: string,
  locale: SupportedLocale = activeLocale
): string {
  const parts = key.split(".");
  let current: any = translations[locale];

  for (const part of parts) {
    current = current?.[part];
  }

  if (typeof current === "string") return current;

  let fallback: any = translations.en;
  for (const part of parts) {
    fallback = fallback?.[part];
  }

  return typeof fallback === "string"
    ? fallback
    : key;
}

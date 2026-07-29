export type SupportedLocale = "en" | "es";

export const translations = {
  en: {
    common: {
      continue: "Continue",
      cancel: "Cancel",
      save: "Save",
      loading: "Loading",
      retry: "Try again",
      close: "Close",
      back: "Back",
    },
    accessibility: {
      increaseText: "Increase text size",
      decreaseText: "Decrease text size",
      reduceMotion: "Reduce motion",
      highContrast: "High contrast",
      screenReaderHints: "Screen reader hints",
    },
    settings: {
      accessibilityTitle: "Accessibility",
      languageTitle: "Language",
      preferredLanguage: "Preferred language",
    },
  },
  es: {
    common: {
      continue: "Continuar",
      cancel: "Cancelar",
      save: "Guardar",
      loading: "Cargando",
      retry: "Intentar de nuevo",
      close: "Cerrar",
      back: "Atrás",
    },
    accessibility: {
      increaseText: "Aumentar el tamaño del texto",
      decreaseText: "Reducir el tamaño del texto",
      reduceMotion: "Reducir movimiento",
      highContrast: "Alto contraste",
      screenReaderHints: "Indicaciones para lector de pantalla",
    },
    settings: {
      accessibilityTitle: "Accesibilidad",
      languageTitle: "Idioma",
      preferredLanguage: "Idioma preferido",
    },
  },
} as const;

export interface FaqItem {
  id: string;
  category:
    | "account"
    | "learning"
    | "billing"
    | "offline"
    | "privacy";
  question: {
    en: string;
    es: string;
  };
  answer: {
    en: string;
    es: string;
  };
}

export const supportFaq: FaqItem[] = [
  {
    id: "reset-progress",
    category: "account",
    question: {
      en: "Can I reset my progress?",
      es: "¿Puedo reiniciar mi progreso?",
    },
    answer: {
      en: "Progress reset is not available in Alpha. Contact support if your course path is incorrect.",
      es: "El reinicio del progreso no está disponible en Alpha. Comuníquese con soporte si su ruta del curso es incorrecta.",
    },
  },
  {
    id: "offline-learning",
    category: "offline",
    question: {
      en: "Can I practice without internet?",
      es: "¿Puedo practicar sin internet?",
    },
    answer: {
      en: "Downloaded missions remain available offline. Progress is queued and synchronized when connectivity returns.",
      es: "Las misiones descargadas siguen disponibles sin conexión. El progreso se guarda y se sincroniza cuando regresa la conexión.",
    },
  },
  {
    id: "subscription-restore",
    category: "billing",
    question: {
      en: "How do I restore a subscription?",
      es: "¿Cómo restauro una suscripción?",
    },
    answer: {
      en: "Open Subscription Settings and select Restore Purchase using the same store account used for the original subscription.",
      es: "Abra la configuración de suscripción y seleccione Restaurar compra usando la misma cuenta de la tienda.",
    },
  },
  {
    id: "speech-data",
    category: "privacy",
    question: {
      en: "Does analytics store my speech?",
      es: "¿Los análisis guardan mi voz?",
    },
    answer: {
      en: "Raw speech and conversation text are not included in the analytics event stream.",
      es: "La voz y el texto de las conversaciones no se incluyen en los eventos de análisis.",
    },
  },
];

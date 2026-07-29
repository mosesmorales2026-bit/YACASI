export type ConversationMessage = {
  id: string;
  role: "sofia" | "learner" | "system";
  text: string;
};

export type Mission001State = {
  step: number;
  learnerName?: string;
  completed: boolean;
  completedObjectiveIds?: string[];
};

function normalize(input: string) {
  return input.trim().toLowerCase();
}

function extractName(input: string): string | undefined {
  const trimmed = input.trim();

  const patterns = [
    /me llamo\s+([A-Za-zÀ-ÿ' -]+)/i,
    /mi nombre es\s+([A-Za-zÀ-ÿ' -]+)/i,
    /soy\s+([A-Za-zÀ-ÿ' -]+)/i,
    /my name is\s+([A-Za-zÀ-ÿ' -]+)/i,
    /i am\s+([A-Za-zÀ-ÿ' -]+)/i,
    /i'm\s+([A-Za-zÀ-ÿ' -]+)/i,
  ];

  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match?.[1]) return match[1].trim().split(/\s+/).slice(0, 3).join(" ");
  }

  if (trimmed.split(/\s+/).length <= 3 && /^[A-Za-zÀ-ÿ' -]+$/.test(trimmed)) {
    return trimmed;
  }

  return undefined;
}

export function getOpeningMessage(ability?: string): string {
  switch (ability) {
    case "beginner":
      return "¡Hola! Soy Sofia. I'm Sofia. ¿Cómo te llamas?";
    case "few_words":
      return "¡Hola! Soy Sofia. ¿Cómo te llamas?";
    case "basic_conversation":
      return "¡Hola! Soy Sofia. ¿Cómo estás? ¿Cómo te llamas?";
    case "intermediate":
      return "¡Hola! Qué bueno conocerte. Cuéntame, ¿cómo te llamas?";
    case "advanced":
      return "¡Hola! Por fin nos conocemos. Cuéntame un poco de ti. ¿Cómo te llamas?";
    default:
      return "¡Hola! Soy Sofia. ¿Cómo te llamas?";
  }
}

export function respondToMission001(
  input: string,
  state: Mission001State
): { reply: string; nextState: Mission001State } {
  const text = normalize(input);

  if (!text) {
    return {
      reply: "No te escuché bien. Try again and tell me your name.",
      nextState: state,
    };
  }

  if (state.step === 0) {
    const learnerName = extractName(input);

    if (!learnerName) {
      return {
        reply:
          "Casi. You can say: “Me llamo…” and then your name. ¿Cómo te llamas?",
        nextState: state,
      };
    }

    return {
      reply: `¡Mucho gusto, ${learnerName}! ¿Cómo estás hoy?`,
      nextState: {
        step: 1,
        learnerName,
        completed: false,
      },
    };
  }

  if (state.step === 1) {
    const positive =
      text.includes("bien") ||
      text.includes("good") ||
      text.includes("muy bien") ||
      text.includes("genial") ||
      text.includes("feliz");

    const negative =
      text.includes("mal") ||
      text.includes("bad") ||
      text.includes("cansado") ||
      text.includes("cansada") ||
      text.includes("tired");

    let reaction = "¡Bien! Gracias por decírmelo.";

    if (positive) reaction = "¡Qué bueno! Me alegra.";
    if (negative) reaction = "Entiendo. Espero que tu día mejore.";

    return {
      reply: `${reaction} Una última cosa: di “Mucho gusto” para cerrar nuestra presentación.`,
      nextState: {
        ...state,
        step: 2,
      },
    };
  }

  if (state.step === 2) {
    const success =
      text.includes("mucho gusto") ||
      text.includes("nice to meet") ||
      text.includes("encantado") ||
      text.includes("encantada");

    if (!success) {
      return {
        reply:
          "Ya casi. Try saying “Mucho gusto.” That means “Nice to meet you.”",
        nextState: state,
      };
    }

    return {
      reply: `¡Perfecto${state.learnerName ? `, ${state.learnerName}` : ""}! Mucho gusto. Nos vemos pronto en el Café.`,
      nextState: {
        ...state,
        step: 3,
        completed: true,
      },
    };
  }

  return {
    reply: "¡Muy bien! Mission complete.",
    nextState: {
      ...state,
      completed: true,
    },
  };
}

export function getOpeningMessageForLanguage(
  learning?: string,
  ability?: string
): string {
  if (learning === "en") {
    switch (ability) {
      case "beginner":
        return "Hi! I'm Alex. Soy Alex. What's your name?";
      case "few_words":
        return "Hi! I'm Alex. What's your name?";
      case "basic_conversation":
        return "Hi! How are you? What's your name?";
      case "intermediate":
        return "Hey! Nice to meet you. What's your name?";
      case "advanced":
        return "Hey! Great to meet you. Tell me a little about yourself. What's your name?";
      default:
        return "Hi! I'm Alex. What's your name?";
    }
  }

  return getOpeningMessage(ability);
}

export function respondToMission001ForLanguage(
  input: string,
  state: Mission001State,
  learning?: string
): { reply: string; nextState: Mission001State } {
  if (learning !== "en") {
    return respondToMission001(input, state);
  }

  const text = normalize(input);
  if (!text) {
    return { reply: "I didn't catch that. Try again and tell me your name.", nextState: state };
  }

  if (state.step === 0) {
    const learnerName = extractName(input);
    if (!learnerName) {
      return {
        reply: "Almost there. You can say: “My name is…” and then your name. What's your name?",
        nextState: state,
      };
    }

    return {
      reply: `Nice to meet you, ${learnerName}! How are you today?`,
      nextState: {
        step: 1,
        learnerName,
        completed: false,
        completedObjectiveIds: Array.from(
          new Set([...(state.completedObjectiveIds ?? []), "greet", "name"])
        ),
      },
    };
  }

  if (state.step === 1) {
    return {
      reply: "Thanks for telling me. One last thing: say “Nice to meet you” to close our introduction.",
      nextState: {
        ...state,
        step: 2,
        completedObjectiveIds: Array.from(
          new Set([...(state.completedObjectiveIds ?? []), "wellbeing"])
        ),
      },
    };
  }

  if (state.step === 2) {
    const success =
      text.includes("nice to meet you") ||
      text.includes("pleasure to meet you") ||
      text.includes("good to meet you");

    if (!success) {
      return {
        reply: "Almost there. Try saying “Nice to meet you.”",
        nextState: state,
      };
    }

    return {
      reply: `Perfect${state.learnerName ? `, ${state.learnerName}` : ""}! Nice to meet you too. See you soon.`,
      nextState: {
        ...state,
        step: 3,
        completed: true,
        completedObjectiveIds: Array.from(
          new Set([...(state.completedObjectiveIds ?? []), "close"])
        ),
      },
    };
  }

  return { reply: "Great job! Mission complete.", nextState: { ...state, completed: true } };
}

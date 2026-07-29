export type Mission002Step = 0 | 1 | 2 | 3 | 4;

export type Mission002State = {
  step: Mission002Step;
  completed: boolean;
  drink?: string;
  size?: string;
  completedObjectiveIds: string[];
};

export type Mission002Result = {
  reply: string;
  nextState: Mission002State;
};

export function createMission002State(): Mission002State {
  return {
    step: 0,
    completed: false,
    completedObjectiveIds: [],
  };
}

function normalize(value: string) {
  return value.trim().toLowerCase();
}

function addObjective(state: Mission002State, id: string) {
  return Array.from(new Set([...state.completedObjectiveIds, id]));
}

function detectDrink(text: string, language: "en" | "es") {
  const t = normalize(text);
  const options =
    language === "es"
      ? ["café", "cafe", "latte", "té", "te", "agua", "chocolate"]
      : ["coffee", "latte", "tea", "water", "hot chocolate"];

  return options.find((item) => t.includes(item));
}

function detectSize(text: string, language: "en" | "es") {
  const t = normalize(text);
  const sizes =
    language === "es"
      ? ["pequeño", "pequeno", "mediano", "grande"]
      : ["small", "medium", "large"];

  return sizes.find((item) => t.includes(item));
}

function hasPoliteOrder(text: string, language: "en" | "es") {
  const t = normalize(text);
  return language === "es"
    ? t.includes("quiero") ||
        t.includes("quisiera") ||
        t.includes("me gustaría") ||
        t.includes("me gustaria") ||
        t.includes("por favor")
    : t.includes("i want") ||
        t.includes("i'd like") ||
        t.includes("i would like") ||
        t.includes("please") ||
        t.includes("can i have");
}

function hasPaymentResponse(text: string, language: "en" | "es") {
  const t = normalize(text);
  return language === "es"
    ? t.includes("tarjeta") ||
        t.includes("efectivo") ||
        t.includes("pagar") ||
        t.includes("apple pay")
    : t.includes("card") ||
        t.includes("cash") ||
        t.includes("pay") ||
        t.includes("apple pay");
}

export function getMission002Opening(language: "en" | "es") {
  return language === "es"
    ? "¡Hola! Bienvenido. ¿Qué te gustaría tomar?"
    : "Hi! Welcome. What would you like to drink?";
}

export function respondToMission002(
  input: string,
  state: Mission002State,
  language: "en" | "es"
): Mission002Result {
  const text = normalize(input);

  if (!text) {
    return {
      reply:
        language === "es"
          ? "No te escuché. Dime qué te gustaría tomar."
          : "I didn't catch that. Tell me what you'd like to drink.",
      nextState: state,
    };
  }

  if (state.step === 0) {
    const drink = detectDrink(text, language);

    if (!drink) {
      return {
        reply:
          language === "es"
            ? "Puedes pedir café, té, agua o chocolate. ¿Qué te gustaría?"
            : "You can order coffee, tea, water, or hot chocolate. What would you like?",
        nextState: state,
      };
    }

    const natural = hasPoliteOrder(text, language);

    return {
      reply:
        language === "es"
          ? `${natural ? "Perfecto" : "Entendido"}, ${drink}. ¿Qué tamaño: pequeño, mediano o grande?`
          : `${natural ? "Perfect" : "Got it"}, ${drink}. What size: small, medium, or large?`,
      nextState: {
        ...state,
        step: 1,
        drink,
        completedObjectiveIds: addObjective(state, "order_drink"),
      },
    };
  }

  if (state.step === 1) {
    const size = detectSize(text, language);

    if (!size) {
      return {
        reply:
          language === "es"
            ? "¿Pequeño, mediano o grande?"
            : "Small, medium, or large?",
        nextState: state,
      };
    }

    return {
      reply:
        language === "es"
          ? `Perfecto, ${size}. ¿Quieres leche normal o sin leche?`
          : `Great, ${size}. Would you like regular milk or no milk?`,
      nextState: {
        ...state,
        step: 2,
        size,
        completedObjectiveIds: addObjective(state, "choose_size"),
      },
    };
  }

  if (state.step === 2) {
    return {
      reply:
        language === "es"
          ? "Muy bien. Son $4.50. ¿Vas a pagar con tarjeta o efectivo?"
          : "Great. That's $4.50. Will you pay by card or cash?",
      nextState: {
        ...state,
        step: 3,
        completedObjectiveIds: addObjective(state, "follow_up"),
      },
    };
  }

  if (state.step === 3) {
    if (!hasPaymentResponse(text, language)) {
      return {
        reply:
          language === "es"
            ? "¿Tarjeta o efectivo?"
            : "Card or cash?",
        nextState: state,
      };
    }

    return {
      reply:
        language === "es"
          ? "Perfecto. Aquí tienes. ¡Que disfrutes tu bebida!"
          : "Perfect. You're all set. Enjoy your drink!",
      nextState: {
        ...state,
        step: 4,
        completed: true,
        completedObjectiveIds: addObjective(state, "payment"),
      },
    };
  }

  return {
    reply:
      language === "es"
        ? "¡Buen trabajo! Misión completada."
        : "Great job! Mission complete.",
    nextState: { ...state, completed: true },
  };
}

export type Mission004State = {
  step: number;
  completed: boolean;
  completedObjectiveIds: string[];
};

export type Mission004Result = {
  reply: string;
  nextState: Mission004State;
};

export function createMission004State(): Mission004State {
  return { step: 0, completed: false, completedObjectiveIds: [] };
}

function normalize(value: string) {
  return value.trim().toLowerCase();
}

function addObjective(state: Mission004State, id: string) {
  return Array.from(new Set([...state.completedObjectiveIds, id]));
}

function asksForRestroom(text: string, learning: "en" | "es") {
  const t = normalize(text);
  return learning === "es"
    ? t.includes("baño") &&
        ["dónde", "donde", "queda", "está", "esta"].some((x) => t.includes(x))
    : t.includes("restroom") &&
        ["where", "how do i get", "which way"].some((x) => t.includes(x));
}

function confirmsDirection(text: string, learning: "en" | "es") {
  const t = normalize(text);
  return learning === "es"
    ? ["derecha", "pasillo", "al fondo", "entiendo", "gracias"].some((x) => t.includes(x))
    : ["right", "hall", "end", "got it", "thank"].some((x) => t.includes(x));
}

function asksClarification(text: string, learning: "en" | "es") {
  const t = normalize(text);
  return learning === "es"
    ? ["otra vez", "más despacio", "mas despacio", "derecha o izquierda", "puede repetir"].some((x) => t.includes(x))
    : ["again", "slower", "right or left", "can you repeat"].some((x) => t.includes(x));
}

export function getMission004Opening(learning: "en" | "es") {
  return learning === "es"
    ? "Estás en una cafetería y necesitas encontrar el baño. Pregúntame dónde está."
    : "You're in a café and need to find the restroom. Ask me where it is.";
}

export function respondToMission004(
  input: string,
  state: Mission004State,
  learning: "en" | "es"
): Mission004Result {
  const text = normalize(input);

  if (!text) {
    return {
      reply: learning === "es"
        ? "No te escuché. Pregúntame dónde está el baño."
        : "I didn't catch that. Ask me where the restroom is.",
      nextState: state,
    };
  }

  if (state.step === 0) {
    if (!asksForRestroom(text, learning)) {
      return {
        reply: learning === "es"
          ? "Puedes decir: “¿Dónde está el baño?”"
          : "You can say: “Where is the restroom?”",
        nextState: state,
      };
    }

    return {
      reply: learning === "es"
        ? "Está al fondo del pasillo, a la derecha."
        : "It's at the end of the hall, on the right.",
      nextState: {
        ...state,
        step: 1,
        completedObjectiveIds: addObjective(state, "ask_location"),
      },
    };
  }

  if (state.step === 1) {
    if (asksClarification(text, learning)) {
      return {
        reply: learning === "es"
          ? "Claro. Al fondo del pasillo, a la derecha."
          : "Of course. At the end of the hall, on the right.",
        nextState: {
          ...state,
          step: 2,
          completedObjectiveIds: addObjective(state, "clarify_direction"),
        },
      };
    }

    if (confirmsDirection(text, learning)) {
      return {
        reply: learning === "es"
          ? "Exacto. ¿Puedes repetir la dirección para confirmar?"
          : "Exactly. Can you repeat the direction to confirm?",
        nextState: {
          ...state,
          step: 2,
          completedObjectiveIds: addObjective(state, "understand_direction"),
        },
      };
    }

    return {
      reply: learning === "es"
        ? "Puedes confirmar: “Al fondo, a la derecha. Gracias.”"
        : "You can confirm: “At the end, on the right. Thank you.”",
      nextState: state,
    };
  }

  if (state.step === 2) {
    if (!confirmsDirection(text, learning)) {
      return {
        reply: learning === "es"
          ? "Repite la dirección: “Al fondo del pasillo, a la derecha.”"
          : "Repeat the direction: “At the end of the hall, on the right.”",
        nextState: state,
      };
    }

    return {
      reply: learning === "es"
        ? "Perfecto. Entendiste la dirección. ¡Misión completada!"
        : "Perfect. You understood the direction. Mission complete!",
      nextState: {
        ...state,
        step: 3,
        completed: true,
        completedObjectiveIds: addObjective(state, "confirm_route"),
      },
    };
  }

  return {
    reply: learning === "es" ? "¡Buen trabajo!" : "Great job!",
    nextState: { ...state, completed: true },
  };
}

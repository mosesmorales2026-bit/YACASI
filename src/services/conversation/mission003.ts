export type Mission003State = {
  step: number;
  completed: boolean;
  completedObjectiveIds: string[];
};

export type Mission003Result = {
  reply: string;
  nextState: Mission003State;
};

export function createMission003State(): Mission003State {
  return {
    step: 0,
    completed: false,
    completedObjectiveIds: [],
  };
}

function normalize(value: string) {
  return value.trim().toLowerCase();
}

function addObjective(state: Mission003State, id: string) {
  return Array.from(new Set([...state.completedObjectiveIds, id]));
}

function containsGreeting(text: string, learning: "en" | "es") {
  const t = normalize(text);
  return learning === "es"
    ? ["hola", "buenas", "buenos días", "buenas tardes"].some((x) => t.includes(x))
    : ["hi", "hello", "hey", "good morning", "good afternoon"].some((x) => t.includes(x));
}

function containsNameIntro(text: string, learning: "en" | "es") {
  const t = normalize(text);
  return learning === "es"
    ? /me llamo\s+|soy\s+/i.test(t)
    : /my name is\s+|i'm\s+|i am\s+/i.test(t);
}

function containsOrigin(text: string, learning: "en" | "es") {
  const t = normalize(text);
  return learning === "es"
    ? /soy de\s+|vengo de\s+/i.test(t)
    : /i'm from\s+|i am from\s+|i come from\s+/i.test(t);
}

function containsReciprocalQuestion(text: string, learning: "en" | "es") {
  const t = normalize(text);
  return learning === "es"
    ? t.includes("y tú") ||
        t.includes("¿y tú") ||
        t.includes("de dónde eres") ||
        t.includes("cómo te llamas") ||
        t.includes("como te llamas")
    : t.includes("and you") ||
        t.includes("what about you") ||
        t.includes("where are you from") ||
        t.includes("what's your name") ||
        t.includes("what is your name");
}

export function getMission003Opening(learning: "en" | "es") {
  return learning === "es"
    ? "¡Hola! Soy Diego, amigo de Sofia. Creo que no nos conocemos todavía."
    : "Hey! I'm Jamie, Alex's friend. I don't think we've met yet.";
}

export function respondToMission003(
  input: string,
  state: Mission003State,
  learning: "en" | "es"
): Mission003Result {
  const text = normalize(input);

  if (!text) {
    return {
      reply:
        learning === "es"
          ? "No te escuché bien. Salúdame y dime cómo te llamas."
          : "I didn't catch that. Say hello and tell me your name.",
      nextState: state,
    };
  }

  if (state.step === 0) {
    const greeted = containsGreeting(text, learning);
    const introduced = containsNameIntro(text, learning);

    if (!greeted || !introduced) {
      return {
        reply:
          learning === "es"
            ? "Ya casi. Salúdame y dime tu nombre, por ejemplo: “Hola, me llamo Ana.”"
            : "Almost there. Say hello and tell me your name, for example: “Hi, I'm Ana.”",
        nextState: state,
      };
    }

    return {
      reply:
        learning === "es"
          ? "¡Mucho gusto! ¿De dónde eres?"
          : "Nice to meet you! Where are you from?",
      nextState: {
        ...state,
        step: 1,
        completedObjectiveIds: addObjective(state, "introduce_again"),
      },
    };
  }

  if (state.step === 1) {
    if (!containsOrigin(text, learning)) {
      return {
        reply:
          learning === "es"
            ? "Puedes decir: “Soy de…” y el lugar."
            : "You can say: “I'm from…” and the place.",
        nextState: state,
      };
    }

    return {
      reply:
        learning === "es"
          ? "Qué bien. Ahora hazme una pregunta también."
          : "Nice. Now ask me a question too.",
      nextState: {
        ...state,
        step: 2,
        completedObjectiveIds: addObjective(state, "share_origin"),
      },
    };
  }

  if (state.step === 2) {
    if (!containsReciprocalQuestion(text, learning)) {
      return {
        reply:
          learning === "es"
            ? "Hazme una pregunta como “¿Y tú?” o “¿De dónde eres?”"
            : "Ask me something like “And you?” or “Where are you from?”",
        nextState: state,
      };
    }

    return {
      reply:
        learning === "es"
          ? "Soy de México. Me dio gusto conocerte. ¡Nos vemos!"
          : "I'm from Canada. It was great meeting you. See you!",
      nextState: {
        ...state,
        step: 3,
        completed: true,
        completedObjectiveIds: addObjective(state, "ask_back"),
      },
    };
  }

  return {
    reply:
      learning === "es" ? "¡Misión completada!" : "Mission complete!",
    nextState: { ...state, completed: true },
  };
}

import { missionCatalog } from "../../data/missions/catalog";
import { ConversationReview, ReviewCorrection } from "./types";

type ReviewMessage = {
  role: "sofia" | "learner";
  text: string;
};

type AssistanceCounts = {
  hints: number;
  translations: number;
  repeats: number;
  slows: number;
};

type ReviewContext = {
  missionId: string;
  learning: "en" | "es";
  messages: ReviewMessage[];
  assistance: AssistanceCounts;
};

function learnerMessages(messages: ReviewMessage[]) {
  return messages.filter((message) => message.role === "learner");
}

function mission001Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/^yo\s+soy\s+/i.test(text)) {
        corrections.push({
          original: text,
          improved: text.replace(/^yo\s+soy\s+/i, "Soy "),
          explanation:
            "Spanish often drops the subject pronoun when the verb already makes the subject clear.",
          category: "naturalness",
        });
      }

      if (/^mi\s+nombre\s+es\s+/i.test(text)) {
        corrections.push({
          original: text,
          improved: text.replace(/^mi\s+nombre\s+es\s+/i, "Me llamo "),
          explanation:
            "“Mi nombre es…” is correct, but “Me llamo…” is usually more natural for introductions.",
          category: "naturalness",
        });
      }

      if (/^i('?m| am)\s+/i.test(text)) {
        const name = text.replace(/^i('?m| am)\s+/i, "").trim();
        if (name) {
          corrections.push({
            original: text,
            improved: `Me llamo ${name}.`,
            explanation:
              "You communicated successfully. In Spanish, “Me llamo…” is a natural way to introduce yourself.",
            category: "vocabulary",
          });
        }
      }
    } else {
      if (/^me llamo\s+/i.test(text)) {
        const name = text.replace(/^me llamo\s+/i, "").trim();
        corrections.push({
          original: text,
          improved: `My name is ${name}.`,
          explanation:
            "For an English introduction, “My name is…” is a direct natural equivalent.",
          category: "vocabulary",
        });
      }

      if (/^i am\s+/i.test(text)) {
        corrections.push({
          original: text,
          improved: text.replace(/^i am\s+/i, "I'm "),
          explanation:
            "“I am” is correct. “I'm” is usually more natural in casual introductions.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}

function mission002Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/^quiero\s+/i.test(text)) {
        corrections.push({
          original: text,
          improved: text.replace(/^quiero\s+/i, "Quisiera "),
          explanation:
            "“Quiero…” is understandable. “Quisiera…” is usually more polite when ordering.",
          category: "naturalness",
        });
      }

      if (/tarjeta/i.test(text) && !/con tarjeta/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Con tarjeta, por favor.",
          explanation:
            "Adding “con” and “por favor” makes the payment response sound more complete and natural.",
          category: "naturalness",
        });
      }

      if (/efectivo/i.test(text) && !/en efectivo/i.test(text)) {
        corrections.push({
          original: text,
          improved: "En efectivo, por favor.",
          explanation:
            "“En efectivo” is the usual phrase for paying with cash.",
          category: "naturalness",
        });
      }
    } else {
      if (/^i want\s+/i.test(text)) {
        corrections.push({
          original: text,
          improved: text.replace(/^i want\s+/i, "I'd like "),
          explanation:
            "“I want…” is understandable. “I'd like…” is more natural and polite when ordering.",
          category: "naturalness",
        });
      }

      if (/^card$/i.test(text)) {
        corrections.push({
          original: text,
          improved: "By card, please.",
          explanation:
            "A complete payment phrase sounds more natural than the single word “card.”",
          category: "naturalness",
        });
      }

      if (/^cash$/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I'll pay cash, please.",
          explanation:
            "This gives you a complete natural payment response.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission003Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/^yo soy de\s+/i.test(text)) {
        corrections.push({
          original: text,
          improved: text.replace(/^yo soy de\s+/i, "Soy de "),
          explanation:
            "“Yo soy de…” is correct, but Spanish often sounds more natural without the subject pronoun.",
          category: "naturalness",
        });
      }
      if (/^y tu\??$/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Y tú?",
          explanation:
            "The phrase is correct. In writing, Spanish uses opening and closing question marks.",
          category: "naturalness",
        });
      }
    } else {
      if (/^i am from\s+/i.test(text)) {
        corrections.push({
          original: text,
          improved: text.replace(/^i am from\s+/i, "I'm from "),
          explanation:
            "“I am from…” is correct. “I'm from…” is more natural in casual conversation.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission004Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/donde esta el baño/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Dónde está el baño?",
          explanation:
            "The phrase is correct. In writing, add the accent and Spanish question marks.",
          category: "naturalness",
        });
      }

      if (/^derecha$/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Al fondo del pasillo, a la derecha.",
          explanation:
            "Repeating the complete direction gives stronger evidence that you understood it.",
          category: "naturalness",
        });
      }
    } else {
      if (/where is bathroom/i.test(text) && !/the restroom/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Where is the restroom?",
          explanation:
            "Add “the” before the place. “Restroom” is also common in public places in the United States.",
          category: "grammar",
        });
      }

      if (/^right$/i.test(text)) {
        corrections.push({
          original: text,
          improved: "At the end of the hall, on the right.",
          explanation:
            "Repeating the complete direction shows that you understood the route.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission005Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/cual es tu numero/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Cuál es tu número de teléfono?",
          explanation:
            "Add the accent marks and Spanish question marks in writing.",
          category: "naturalness",
        });
      }

      if (/^mi numero es/i.test(text)) {
        corrections.push({
          original: text,
          improved: text.replace(/^mi numero es/i, "Mi número es"),
          explanation:
            "Add the accent in “número.”",
          category: "grammar",
        });
      }
    } else {
      if (/what your phone number/i.test(text)) {
        corrections.push({
          original: text,
          improved: "What's your phone number?",
          explanation:
            "Use “what is” or “what's” before the subject.",
          category: "grammar",
        });
      }

      if (/my number are/i.test(text)) {
        corrections.push({
          original: text,
          improved: text.replace(/my number are/i, "My number is"),
          explanation:
            "Use the singular verb “is” with “number.”",
          category: "grammar",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission006Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/quieres ir parque/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Quieres ir al parque?",
          explanation:
            "Use “al” before the destination and add Spanish question marks in writing.",
          category: "grammar",
        });
      }

      if (/a la tres/i.test(text)) {
        corrections.push({
          original: text,
          improved: "A las tres.",
          explanation:
            "Use the plural article “las” with clock times except for one o'clock.",
          category: "grammar",
        });
      }
    } else {
      if (/you want go/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Do you want to go?",
          explanation:
            "Use “do” to form the question and “to” before the verb.",
          category: "grammar",
        });
      }

      if (/in three/i.test(text)) {
        corrections.push({
          original: text,
          improved: "At three.",
          explanation:
            "Use “at” for a specific clock time.",
          category: "grammar",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission007Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/yo quiero huevos/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Quiero huevos con tostadas, por favor.",
          explanation:
            "Spanish usually drops “yo” when the verb already shows the subject.",
          category: "naturalness",
        });
      }

      if (/dos tostada/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Dos tostadas.",
          explanation:
            "Use the plural form “tostadas” after two.",
          category: "grammar",
        });
      }
    } else {
      if (/i want egg/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I'd like eggs with toast, please.",
          explanation:
            "Use the plural “eggs,” and “I'd like” sounds more natural when ordering.",
          category: "naturalness",
        });
      }

      if (/two toast/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Two slices of toast.",
          explanation:
            "Toast is usually uncountable, so use “slices of toast.”",
          category: "grammar",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission008Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/^tiene leche\??$/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Tiene leche?",
          explanation:
            "Use Spanish opening and closing question marks in writing.",
          category: "grammar",
        });
      }

      if (/yo quiero otro/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Entonces quisiera otra opción.",
          explanation:
            "This sounds more natural and polite when changing an order.",
          category: "naturalness",
        });
      }
    } else {
      if (/it have nuts/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Does it have nuts?",
          explanation:
            "Use “does” to form a present-tense question with “it.”",
          category: "grammar",
        });
      }

      if (/i want another/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I'd like something else.",
          explanation:
            "This is a more natural and polite way to change an order.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission009Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/yo ped[ií] caf[eé]/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Perdón, creo que pedí café.",
          explanation:
            "Adding “Perdón” and “creo que” makes the correction sound more polite and natural.",
          category: "naturalness",
        });
      }

      if (/est[aá] malo/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Creo que hay un error.",
          explanation:
            "This phrase identifies the problem without sounding harsh.",
          category: "naturalness",
        });
      }
    } else {
      if (/you wrong/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I think there's a mistake.",
          explanation:
            "This sounds more polite and focuses on the order rather than blaming the person.",
          category: "naturalness",
        });
      }

      if (/give (me )?juice/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I ordered juice, please.",
          explanation:
            "This politely explains the original order instead of giving a direct command.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission010Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/^cuenta\.?$/i.test(text)) {
        corrections.push({
          original: text,
          improved: "La cuenta, por favor.",
          explanation:
            "Adding the article and “por favor” makes the request complete and polite.",
          category: "naturalness",
        });
      }

      if (/^tarjeta\.?$/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Con tarjeta, por favor.",
          explanation:
            "Use “con tarjeta” to state the payment method naturally.",
          category: "naturalness",
        });
      }
    } else {
      if (/^check\.?$/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Could I have the check, please?",
          explanation:
            "A complete polite request sounds more natural than a single word.",
          category: "naturalness",
        });
      }

      if (/^card\.?$/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I'll pay with my card.",
          explanation:
            "This clearly communicates the payment method in a full sentence.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission011Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/d[oó]nde leche/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Dónde está la leche?",
          explanation:
            "Use “está” to form a complete location question.",
          category: "grammar",
        });
      }

      if (/yo encontrar/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Ya la encontré.",
          explanation:
            "Use the past tense “encontré” and the object pronoun “la.”",
          category: "grammar",
        });
      }
    } else {
      if (/where milk/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Where is the milk?",
          explanation:
            "Use “is” to form a complete location question.",
          category: "grammar",
        });
      }

      if (/i find it/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I found it.",
          explanation:
            "Use the past tense “found” after locating the item.",
          category: "grammar",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission012Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/cu[aá]l mejor/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Cuál es mejor?",
          explanation:
            "Use “es” to form a complete comparison question.",
          category: "grammar",
        });
      }

      if (/^quiero este\.?$/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Me llevo este.",
          explanation:
            "“Me llevo este” sounds natural when choosing a product in a store.",
          category: "naturalness",
        });
      }
    } else {
      if (/which better/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Which one is better?",
          explanation:
            "Use “one” and “is” to make a complete comparison question.",
          category: "grammar",
        });
      }

      if (/^i want this\.?$/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I'll take this one.",
          explanation:
            "This is the natural phrase for choosing a product in a store.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission013Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/tienen cafetera\\??$/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Tienen esta cafetera disponible?",
          explanation:
            "Adding “esta” and “disponible” makes the stock question more specific.",
          category: "naturalness",
        });
      }

      if (/cuando tener mas/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Cuándo tendrán más?",
          explanation:
            "Use the future form “tendrán” when asking about restocking.",
          category: "grammar",
        });
      }
    } else {
      if (/you have coffee maker/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Do you have this coffee maker in stock?",
          explanation:
            "Use “Do you have” and “in stock” for a natural availability question.",
          category: "grammar",
        });
      }

      if (/when you have more/i.test(text)) {
        corrections.push({
          original: text,
          improved: "When will you have more?",
          explanation:
            "Use “will” when asking about future availability.",
          category: "grammar",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission014Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/cu[aá]nto esta/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Cuánto cuesta esta mochila?",
          explanation:
            "Use “cuesta” when asking the price of an item.",
          category: "grammar",
        });
      }

      if (/que cuesta/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Cuánto cuesta?",
          explanation:
            "“¿Cuánto cuesta?” is the natural price question.",
          category: "naturalness",
        });
      }
    } else {
      if (/how much cost/i.test(text)) {
        corrections.push({
          original: text,
          improved: "How much does this backpack cost?",
          explanation:
            "Use “does” before the subject in this price question.",
          category: "grammar",
        });
      }

      if (/what cost/i.test(text)) {
        corrections.push({
          original: text,
          improved: "How much is it?",
          explanation:
            "“How much is it?” is a natural way to ask the price.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission015Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/tienen mediano/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Tienen esta camisa en talla mediana?",
          explanation:
            "Use “en talla mediana” to ask naturally for clothing size.",
          category: "naturalness",
        });
      }

      if (/me queda muy grande/i.test(text) && !/esta|está/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Me queda muy grande.",
          explanation:
            "This is the natural expression for clothing that is too large.",
          category: "naturalness",
        });
      }
    } else {
      if (/you have medium/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Do you have this shirt in a medium?",
          explanation:
            "Use “in a medium” when asking for a clothing size.",
          category: "grammar",
        });
      }

      if (/it is big me/i.test(text)) {
        corrections.push({
          original: text,
          improved: "It's too big for me.",
          explanation:
            "Use “too big for me” to describe an incorrect fit.",
          category: "grammar",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission016Corrections(messages: ReviewMessage[], learning: "en" | "es"): ReviewCorrection[] { return []; }
function mission017Corrections(messages: ReviewMessage[], learning: "en" | "es"): ReviewCorrection[] { return []; }
function mission018Corrections(messages: ReviewMessage[], learning: "en" | "es"): ReviewCorrection[] { return []; }

function mission019Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/como yo llego/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Cómo llego a la estación?",
          explanation: "Spanish normally omits ‘yo’ in this question.",
          category: "naturalness",
        });
      }
      if (/gira izquierda/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Giro a la izquierda.",
          explanation: "Use ‘a la izquierda’ after the verb ‘girar’.",
          category: "grammar",
        });
      }
    } else {
      if (/how i get to/i.test(text)) {
        corrections.push({
          original: text,
          improved: "How do I get to the train station?",
          explanation: "Use ‘do I’ to form this question.",
          category: "grammar",
        });
      }
      if (/turn to left/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Turn left at the bank.",
          explanation: "English uses ‘turn left,’ not ‘turn to left.’",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission020Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/como puedo llegar farmacia/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Cómo puedo llegar a la farmacia?",
          explanation:
            "Use “llegar a” before a destination.",
          category: "grammar",
        });
      }

      if (/primero voy derecho despues izquierda/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Primero sigo derecho y después giro a la izquierda.",
          explanation:
            "Use complete verb phrases when repeating directions.",
          category: "naturalness",
        });
      }
    } else {
      if (/how i get to/i.test(text)) {
        corrections.push({
          original: text,
          improved: "How do I get to the pharmacy?",
          explanation:
            "Use the auxiliary “do” in this question.",
          category: "grammar",
        });
      }

      if (/first go straight after left/i.test(text)) {
        corrections.push({
          original: text,
          improved: "First, go straight. Then, turn left.",
          explanation:
            "Use “then” and a full verb phrase for the second step.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission021Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/que bus necesito tomar/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Qué autobús debo tomar?",
          explanation:
            "Use “debo tomar” for asking which route is necessary.",
          category: "naturalness",
        });
      }

      if (/donde necesito bajar/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Dónde debo bajarme?",
          explanation:
            "Use the reflexive verb “bajarse” when getting off public transportation.",
          category: "grammar",
        });
      }
    } else {
      if (/what bus i need take/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Which bus do I need to take?",
          explanation:
            "Use “do I need to” in this question.",
          category: "grammar",
        });
      }

      if (/where i get down/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Where do I get off?",
          explanation:
            "Use “get off” for leaving a bus or train.",
          category: "word_choice",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission022Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/necesito ride/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Necesito un viaje al aeropuerto.",
          explanation:
            "Use “viaje” instead of the English word “ride.”",
          category: "word_choice",
        });
      }

      if (/recógeme en hotel/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Recógeme en la entrada del hotel.",
          explanation:
            "Use “en la entrada del hotel” for a clear pickup location.",
          category: "naturalness",
        });
      }
    } else {
      if (/i need ride airport/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I need a ride to the airport.",
          explanation:
            "Use the article “a” and the preposition “to.”",
          category: "grammar",
        });
      }

      if (/pick me hotel/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Please pick me up at the hotel entrance.",
          explanation:
            "Use the phrasal verb “pick up” and include “at.”",
          category: "grammar",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission023Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/tengo reservacion para check in/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Tengo una reservación y quiero registrarme.",
          explanation:
            "Use “registrarme” instead of the English phrase “check in.”",
          category: "word_choice",
        });
      }

      if (/a que hora desayuno/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿A qué hora es el desayuno?",
          explanation:
            "Use the verb “ser” when asking what time an event occurs.",
          category: "grammar",
        });
      }
    } else {
      if (/i have reservation/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I have a reservation.",
          explanation:
            "Use the article “a” before “reservation.”",
          category: "grammar",
        });
      }

      if (/what hour is breakfast/i.test(text)) {
        corrections.push({
          original: text,
          improved: "What time is breakfast?",
          explanation:
            "Use “what time” rather than “what hour” in natural English.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission024Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/aire acondicionado no trabajando/i.test(text)) {
        corrections.push({
          original: text,
          improved: "El aire acondicionado no funciona.",
          explanation:
            "Use “no funciona” for equipment that is not working.",
          category: "naturalness",
        });
      }

      if (/quiero cambiar otra habitación/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Quiero cambiar de habitación.",
          explanation:
            "Use “cambiar de habitación” when requesting a different room.",
          category: "grammar",
        });
      }
    } else {
      if (/air conditioner no work/i.test(text)) {
        corrections.push({
          original: text,
          improved: "The air conditioner isn't working.",
          explanation:
            "Use the present continuous form for a current equipment problem.",
          category: "grammar",
        });
      }

      if (/i want change room/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I want to change rooms.",
          explanation:
            "Use “change rooms” or “move to another room.”",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission025Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/quiero check out/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Quiero hacer la salida del hotel.",
          explanation:
            "Use “hacer la salida” or “registrarme de salida” instead of mixing English and Spanish.",
          category: "word_choice",
        });
      }

      if (/cuando recibo mi deposito/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Cuándo recibiré el reembolso de mi depósito?",
          explanation:
            "Use the future tense for asking when a refund will arrive.",
          category: "grammar",
        });
      }
    } else {
      if (/i want make checkout/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I'd like to check out.",
          explanation:
            "Use the phrasal verb “check out” without “make.”",
          category: "naturalness",
        });
      }

      if (/when i receive my deposit/i.test(text)) {
        corrections.push({
          original: text,
          improved: "When will I receive my deposit refund?",
          explanation:
            "Use “will I receive” in this future-time question.",
          category: "grammar",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission026Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/quiero hacer appointment/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Quiero hacer una cita médica.",
          explanation:
            "Use “cita médica” instead of the English word “appointment.”",
          category: "word_choice",
        });
      }

      if (/prefiero en la mañana/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Prefiero una cita por la mañana.",
          explanation:
            "Use “por la mañana” for a general time-of-day preference.",
          category: "naturalness",
        });
      }
    } else {
      if (/i want make an appointment/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I want to make an appointment.",
          explanation:
            "Use “to make” after “want.”",
          category: "grammar",
        });
      }

      if (/i prefer in morning/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I prefer a morning appointment.",
          explanation:
            "Use “a morning appointment” or “in the morning.”",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission027Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/tengo dolor en mi cabeza/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Tengo dolor de cabeza.",
          explanation:
            "Use the fixed expression “dolor de cabeza.”",
          category: "naturalness",
        });
      }

      if (/desde tres días/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Desde hace tres días.",
          explanation:
            "Use “desde hace” to express how long a symptom has lasted.",
          category: "grammar",
        });
      }
    } else {
      if (/i have pain of head/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I have a headache.",
          explanation:
            "Use the natural expression “I have a headache.”",
          category: "naturalness",
        });
      }

      if (/since three days/i.test(text)) {
        corrections.push({
          original: text,
          improved: "For three days.",
          explanation:
            "Use “for” with a duration and “since” with a starting point.",
          category: "grammar",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission028Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];
  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();
    if (learning === "es" && /vengo recoger una receta/i.test(text)) corrections.push({ original: text, improved: "Vengo a recoger una receta.", explanation: "Use ‘a’ before the infinitive after ‘venir.’", category: "grammar" });
    if (learning === "en" && /i come to pick prescription/i.test(text)) corrections.push({ original: text, improved: "I'm here to pick up a prescription.", explanation: "Use ‘pick up’ and include the article ‘a.’", category: "grammar" });
  }
  return corrections.slice(0, 3);
}


function mission029Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/como mucho debo tomar/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Cuánto debo tomar?",
          explanation:
            "Use “cuánto” to ask about an amount or dose.",
          category: "grammar",
        });
      }

      if (/que hago si olvido tomarlo/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Qué hago si olvido una dosis?",
          explanation:
            "“Olvidar una dosis” is the clearest pharmacy expression.",
          category: "naturalness",
        });
      }
    } else {
      if (/how much i should take/i.test(text)) {
        corrections.push({
          original: text,
          improved: "How much should I take?",
          explanation:
            "Invert “should” and the subject in this question.",
          category: "grammar",
        });
      }

      if (/what i do if i forget/i.test(text)) {
        corrections.push({
          original: text,
          improved: "What should I do if I miss a dose?",
          explanation:
            "Use “should I do” and the standard phrase “miss a dose.”",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission030Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/me dieron medicina incorrecta/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Me dieron el medicamento equivocado.",
          explanation:
            "“El medicamento equivocado” is the more natural pharmacy phrase.",
          category: "naturalness",
        });
      }

      if (/quien hablo si problema continua/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Con quién hablo si el problema continúa?",
          explanation:
            "Use “con quién” when asking which person to speak with.",
          category: "grammar",
        });
      }
    } else {
      if (/they give me wrong medicine/i.test(text)) {
        corrections.push({
          original: text,
          improved: "They gave me the wrong medication.",
          explanation:
            "Use the past tense “gave” and include “the.”",
          category: "grammar",
        });
      }

      if (/who i speak if problem continues/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Who should I speak with if the problem continues?",
          explanation:
            "Use “should I” to form this question naturally.",
          category: "grammar",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission031Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/yo no venir|no puedo venir trabajo/i.test(text)) {
        corrections.push({
          original: text,
          improved: "No podré ir a trabajar hoy.",
          explanation: "Use a complete and professional workplace sentence.",
          category: "naturalness",
        });
      }
    } else {
      if (/i no come work|i cannot to come/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I will not be able to come to work today.",
          explanation: "Use “will not be able to” for a professional absence message.",
          category: "grammar",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission032Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/yo no venir|no puedo venir trabajo/i.test(text)) {
        corrections.push({
          original: text,
          improved: "No podré ir a trabajar hoy.",
          explanation: "Use a complete and professional workplace sentence.",
          category: "naturalness",
        });
      }
    } else {
      if (/i no come work|i cannot to come/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I will not be able to come to work today.",
          explanation: "Use “will not be able to” for a professional absence message.",
          category: "grammar",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission033Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/yo no venir|no puedo venir trabajo/i.test(text)) {
        corrections.push({
          original: text,
          improved: "No podré ir a trabajar hoy.",
          explanation: "Use a complete and professional workplace sentence.",
          category: "naturalness",
        });
      }
    } else {
      if (/i no come work|i cannot to come/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I will not be able to come to work today.",
          explanation: "Use “will not be able to” for a professional absence message.",
          category: "grammar",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission034Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/yo no venir|no puedo venir trabajo/i.test(text)) {
        corrections.push({
          original: text,
          improved: "No podré ir a trabajar hoy.",
          explanation: "Use a complete and professional workplace sentence.",
          category: "naturalness",
        });
      }
    } else {
      if (/i no come work|i cannot to come/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I will not be able to come to work today.",
          explanation: "Use “will not be able to” for a professional absence message.",
          category: "grammar",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission035Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/yo no venir|no puedo venir trabajo/i.test(text)) {
        corrections.push({
          original: text,
          improved: "No podré ir a trabajar hoy.",
          explanation: "Use a complete and professional workplace sentence.",
          category: "naturalness",
        });
      }
    } else {
      if (/i no come work|i cannot to come/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I will not be able to come to work today.",
          explanation: "Use “will not be able to” for a professional absence message.",
          category: "grammar",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission036Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];
  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();
    if (learning === "es" && /cuanto cobra tarifa/i.test(text)) {
      corrections.push({
        original: text,
        improved: "¿Cuánto cobran de tarifa?",
        explanation: "Use a complete question with the correct verb form.",
        category: "grammar",
      });
    }
    if (learning === "en" && /how much is fee this/i.test(text)) {
      corrections.push({
        original: text,
        improved: "How much is the fee for this transaction?",
        explanation: "Use a complete question and include the transaction context.",
        category: "grammar",
      });
    }
  }
  return corrections.slice(0, 3);
}


function mission037Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];
  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();
    if (learning === "es" && /cuanto cobra tarifa/i.test(text)) {
      corrections.push({
        original: text,
        improved: "¿Cuánto cobran de tarifa?",
        explanation: "Use a complete question with the correct verb form.",
        category: "grammar",
      });
    }
    if (learning === "en" && /how much is fee this/i.test(text)) {
      corrections.push({
        original: text,
        improved: "How much is the fee for this transaction?",
        explanation: "Use a complete question and include the transaction context.",
        category: "grammar",
      });
    }
  }
  return corrections.slice(0, 3);
}


function mission038Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];
  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();
    if (learning === "es" && /cuanto cobra tarifa/i.test(text)) {
      corrections.push({
        original: text,
        improved: "¿Cuánto cobran de tarifa?",
        explanation: "Use a complete question with the correct verb form.",
        category: "grammar",
      });
    }
    if (learning === "en" && /how much is fee this/i.test(text)) {
      corrections.push({
        original: text,
        improved: "How much is the fee for this transaction?",
        explanation: "Use a complete question and include the transaction context.",
        category: "grammar",
      });
    }
  }
  return corrections.slice(0, 3);
}


function mission039Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];
  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();
    if (learning === "es" && /cuanto cobra tarifa/i.test(text)) {
      corrections.push({
        original: text,
        improved: "¿Cuánto cobran de tarifa?",
        explanation: "Use a complete question with the correct verb form.",
        category: "grammar",
      });
    }
    if (learning === "en" && /how much is fee this/i.test(text)) {
      corrections.push({
        original: text,
        improved: "How much is the fee for this transaction?",
        explanation: "Use a complete question and include the transaction context.",
        category: "grammar",
      });
    }
  }
  return corrections.slice(0, 3);
}


function mission040Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];
  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();
    if (learning === "es" && /cuanto cobra tarifa/i.test(text)) {
      corrections.push({
        original: text,
        improved: "¿Cuánto cobran de tarifa?",
        explanation: "Use a complete question with the correct verb form.",
        category: "grammar",
      });
    }
    if (learning === "en" && /how much is fee this/i.test(text)) {
      corrections.push({
        original: text,
        improved: "How much is the fee for this transaction?",
        explanation: "Use a complete question and include the transaction context.",
        category: "grammar",
      });
    }
  }
  return corrections.slice(0, 3);
}


function mission041Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/cuanto cuesta renta/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Cuánto cuesta el alquiler?",
          explanation: "Use a complete question and the natural housing term “alquiler.”",
          category: "naturalness",
        });
      }

      if (/necesito arreglar fuga rapido/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Necesito que reparen la fuga lo antes posible.",
          explanation: "This is a more natural and polite maintenance request.",
          category: "naturalness",
        });
      }
    } else {
      if (/how much cost the rent/i.test(text)) {
        corrections.push({
          original: text,
          improved: "How much is the rent?",
          explanation: "Use “How much is…” for this housing question.",
          category: "grammar",
        });
      }

      if (/i need you fix leak fast/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I need the leak repaired as soon as possible.",
          explanation: "This is clearer and more professional for a maintenance request.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission042Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/cuanto cuesta renta/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Cuánto cuesta el alquiler?",
          explanation: "Use a complete question and the natural housing term “alquiler.”",
          category: "naturalness",
        });
      }

      if (/necesito arreglar fuga rapido/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Necesito que reparen la fuga lo antes posible.",
          explanation: "This is a more natural and polite maintenance request.",
          category: "naturalness",
        });
      }
    } else {
      if (/how much cost the rent/i.test(text)) {
        corrections.push({
          original: text,
          improved: "How much is the rent?",
          explanation: "Use “How much is…” for this housing question.",
          category: "grammar",
        });
      }

      if (/i need you fix leak fast/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I need the leak repaired as soon as possible.",
          explanation: "This is clearer and more professional for a maintenance request.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission043Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/cuanto cuesta renta/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Cuánto cuesta el alquiler?",
          explanation: "Use a complete question and the natural housing term “alquiler.”",
          category: "naturalness",
        });
      }

      if (/necesito arreglar fuga rapido/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Necesito que reparen la fuga lo antes posible.",
          explanation: "This is a more natural and polite maintenance request.",
          category: "naturalness",
        });
      }
    } else {
      if (/how much cost the rent/i.test(text)) {
        corrections.push({
          original: text,
          improved: "How much is the rent?",
          explanation: "Use “How much is…” for this housing question.",
          category: "grammar",
        });
      }

      if (/i need you fix leak fast/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I need the leak repaired as soon as possible.",
          explanation: "This is clearer and more professional for a maintenance request.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission044Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/cuanto cuesta renta/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Cuánto cuesta el alquiler?",
          explanation: "Use a complete question and the natural housing term “alquiler.”",
          category: "naturalness",
        });
      }

      if (/necesito arreglar fuga rapido/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Necesito que reparen la fuga lo antes posible.",
          explanation: "This is a more natural and polite maintenance request.",
          category: "naturalness",
        });
      }
    } else {
      if (/how much cost the rent/i.test(text)) {
        corrections.push({
          original: text,
          improved: "How much is the rent?",
          explanation: "Use “How much is…” for this housing question.",
          category: "grammar",
        });
      }

      if (/i need you fix leak fast/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I need the leak repaired as soon as possible.",
          explanation: "This is clearer and more professional for a maintenance request.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission045Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/cuanto cuesta renta/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Cuánto cuesta el alquiler?",
          explanation: "Use a complete question and the natural housing term “alquiler.”",
          category: "naturalness",
        });
      }

      if (/necesito arreglar fuga rapido/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Necesito que reparen la fuga lo antes posible.",
          explanation: "This is a more natural and polite maintenance request.",
          category: "naturalness",
        });
      }
    } else {
      if (/how much cost the rent/i.test(text)) {
        corrections.push({
          original: text,
          improved: "How much is the rent?",
          explanation: "Use “How much is…” for this housing question.",
          category: "grammar",
        });
      }

      if (/i need you fix leak fast/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I need the leak repaired as soon as possible.",
          explanation: "This is clearer and more professional for a maintenance request.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission046Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/quieres salir conmigo sabado/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Te gustaría salir conmigo el sábado?",
          explanation: "This sounds more natural and polite for an invitation.",
          category: "naturalness",
        });
      }

      if (/no puedo ir tengo trabajo/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Me encantaría ir, pero tengo que trabajar.",
          explanation: "This softens the decline and sounds more socially natural.",
          category: "naturalness",
        });
      }
    } else {
      if (/you want go out saturday/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Would you like to go out on Saturday?",
          explanation: "Use “Would you like…” for a natural and polite invitation.",
          category: "naturalness",
        });
      }

      if (/i cannot go i have work/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I'd love to go, but I have to work.",
          explanation: "This sounds warmer and more natural when declining.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission047Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/quieres salir conmigo sabado/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Te gustaría salir conmigo el sábado?",
          explanation: "This sounds more natural and polite for an invitation.",
          category: "naturalness",
        });
      }

      if (/no puedo ir tengo trabajo/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Me encantaría ir, pero tengo que trabajar.",
          explanation: "This softens the decline and sounds more socially natural.",
          category: "naturalness",
        });
      }
    } else {
      if (/you want go out saturday/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Would you like to go out on Saturday?",
          explanation: "Use “Would you like…” for a natural and polite invitation.",
          category: "naturalness",
        });
      }

      if (/i cannot go i have work/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I'd love to go, but I have to work.",
          explanation: "This sounds warmer and more natural when declining.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission048Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/quieres salir conmigo sabado/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Te gustaría salir conmigo el sábado?",
          explanation: "This sounds more natural and polite for an invitation.",
          category: "naturalness",
        });
      }

      if (/no puedo ir tengo trabajo/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Me encantaría ir, pero tengo que trabajar.",
          explanation: "This softens the decline and sounds more socially natural.",
          category: "naturalness",
        });
      }
    } else {
      if (/you want go out saturday/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Would you like to go out on Saturday?",
          explanation: "Use “Would you like…” for a natural and polite invitation.",
          category: "naturalness",
        });
      }

      if (/i cannot go i have work/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I'd love to go, but I have to work.",
          explanation: "This sounds warmer and more natural when declining.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission049Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/quieres salir conmigo sabado/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Te gustaría salir conmigo el sábado?",
          explanation: "This sounds more natural and polite for an invitation.",
          category: "naturalness",
        });
      }

      if (/no puedo ir tengo trabajo/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Me encantaría ir, pero tengo que trabajar.",
          explanation: "This softens the decline and sounds more socially natural.",
          category: "naturalness",
        });
      }
    } else {
      if (/you want go out saturday/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Would you like to go out on Saturday?",
          explanation: "Use “Would you like…” for a natural and polite invitation.",
          category: "naturalness",
        });
      }

      if (/i cannot go i have work/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I'd love to go, but I have to work.",
          explanation: "This sounds warmer and more natural when declining.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission050Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/quieres salir conmigo sabado/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Te gustaría salir conmigo el sábado?",
          explanation: "This sounds more natural and polite for an invitation.",
          category: "naturalness",
        });
      }

      if (/no puedo ir tengo trabajo/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Me encantaría ir, pero tengo que trabajar.",
          explanation: "This softens the decline and sounds more socially natural.",
          category: "naturalness",
        });
      }
    } else {
      if (/you want go out saturday/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Would you like to go out on Saturday?",
          explanation: "Use “Would you like…” for a natural and polite invitation.",
          category: "naturalness",
        });
      }

      if (/i cannot go i have work/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I'd love to go, but I have to work.",
          explanation: "This sounds warmer and more natural when declining.",
          category: "naturalness",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission051Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/necesito ayuda persona no responde/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Necesito ayuda. Hay una persona que no responde.",
          explanation: "Use two short, clear sentences during an emergency.",
          category: "clarity",
        });
      }

      if (/estoy en calle cerca tienda/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Estoy en la calle principal, frente a la tienda.",
          explanation: "Give a precise location using a street and landmark.",
          category: "clarity",
        });
      }
    } else {
      if (/need help person not respond/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I need help. There is a person who is not responding.",
          explanation: "Use two short, clear sentences during an emergency.",
          category: "clarity",
        });
      }

      if (/i am on street near store/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I am on Main Street, across from the store.",
          explanation: "Give a precise street location and landmark.",
          category: "clarity",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission052Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/necesito ayuda persona no responde/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Necesito ayuda. Hay una persona que no responde.",
          explanation: "Use two short, clear sentences during an emergency.",
          category: "clarity",
        });
      }

      if (/estoy en calle cerca tienda/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Estoy en la calle principal, frente a la tienda.",
          explanation: "Give a precise location using a street and landmark.",
          category: "clarity",
        });
      }
    } else {
      if (/need help person not respond/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I need help. There is a person who is not responding.",
          explanation: "Use two short, clear sentences during an emergency.",
          category: "clarity",
        });
      }

      if (/i am on street near store/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I am on Main Street, across from the store.",
          explanation: "Give a precise street location and landmark.",
          category: "clarity",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission053Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/necesito ayuda persona no responde/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Necesito ayuda. Hay una persona que no responde.",
          explanation: "Use two short, clear sentences during an emergency.",
          category: "clarity",
        });
      }

      if (/estoy en calle cerca tienda/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Estoy en la calle principal, frente a la tienda.",
          explanation: "Give a precise location using a street and landmark.",
          category: "clarity",
        });
      }
    } else {
      if (/need help person not respond/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I need help. There is a person who is not responding.",
          explanation: "Use two short, clear sentences during an emergency.",
          category: "clarity",
        });
      }

      if (/i am on street near store/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I am on Main Street, across from the store.",
          explanation: "Give a precise street location and landmark.",
          category: "clarity",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission054Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/necesito ayuda persona no responde/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Necesito ayuda. Hay una persona que no responde.",
          explanation: "Use two short, clear sentences during an emergency.",
          category: "clarity",
        });
      }

      if (/estoy en calle cerca tienda/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Estoy en la calle principal, frente a la tienda.",
          explanation: "Give a precise location using a street and landmark.",
          category: "clarity",
        });
      }
    } else {
      if (/need help person not respond/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I need help. There is a person who is not responding.",
          explanation: "Use two short, clear sentences during an emergency.",
          category: "clarity",
        });
      }

      if (/i am on street near store/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I am on Main Street, across from the store.",
          explanation: "Give a precise street location and landmark.",
          category: "clarity",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission055Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/necesito ayuda persona no responde/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Necesito ayuda. Hay una persona que no responde.",
          explanation: "Use two short, clear sentences during an emergency.",
          category: "clarity",
        });
      }

      if (/estoy en calle cerca tienda/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Estoy en la calle principal, frente a la tienda.",
          explanation: "Give a precise location using a street and landmark.",
          category: "clarity",
        });
      }
    } else {
      if (/need help person not respond/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I need help. There is a person who is not responding.",
          explanation: "Use two short, clear sentences during an emergency.",
          category: "clarity",
        });
      }

      if (/i am on street near store/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I am on Main Street, across from the store.",
          explanation: "Give a precise street location and landmark.",
          category: "clarity",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission056Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];
  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();
    if (learning === "es") {
      if (/que papeles necesito/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Qué documentos necesito para completar este trámite?",
          explanation: "This is more formal and specific for a government office.",
          category: "register",
        });
      }
      if (/cuanto cuesta esto/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Cuál es el costo del trámite y qué métodos de pago aceptan?",
          explanation: "Ask about both the fee and accepted payment methods.",
          category: "clarity",
        });
      }
    } else {
      if (/what papers i need/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Which documents do I need to complete this process?",
          explanation: "Use a complete and formal question at a government office.",
          category: "register",
        });
      }
      if (/how much this cost/i.test(text)) {
        corrections.push({
          original: text,
          improved: "What is the fee, and which payment methods do you accept?",
          explanation: "This asks clearly about both cost and payment.",
          category: "clarity",
        });
      }
    }
  }
  return corrections.slice(0, 3);
}


function mission057Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];
  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();
    if (learning === "es") {
      if (/que papeles necesito/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Qué documentos necesito para completar este trámite?",
          explanation: "This is more formal and specific for a government office.",
          category: "register",
        });
      }
      if (/cuanto cuesta esto/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Cuál es el costo del trámite y qué métodos de pago aceptan?",
          explanation: "Ask about both the fee and accepted payment methods.",
          category: "clarity",
        });
      }
    } else {
      if (/what papers i need/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Which documents do I need to complete this process?",
          explanation: "Use a complete and formal question at a government office.",
          category: "register",
        });
      }
      if (/how much this cost/i.test(text)) {
        corrections.push({
          original: text,
          improved: "What is the fee, and which payment methods do you accept?",
          explanation: "This asks clearly about both cost and payment.",
          category: "clarity",
        });
      }
    }
  }
  return corrections.slice(0, 3);
}


function mission058Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];
  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();
    if (learning === "es") {
      if (/que papeles necesito/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Qué documentos necesito para completar este trámite?",
          explanation: "This is more formal and specific for a government office.",
          category: "register",
        });
      }
      if (/cuanto cuesta esto/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Cuál es el costo del trámite y qué métodos de pago aceptan?",
          explanation: "Ask about both the fee and accepted payment methods.",
          category: "clarity",
        });
      }
    } else {
      if (/what papers i need/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Which documents do I need to complete this process?",
          explanation: "Use a complete and formal question at a government office.",
          category: "register",
        });
      }
      if (/how much this cost/i.test(text)) {
        corrections.push({
          original: text,
          improved: "What is the fee, and which payment methods do you accept?",
          explanation: "This asks clearly about both cost and payment.",
          category: "clarity",
        });
      }
    }
  }
  return corrections.slice(0, 3);
}


function mission059Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];
  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();
    if (learning === "es") {
      if (/que papeles necesito/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Qué documentos necesito para completar este trámite?",
          explanation: "This is more formal and specific for a government office.",
          category: "register",
        });
      }
      if (/cuanto cuesta esto/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Cuál es el costo del trámite y qué métodos de pago aceptan?",
          explanation: "Ask about both the fee and accepted payment methods.",
          category: "clarity",
        });
      }
    } else {
      if (/what papers i need/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Which documents do I need to complete this process?",
          explanation: "Use a complete and formal question at a government office.",
          category: "register",
        });
      }
      if (/how much this cost/i.test(text)) {
        corrections.push({
          original: text,
          improved: "What is the fee, and which payment methods do you accept?",
          explanation: "This asks clearly about both cost and payment.",
          category: "clarity",
        });
      }
    }
  }
  return corrections.slice(0, 3);
}


function mission060Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];
  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();
    if (learning === "es") {
      if (/que papeles necesito/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Qué documentos necesito para completar este trámite?",
          explanation: "This is more formal and specific for a government office.",
          category: "register",
        });
      }
      if (/cuanto cuesta esto/i.test(text)) {
        corrections.push({
          original: text,
          improved: "¿Cuál es el costo del trámite y qué métodos de pago aceptan?",
          explanation: "Ask about both the fee and accepted payment methods.",
          category: "clarity",
        });
      }
    } else {
      if (/what papers i need/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Which documents do I need to complete this process?",
          explanation: "Use a complete and formal question at a government office.",
          category: "register",
        });
      }
      if (/how much this cost/i.test(text)) {
        corrections.push({
          original: text,
          improved: "What is the fee, and which payment methods do you accept?",
          explanation: "This asks clearly about both cost and payment.",
          category: "clarity",
        });
      }
    }
  }
  return corrections.slice(0, 3);
}


function mission061Corrections(messages: ReviewMessage[], learning: "en" | "es"): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];
  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();
    if (learning === "es" && /mi hijo tiene problema escuela/i.test(text)) {
      corrections.push({
        original: text,
        improved: "Mi hijo está teniendo un problema en la escuela y quisiera hablar sobre cómo podemos apoyarlo.",
        explanation: "This is clearer, respectful, and solution-focused.",
        category: "clarity",
      });
    }
    if (learning === "en" && /my child have problem school/i.test(text)) {
      corrections.push({
        original: text,
        improved: "My child is having a problem at school, and I would like to discuss how we can support them.",
        explanation: "Use “is having” and frame the concern collaboratively.",
        category: "grammar",
      });
    }
  }
  return corrections.slice(0, 3);
}


function mission062Corrections(messages: ReviewMessage[], learning: "en" | "es"): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];
  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();
    if (learning === "es" && /mi hijo tiene problema escuela/i.test(text)) {
      corrections.push({
        original: text,
        improved: "Mi hijo está teniendo un problema en la escuela y quisiera hablar sobre cómo podemos apoyarlo.",
        explanation: "This is clearer, respectful, and solution-focused.",
        category: "clarity",
      });
    }
    if (learning === "en" && /my child have problem school/i.test(text)) {
      corrections.push({
        original: text,
        improved: "My child is having a problem at school, and I would like to discuss how we can support them.",
        explanation: "Use “is having” and frame the concern collaboratively.",
        category: "grammar",
      });
    }
  }
  return corrections.slice(0, 3);
}


function mission063Corrections(messages: ReviewMessage[], learning: "en" | "es"): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];
  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();
    if (learning === "es" && /mi hijo tiene problema escuela/i.test(text)) {
      corrections.push({
        original: text,
        improved: "Mi hijo está teniendo un problema en la escuela y quisiera hablar sobre cómo podemos apoyarlo.",
        explanation: "This is clearer, respectful, and solution-focused.",
        category: "clarity",
      });
    }
    if (learning === "en" && /my child have problem school/i.test(text)) {
      corrections.push({
        original: text,
        improved: "My child is having a problem at school, and I would like to discuss how we can support them.",
        explanation: "Use “is having” and frame the concern collaboratively.",
        category: "grammar",
      });
    }
  }
  return corrections.slice(0, 3);
}


function mission064Corrections(messages: ReviewMessage[], learning: "en" | "es"): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];
  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();
    if (learning === "es" && /mi hijo tiene problema escuela/i.test(text)) {
      corrections.push({
        original: text,
        improved: "Mi hijo está teniendo un problema en la escuela y quisiera hablar sobre cómo podemos apoyarlo.",
        explanation: "This is clearer, respectful, and solution-focused.",
        category: "clarity",
      });
    }
    if (learning === "en" && /my child have problem school/i.test(text)) {
      corrections.push({
        original: text,
        improved: "My child is having a problem at school, and I would like to discuss how we can support them.",
        explanation: "Use “is having” and frame the concern collaboratively.",
        category: "grammar",
      });
    }
  }
  return corrections.slice(0, 3);
}


function mission065Corrections(messages: ReviewMessage[], learning: "en" | "es"): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];
  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();
    if (learning === "es" && /mi hijo tiene problema escuela/i.test(text)) {
      corrections.push({
        original: text,
        improved: "Mi hijo está teniendo un problema en la escuela y quisiera hablar sobre cómo podemos apoyarlo.",
        explanation: "This is clearer, respectful, and solution-focused.",
        category: "clarity",
      });
    }
    if (learning === "en" && /my child have problem school/i.test(text)) {
      corrections.push({
        original: text,
        improved: "My child is having a problem at school, and I would like to discuss how we can support them.",
        explanation: "Use “is having” and frame the concern collaboratively.",
        category: "grammar",
      });
    }
  }
  return corrections.slice(0, 3);
}


function mission066Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/yo pienso esto porque si/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Desde mi punto de vista, esta opción es mejor porque ofrece beneficios más claros.",
          explanation: "Use a structured opinion phrase followed by a specific reason.",
          category: "discourse",
        });
      }

      if (/tu estas mal/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Entiendo tu punto, pero veo la situación de otra manera.",
          explanation: "This disagrees respectfully and keeps the conversation productive.",
          category: "tone",
        });
      }

      if (/quiero que aceptes/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Mi propuesta es esta, aunque estoy dispuesto a considerar una alternativa razonable.",
          explanation: "Advanced negotiation language should be firm but flexible.",
          category: "register",
        });
      }
    } else {
      if (/i think this because yes/i.test(text)) {
        corrections.push({
          original: text,
          improved: "From my point of view, this option is better because it offers clearer benefits.",
          explanation: "Use a structured opinion phrase followed by a specific reason.",
          category: "discourse",
        });
      }

      if (/you are wrong/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I understand your point, but I see the situation differently.",
          explanation: "This disagrees respectfully and keeps the discussion productive.",
          category: "tone",
        });
      }

      if (/i want you accept/i.test(text)) {
        corrections.push({
          original: text,
          improved: "This is my proposal, although I am willing to consider a reasonable alternative.",
          explanation: "Advanced negotiation language should be firm but flexible.",
          category: "register",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission067Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/yo pienso esto porque si/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Desde mi punto de vista, esta opción es mejor porque ofrece beneficios más claros.",
          explanation: "Use a structured opinion phrase followed by a specific reason.",
          category: "discourse",
        });
      }

      if (/tu estas mal/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Entiendo tu punto, pero veo la situación de otra manera.",
          explanation: "This disagrees respectfully and keeps the conversation productive.",
          category: "tone",
        });
      }

      if (/quiero que aceptes/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Mi propuesta es esta, aunque estoy dispuesto a considerar una alternativa razonable.",
          explanation: "Advanced negotiation language should be firm but flexible.",
          category: "register",
        });
      }
    } else {
      if (/i think this because yes/i.test(text)) {
        corrections.push({
          original: text,
          improved: "From my point of view, this option is better because it offers clearer benefits.",
          explanation: "Use a structured opinion phrase followed by a specific reason.",
          category: "discourse",
        });
      }

      if (/you are wrong/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I understand your point, but I see the situation differently.",
          explanation: "This disagrees respectfully and keeps the discussion productive.",
          category: "tone",
        });
      }

      if (/i want you accept/i.test(text)) {
        corrections.push({
          original: text,
          improved: "This is my proposal, although I am willing to consider a reasonable alternative.",
          explanation: "Advanced negotiation language should be firm but flexible.",
          category: "register",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission068Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/yo pienso esto porque si/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Desde mi punto de vista, esta opción es mejor porque ofrece beneficios más claros.",
          explanation: "Use a structured opinion phrase followed by a specific reason.",
          category: "discourse",
        });
      }

      if (/tu estas mal/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Entiendo tu punto, pero veo la situación de otra manera.",
          explanation: "This disagrees respectfully and keeps the conversation productive.",
          category: "tone",
        });
      }

      if (/quiero que aceptes/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Mi propuesta es esta, aunque estoy dispuesto a considerar una alternativa razonable.",
          explanation: "Advanced negotiation language should be firm but flexible.",
          category: "register",
        });
      }
    } else {
      if (/i think this because yes/i.test(text)) {
        corrections.push({
          original: text,
          improved: "From my point of view, this option is better because it offers clearer benefits.",
          explanation: "Use a structured opinion phrase followed by a specific reason.",
          category: "discourse",
        });
      }

      if (/you are wrong/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I understand your point, but I see the situation differently.",
          explanation: "This disagrees respectfully and keeps the discussion productive.",
          category: "tone",
        });
      }

      if (/i want you accept/i.test(text)) {
        corrections.push({
          original: text,
          improved: "This is my proposal, although I am willing to consider a reasonable alternative.",
          explanation: "Advanced negotiation language should be firm but flexible.",
          category: "register",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission069Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/yo pienso esto porque si/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Desde mi punto de vista, esta opción es mejor porque ofrece beneficios más claros.",
          explanation: "Use a structured opinion phrase followed by a specific reason.",
          category: "discourse",
        });
      }

      if (/tu estas mal/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Entiendo tu punto, pero veo la situación de otra manera.",
          explanation: "This disagrees respectfully and keeps the conversation productive.",
          category: "tone",
        });
      }

      if (/quiero que aceptes/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Mi propuesta es esta, aunque estoy dispuesto a considerar una alternativa razonable.",
          explanation: "Advanced negotiation language should be firm but flexible.",
          category: "register",
        });
      }
    } else {
      if (/i think this because yes/i.test(text)) {
        corrections.push({
          original: text,
          improved: "From my point of view, this option is better because it offers clearer benefits.",
          explanation: "Use a structured opinion phrase followed by a specific reason.",
          category: "discourse",
        });
      }

      if (/you are wrong/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I understand your point, but I see the situation differently.",
          explanation: "This disagrees respectfully and keeps the discussion productive.",
          category: "tone",
        });
      }

      if (/i want you accept/i.test(text)) {
        corrections.push({
          original: text,
          improved: "This is my proposal, although I am willing to consider a reasonable alternative.",
          explanation: "Advanced negotiation language should be firm but flexible.",
          category: "register",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}


function mission070Corrections(
  messages: ReviewMessage[],
  learning: "en" | "es"
): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of learnerMessages(messages)) {
    const text = message.text.trim();

    if (learning === "es") {
      if (/yo pienso esto porque si/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Desde mi punto de vista, esta opción es mejor porque ofrece beneficios más claros.",
          explanation: "Use a structured opinion phrase followed by a specific reason.",
          category: "discourse",
        });
      }

      if (/tu estas mal/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Entiendo tu punto, pero veo la situación de otra manera.",
          explanation: "This disagrees respectfully and keeps the conversation productive.",
          category: "tone",
        });
      }

      if (/quiero que aceptes/i.test(text)) {
        corrections.push({
          original: text,
          improved: "Mi propuesta es esta, aunque estoy dispuesto a considerar una alternativa razonable.",
          explanation: "Advanced negotiation language should be firm but flexible.",
          category: "register",
        });
      }
    } else {
      if (/i think this because yes/i.test(text)) {
        corrections.push({
          original: text,
          improved: "From my point of view, this option is better because it offers clearer benefits.",
          explanation: "Use a structured opinion phrase followed by a specific reason.",
          category: "discourse",
        });
      }

      if (/you are wrong/i.test(text)) {
        corrections.push({
          original: text,
          improved: "I understand your point, but I see the situation differently.",
          explanation: "This disagrees respectfully and keeps the discussion productive.",
          category: "tone",
        });
      }

      if (/i want you accept/i.test(text)) {
        corrections.push({
          original: text,
          improved: "This is my proposal, although I am willing to consider a reasonable alternative.",
          explanation: "Advanced negotiation language should be firm but flexible.",
          category: "register",
        });
      }
    }
  }

  return corrections.slice(0, 3);
}

function assistanceInsight(counts: AssistanceCounts) {
  const total =
    counts.hints + counts.translations + counts.repeats + counts.slows;

  if (total === 0) {
    return "You completed the mission without using assistance.";
  }

  const ranked = [
    ["hints", counts.hints],
    ["translations", counts.translations],
    ["repeats", counts.repeats],
    ["slow replays", counts.slows],
  ].sort((a, b) => Number(b[1]) - Number(a[1]));

  const [name, value] = ranked[0];
  return `You used ${name} the most (${value} time${
    Number(value) === 1 ? "" : "s"
  }).`;
}

function nextPracticeForMission(
  missionId: string,
  learning: "en" | "es",
  assistance: AssistanceCounts,
  corrections: ReviewCorrection[]
) {
  const next: string[] = [];

  if (assistance.translations > 0) {
    next.push(
      learning === "es"
        ? "Repeat the mission using less translation support."
        : "Repeat the mission using less Spanish support."
    );
  }

  if (assistance.repeats > 0 || assistance.slows > 0) {
    next.push("Repeat one short listening exchange at normal speed.");
  }

  if (missionId.startsWith("002")) {
    next.push(
      learning === "es"
        ? "Practice a polite order with “Quisiera…” or “Me gustaría…”."
        : "Practice a polite order with “I'd like…” or “Can I have…?”"
    );
  } else {
    next.push(
      learning === "es"
        ? "Repeat your introduction with one extra sentence."
        : "Repeat your introduction with one extra sentence."
    );
  }

  if (corrections.length > 0) {
    next.push("Say the improved phrase aloud once before your next mission.");
  }

  return Array.from(new Set(next)).slice(0, 3);
}

export function buildGenericConversationReview(
  context: ReviewContext
): ConversationReview {
  const mission = missionCatalog.find(
    (item) => item.id === context.missionId
  );

  const corrections = context.missionId.startsWith("066")
    ? mission066Corrections(context.messages, context.learning)
    : context.missionId.startsWith("067")
    ? mission067Corrections(context.messages, context.learning)
    : context.missionId.startsWith("068")
    ? mission068Corrections(context.messages, context.learning)
    : context.missionId.startsWith("069")
    ? mission069Corrections(context.messages, context.learning)
    : context.missionId.startsWith("070")
    ? mission070Corrections(context.messages, context.learning)
    : context.missionId.startsWith("061")
    ? mission061Corrections(context.messages, context.learning)
    : context.missionId.startsWith("062")
    ? mission062Corrections(context.messages, context.learning)
    : context.missionId.startsWith("063")
    ? mission063Corrections(context.messages, context.learning)
    : context.missionId.startsWith("064")
    ? mission064Corrections(context.messages, context.learning)
    : context.missionId.startsWith("065")
    ? mission065Corrections(context.messages, context.learning)
    : context.missionId.startsWith("056")
    ? mission056Corrections(context.messages, context.learning)
    : context.missionId.startsWith("057")
    ? mission057Corrections(context.messages, context.learning)
    : context.missionId.startsWith("058")
    ? mission058Corrections(context.messages, context.learning)
    : context.missionId.startsWith("059")
    ? mission059Corrections(context.messages, context.learning)
    : context.missionId.startsWith("060")
    ? mission060Corrections(context.messages, context.learning)
    : context.missionId.startsWith("051")
    ? mission051Corrections(context.messages, context.learning)
    : context.missionId.startsWith("052")
    ? mission052Corrections(context.messages, context.learning)
    : context.missionId.startsWith("053")
    ? mission053Corrections(context.messages, context.learning)
    : context.missionId.startsWith("054")
    ? mission054Corrections(context.messages, context.learning)
    : context.missionId.startsWith("055")
    ? mission055Corrections(context.messages, context.learning)
    : context.missionId.startsWith("046")
    ? mission046Corrections(context.messages, context.learning)
    : context.missionId.startsWith("047")
    ? mission047Corrections(context.messages, context.learning)
    : context.missionId.startsWith("048")
    ? mission048Corrections(context.messages, context.learning)
    : context.missionId.startsWith("049")
    ? mission049Corrections(context.messages, context.learning)
    : context.missionId.startsWith("050")
    ? mission050Corrections(context.messages, context.learning)
    : context.missionId.startsWith("041")
    ? mission041Corrections(context.messages, context.learning)
    : context.missionId.startsWith("042")
    ? mission042Corrections(context.messages, context.learning)
    : context.missionId.startsWith("043")
    ? mission043Corrections(context.messages, context.learning)
    : context.missionId.startsWith("044")
    ? mission044Corrections(context.messages, context.learning)
    : context.missionId.startsWith("045")
    ? mission045Corrections(context.messages, context.learning)
    : context.missionId.startsWith("036")
    ? mission036Corrections(context.messages, context.learning)
    : context.missionId.startsWith("037")
    ? mission037Corrections(context.messages, context.learning)
    : context.missionId.startsWith("038")
    ? mission038Corrections(context.messages, context.learning)
    : context.missionId.startsWith("039")
    ? mission039Corrections(context.messages, context.learning)
    : context.missionId.startsWith("040")
    ? mission040Corrections(context.messages, context.learning)
    : context.missionId.startsWith("031")
    ? mission031Corrections(context.messages, context.learning)
    : context.missionId.startsWith("032")
    ? mission032Corrections(context.messages, context.learning)
    : context.missionId.startsWith("033")
    ? mission033Corrections(context.messages, context.learning)
    : context.missionId.startsWith("034")
    ? mission034Corrections(context.messages, context.learning)
    : context.missionId.startsWith("035")
    ? mission035Corrections(context.messages, context.learning)
    : context.missionId.startsWith("030")
    ? mission030Corrections(context.messages, context.learning)
    : context.missionId.startsWith("029")
    ? mission029Corrections(context.messages, context.learning)
    : context.missionId.startsWith("028")
    ? mission028Corrections(context.messages, context.learning)
    : context.missionId.startsWith("027")
    ? mission027Corrections(context.messages, context.learning)
    : context.missionId.startsWith("026")
    ? mission026Corrections(context.messages, context.learning)
    : context.missionId.startsWith("025")
    ? mission025Corrections(context.messages, context.learning)
    : context.missionId.startsWith("024")
    ? mission024Corrections(context.messages, context.learning)
    : context.missionId.startsWith("023")
    ? mission023Corrections(context.messages, context.learning)
    : context.missionId.startsWith("022")
    ? mission022Corrections(context.messages, context.learning)
    : context.missionId.startsWith("021")
    ? mission021Corrections(context.messages, context.learning)
    : context.missionId.startsWith("020")
    ? mission020Corrections(context.messages, context.learning)
    : context.missionId.startsWith("019")
    ? mission019Corrections(context.messages, context.learning)
    : context.missionId.startsWith("018")
    ? mission018Corrections(context.messages, context.learning)
    : context.missionId.startsWith("017")
    ? mission017Corrections(context.messages, context.learning)
    : context.missionId.startsWith("016")
    ? mission016Corrections(context.messages, context.learning)
    : context.missionId.startsWith("015")
    ? mission015Corrections(context.messages, context.learning)
    : context.missionId.startsWith("014")
    ? mission014Corrections(context.messages, context.learning)
    : context.missionId.startsWith("013")
    ? mission013Corrections(context.messages, context.learning)
    : context.missionId.startsWith("012")
    ? mission012Corrections(context.messages, context.learning)
    : context.missionId.startsWith("011")
    ? mission011Corrections(context.messages, context.learning)
    : context.missionId.startsWith("010")
    ? mission010Corrections(context.messages, context.learning)
    : context.missionId.startsWith("009")
    ? mission009Corrections(context.messages, context.learning)
    : context.missionId.startsWith("008")
    ? mission008Corrections(context.messages, context.learning)
    : context.missionId.startsWith("007")
    ? mission007Corrections(context.messages, context.learning)
    : context.missionId.startsWith("006")
    ? mission006Corrections(context.messages, context.learning)
    : context.missionId.startsWith("005")
    ? mission005Corrections(context.messages, context.learning)
    : context.missionId.startsWith("004")
    ? mission004Corrections(context.messages, context.learning)
    : context.missionId.startsWith("003")
    ? mission003Corrections(context.messages, context.learning)
    : context.missionId.startsWith("002")
    ? mission002Corrections(context.messages, context.learning)
    : mission001Corrections(context.messages, context.learning);

  const title = mission?.title ?? "Mission";

  const strengths = context.missionId.startsWith("066")
    ? [
        "You organized your ideas clearly and supported them with reasons.",
        "You handled disagreement using calm and respectful language.",
        "You summarized the outcome and next steps effectively.",
      ]
    : context.missionId.startsWith("067")
    ? [
        "You organized your ideas clearly and supported them with reasons.",
        "You handled disagreement using calm and respectful language.",
        "You summarized the outcome and next steps effectively.",
      ]
    : context.missionId.startsWith("068")
    ? [
        "You organized your ideas clearly and supported them with reasons.",
        "You handled disagreement using calm and respectful language.",
        "You summarized the outcome and next steps effectively.",
      ]
    : context.missionId.startsWith("069")
    ? [
        "You organized your ideas clearly and supported them with reasons.",
        "You handled disagreement using calm and respectful language.",
        "You summarized the outcome and next steps effectively.",
      ]
    : context.missionId.startsWith("070")
    ? [
        "You organized your ideas clearly and supported them with reasons.",
        "You handled disagreement using calm and respectful language.",
        "You summarized the outcome and next steps effectively.",
      ]
    : context.missionId.startsWith("061")
    ? [
        "You communicated respectfully with school staff.",
        "You focused on facts, support, and clear next steps.",
        "You confirmed a practical follow-up plan.",
      ]
    : context.missionId.startsWith("062")
    ? [
        "You communicated respectfully with school staff.",
        "You focused on facts, support, and clear next steps.",
        "You confirmed a practical follow-up plan.",
      ]
    : context.missionId.startsWith("063")
    ? [
        "You communicated respectfully with school staff.",
        "You focused on facts, support, and clear next steps.",
        "You confirmed a practical follow-up plan.",
      ]
    : context.missionId.startsWith("064")
    ? [
        "You communicated respectfully with school staff.",
        "You focused on facts, support, and clear next steps.",
        "You confirmed a practical follow-up plan.",
      ]
    : context.missionId.startsWith("065")
    ? [
        "You communicated respectfully with school staff.",
        "You focused on facts, support, and clear next steps.",
        "You confirmed a practical follow-up plan.",
      ]
    : context.missionId.startsWith("056")
    ? [
        "You used clear and respectful language with the clerk.",
        "You asked specific questions about documents and requirements.",
        "You confirmed the process and next steps accurately.",
      ]
    : context.missionId.startsWith("057")
    ? [
        "You used clear and respectful language with the clerk.",
        "You asked specific questions about documents and requirements.",
        "You confirmed the process and next steps accurately.",
      ]
    : context.missionId.startsWith("058")
    ? [
        "You used clear and respectful language with the clerk.",
        "You asked specific questions about documents and requirements.",
        "You confirmed the process and next steps accurately.",
      ]
    : context.missionId.startsWith("059")
    ? [
        "You used clear and respectful language with the clerk.",
        "You asked specific questions about documents and requirements.",
        "You confirmed the process and next steps accurately.",
      ]
    : context.missionId.startsWith("060")
    ? [
        "You used clear and respectful language with the clerk.",
        "You asked specific questions about documents and requirements.",
        "You confirmed the process and next steps accurately.",
      ]
    : context.missionId.startsWith("051")
    ? [
        "You communicated the emergency clearly and directly.",
        "You provided location and safety details in the correct order.",
        "You stayed calm and followed the response process.",
      ]
    : context.missionId.startsWith("052")
    ? [
        "You communicated the emergency clearly and directly.",
        "You provided location and safety details in the correct order.",
        "You stayed calm and followed the response process.",
      ]
    : context.missionId.startsWith("053")
    ? [
        "You communicated the emergency clearly and directly.",
        "You provided location and safety details in the correct order.",
        "You stayed calm and followed the response process.",
      ]
    : context.missionId.startsWith("054")
    ? [
        "You communicated the emergency clearly and directly.",
        "You provided location and safety details in the correct order.",
        "You stayed calm and followed the response process.",
      ]
    : context.missionId.startsWith("055")
    ? [
        "You communicated the emergency clearly and directly.",
        "You provided location and safety details in the correct order.",
        "You stayed calm and followed the response process.",
      ]
    : context.missionId.startsWith("046")
    ? [
        "You used friendly and natural social language.",
        "You asked appropriate follow-up questions.",
        "You completed the conversation with confidence and politeness.",
      ]
    : context.missionId.startsWith("047")
    ? [
        "You used friendly and natural social language.",
        "You asked appropriate follow-up questions.",
        "You completed the conversation with confidence and politeness.",
      ]
    : context.missionId.startsWith("048")
    ? [
        "You used friendly and natural social language.",
        "You asked appropriate follow-up questions.",
        "You completed the conversation with confidence and politeness.",
      ]
    : context.missionId.startsWith("049")
    ? [
        "You used friendly and natural social language.",
        "You asked appropriate follow-up questions.",
        "You completed the conversation with confidence and politeness.",
      ]
    : context.missionId.startsWith("050")
    ? [
        "You used friendly and natural social language.",
        "You asked appropriate follow-up questions.",
        "You completed the conversation with confidence and politeness.",
      ]
    : context.missionId.startsWith("041")
    ? [
        "You used clear language for a realistic housing situation.",
        "You asked appropriate questions and confirmed important details.",
        "You completed the conversation politely and professionally.",
      ]
    : context.missionId.startsWith("042")
    ? [
        "You used clear language for a realistic housing situation.",
        "You asked appropriate questions and confirmed important details.",
        "You completed the conversation politely and professionally.",
      ]
    : context.missionId.startsWith("043")
    ? [
        "You used clear language for a realistic housing situation.",
        "You asked appropriate questions and confirmed important details.",
        "You completed the conversation politely and professionally.",
      ]
    : context.missionId.startsWith("044")
    ? [
        "You used clear language for a realistic housing situation.",
        "You asked appropriate questions and confirmed important details.",
        "You completed the conversation politely and professionally.",
      ]
    : context.missionId.startsWith("045")
    ? [
        "You used clear language for a realistic housing situation.",
        "You asked appropriate questions and confirmed important details.",
        "You completed the conversation politely and professionally.",
      ]
    : context.missionId.startsWith("036")
    ? ["You used clear banking language.", "You confirmed important financial details.", "You completed the interaction securely and politely."]
    : context.missionId.startsWith("037")
    ? ["You used clear banking language.", "You confirmed important financial details.", "You completed the interaction securely and politely."]
    : context.missionId.startsWith("038")
    ? ["You used clear banking language.", "You confirmed important financial details.", "You completed the interaction securely and politely."]
    : context.missionId.startsWith("039")
    ? ["You used clear banking language.", "You confirmed important financial details.", "You completed the interaction securely and politely."]
    : context.missionId.startsWith("040")
    ? ["You used clear banking language.", "You confirmed important financial details.", "You completed the interaction securely and politely."]
    : context.missionId.startsWith("031")
    ? [
        "You communicated clearly in a realistic workplace situation.",
        "You used professional tone and appropriate workplace etiquette.",
        "You confirmed the next step and closed the conversation politely.",
      ]
    : context.missionId.startsWith("032")
    ? [
        "You communicated clearly in a realistic workplace situation.",
        "You used professional tone and appropriate workplace etiquette.",
        "You confirmed the next step and closed the conversation politely.",
      ]
    : context.missionId.startsWith("033")
    ? [
        "You communicated clearly in a realistic workplace situation.",
        "You used professional tone and appropriate workplace etiquette.",
        "You confirmed the next step and closed the conversation politely.",
      ]
    : context.missionId.startsWith("034")
    ? [
        "You communicated clearly in a realistic workplace situation.",
        "You used professional tone and appropriate workplace etiquette.",
        "You confirmed the next step and closed the conversation politely.",
      ]
    : context.missionId.startsWith("035")
    ? [
        "You communicated clearly in a realistic workplace situation.",
        "You used professional tone and appropriate workplace etiquette.",
        "You confirmed the next step and closed the conversation politely.",
      ]
    : context.missionId.startsWith("030")
    ? [
        "You clearly explained the pharmacy problem and provided key details.",
        "You requested a specific resolution and chose a follow-up method.",
        "You asked about escalation and confirmed the next step politely.",
      ]
    : context.missionId.startsWith("029")
    ? [
        "You asked clear questions about the dose and timing.",
        "You checked food, missed-dose, and side-effect instructions.",
        "You confirmed storage instructions and summarized the plan.",
      ]
    : context.missionId.startsWith("028")
    ? [
        "You clearly requested and verified the prescription.",
        "You handled payment and pharmacist questions appropriately.",
        "You completed the pickup politely.",
      ]
    : context.missionId.startsWith("027")
    ? [
        "You clearly described the main symptom and how long it had lasted.",
        "You rated the severity and answered questions about related symptoms.",
        "You explained medication use and confirmed the next step.",
      ]
    : context.missionId.startsWith("026")
    ? [
        "You clearly requested a medical appointment and explained the reason.",
        "You selected a suitable date and time from the available options.",
        "You handled insurance or self-pay details and confirmed the appointment.",
      ]
    : context.missionId.startsWith("025")
    ? [
        "You started the hotel checkout clearly and provided the room number.",
        "You reviewed the bill and handled an additional charge appropriately.",
        "You confirmed the deposit refund, receipt, and luggage options.",
      ]
    : context.missionId.startsWith("024")
    ? [
        "You clearly reported the hotel-room problem.",
        "You explained the urgency and selected a practical solution.",
        "You confirmed access or room-change details and closed politely.",
      ]
    : context.missionId.startsWith("023")
    ? [
        "You clearly explained that you had a hotel reservation.",
        "You handled the ID and deposit questions correctly.",
        "You asked for useful hotel information and completed check-in politely.",
      ]
    : context.missionId.startsWith("022")
    ? [
        "You clearly requested a ride and stated the destination.",
        "You provided a pickup location and time.",
        "You confirmed the fare and payment method.",
      ]
    : context.missionId.startsWith("021")
    ? [
        "You identified the correct public transportation route.",
        "You asked about the fare and selected a payment method.",
        "You confirmed the stop and transfer details before traveling.",
      ]
    : context.missionId.startsWith("020")
    ? [
        "You followed and repeated a two-step route.",
        "You used clarification language when needed.",
        "You confirmed the destination, landmark, and walking time.",
      ]
    : context.missionId.startsWith("019")
    ? [
        "You asked for directions clearly and politely.",
        "You confirmed a landmark or requested clarification.",
        "You checked the walking time and repeated the key direction.",
      ]
    : context.missionId.startsWith("015")
    ? [
        "You asked clearly for a clothing size.",
        "You used fitting-room language appropriately.",
        "You described the fit and made a final purchase decision.",
      ]
    : context.missionId.startsWith("014")
    ? [
        "You asked the price clearly and politely.",
        "You confirmed the dollar amount you heard.",
        "You responded naturally when offered a cheaper option.",
      ]
    : context.missionId.startsWith("013")
    ? [
        "You asked clearly whether the product was in stock.",
        "You adapted to an unexpected availability response.",
        "You asked a useful follow-up and stated a shopping preference.",
      ]
    : context.missionId.startsWith("012")
    ? [
        "You asked a clear comparison question.",
        "You understood the difference in price, size, and warranty.",
        "You made a purchase decision and explained your reason.",
      ]
    : context.missionId.startsWith("011")
    ? [
        "You got the employee's attention politely.",
        "You asked where the item was located.",
        "You confirmed the aisle and shelf directions before closing.",
      ]
    : context.missionId.startsWith("010")
    ? [
        "You requested the check politely.",
        "You understood the total and selected a payment method.",
        "You handled the receipt and closing naturally.",
      ]
    : context.missionId.startsWith("009")
    ? [
        "You identified the order mistake clearly.",
        "You confirmed what the correct order should be.",
        "You accepted the solution politely and completed the repair conversation.",
      ]
    : context.missionId.startsWith("008")
    ? [
        "You asked clearly about an ingredient.",
        "You used the answer to make a safe food decision.",
        "You kept or changed the order appropriately.",
      ]
    : context.missionId.startsWith("007")
    ? [
        "You placed a complete breakfast order.",
        "You answered preparation and quantity questions.",
        "You confirmed a drink choice and completed the order.",
      ]
    : context.missionId.startsWith("006")
    ? [
        "You made a clear invitation.",
        "You chose a day and time.",
        "You confirmed the final plan naturally.",
      ]
    : context.missionId.startsWith("005")
    ? [
        "You asked for personal information naturally.",
        "You repeated a phone number to confirm listening accuracy.",
        "You shared and confirmed number information.",
      ]
    : context.missionId.startsWith("004")
    ? [
        "You asked for an important location.",
        "You understood or clarified a short direction.",
        "You repeated the route back to confirm understanding.",
      ]
    : context.missionId.startsWith("003")
    ? [
        "You repeated your introduction in a different social context.",
        "You shared where you're from.",
        "You asked a question back and kept the conversation two-sided.",
      ]
    : context.missionId.startsWith("002")
    ? [
        "You completed a real-world ordering exchange.",
        "You responded to follow-up questions instead of using one memorized sentence.",
        "You completed the interaction through payment.",
      ]
    : [
        "You completed a basic introduction.",
        "You responded to a simple social question.",
        "You stayed in the conversation through the full mission.",
      ];

  return {
    missionId: context.missionId,
    summary: `You completed ${title} and reached the mission goal.`,
    strengths,
    corrections,
    nextPractice: nextPracticeForMission(
      context.missionId,
      context.learning,
      context.assistance,
      corrections
    ),
    assistanceInsight: assistanceInsight(context.assistance),
  };
}

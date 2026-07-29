import { ScenarioDefinition } from "../../services/scenario/types";

export const mission014Scenario: ScenarioDefinition = {
  missionIdPrefix: "014",
  title: "Ask the Price",
  speaker: "staff",
  estimatedMinutes: 4,
  xp: 180,
  objectiveCount: 4,
  variants: {
    es: {
      opening:
        "Ves una mochila sin etiqueta de precio. Pregunta cuánto cuesta.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "ask_price",
          retryPrompt:
            "Pregunta el precio, por ejemplo: “Disculpe, ¿cuánto cuesta esta mochila?”",
          responseSelection: "random_match",
          responses: [
            {
              id: "price_2499",
              rule: {
                type: "contains_any",
                values: ["cuánto cuesta", "cuanto cuesta", "qué precio", "que precio", "cuánto vale", "cuanto vale"],
              },
              reply:
                "La mochila cuesta $24.99. Está en oferta esta semana.",
              nextStepId: "confirm_price",
              objectiveIds: ["ask_price"],
              evidenceTags: ["price_question", "price_24_99"],
              memoryUpdates: { item: "mochila", price: "$24.99" },
            },
            {
              id: "price_3999",
              rule: {
                type: "contains_any",
                values: ["cuánto cuesta", "cuanto cuesta", "qué precio", "que precio", "cuánto vale", "cuanto vale"],
              },
              reply:
                "La mochila cuesta $39.99 e incluye una garantía de un año.",
              nextStepId: "confirm_price",
              objectiveIds: ["ask_price"],
              evidenceTags: ["price_question", "price_39_99"],
              memoryUpdates: { item: "mochila", price: "$39.99" },
            },
            {
              id: "price_5299",
              rule: {
                type: "contains_any",
                values: ["cuánto cuesta", "cuanto cuesta", "qué precio", "que precio", "cuánto vale", "cuanto vale"],
              },
              reply:
                "La mochila cuesta $52.99 porque es resistente al agua.",
              nextStepId: "confirm_price",
              objectiveIds: ["ask_price"],
              evidenceTags: ["price_question", "price_52_99"],
              memoryUpdates: { item: "mochila", price: "$52.99" },
            },
          ],
        },
        {
          id: "confirm_price",
          retryPrompt:
            "Confirma el precio que escuchaste, por ejemplo: “¿Dijo $24.99?”",
          responses: [
            {
              id: "confirm_heard_price",
              rule: {
                type: "contains_any",
                values: ["24.99", "39.99", "52.99", "dijo", "ese es el precio", "correcto"],
              },
              reply:
                "Sí, correcto. El precio de la {{item}} es {{price}}. ¿Quieres saber si hay una opción más barata?",
              nextStepId: "respond_to_offer",
              objectiveIds: ["confirm_price"],
              evidenceTags: ["number_comprehension", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "respond_to_offer",
          retryPrompt:
            "Acepta o rechaza la oferta de ver una opción más barata.",
          responses: [
            {
              id: "ask_cheaper_option",
              rule: {
                type: "contains_any",
                values: ["sí", "si", "más barata", "mas barata", "otra opción", "otra opcion"],
              },
              reply:
                "Sí. Tenemos una mochila más pequeña por $19.99.",
              nextStepId: "close_interaction",
              objectiveIds: ["respond_to_offer"],
              evidenceTags: ["alternative_price", "shopping_follow_up"],
            },
            {
              id: "decline_option",
              rule: {
                type: "contains_any",
                values: ["no gracias", "no, gracias", "está bien", "esta bien", "me llevo esta"],
              },
              reply:
                "Perfecto. Puedes llevar la mochila a la caja.",
              nextStepId: "close_interaction",
              objectiveIds: ["respond_to_offer"],
              evidenceTags: ["polite_decline", "purchase_intent"],
            },
          ],
        },
        {
          id: "close_interaction",
          retryPrompt:
            "Agradece y cierra la conversación.",
          responses: [
            {
              id: "valid_closing",
              rule: {
                type: "contains_any",
                values: ["gracias", "muchas gracias", "perfecto", "se lo agradezco"],
              },
              reply:
                "Con gusto. Que tengas buenas compras.",
              completeMission: true,
              objectiveIds: ["close_interaction"],
              evidenceTags: ["social_closing", "price_conversation_complete"],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "You see a backpack without a price tag. Ask how much it costs.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "ask_price",
          retryPrompt:
            "Ask the price, for example: “Excuse me, how much is this backpack?”",
          responseSelection: "random_match",
          responses: [
            {
              id: "price_2499",
              rule: {
                type: "contains_any",
                values: ["how much is", "how much does", "what is the price", "what's the price", "whats the price"],
              },
              reply:
                "The backpack is $24.99. It's on sale this week.",
              nextStepId: "confirm_price",
              objectiveIds: ["ask_price"],
              evidenceTags: ["price_question", "price_24_99"],
              memoryUpdates: { item: "backpack", price: "$24.99" },
            },
            {
              id: "price_3999",
              rule: {
                type: "contains_any",
                values: ["how much is", "how much does", "what is the price", "what's the price", "whats the price"],
              },
              reply:
                "The backpack is $39.99 and includes a one-year warranty.",
              nextStepId: "confirm_price",
              objectiveIds: ["ask_price"],
              evidenceTags: ["price_question", "price_39_99"],
              memoryUpdates: { item: "backpack", price: "$39.99" },
            },
            {
              id: "price_5299",
              rule: {
                type: "contains_any",
                values: ["how much is", "how much does", "what is the price", "what's the price", "whats the price"],
              },
              reply:
                "The backpack is $52.99 because it's water-resistant.",
              nextStepId: "confirm_price",
              objectiveIds: ["ask_price"],
              evidenceTags: ["price_question", "price_52_99"],
              memoryUpdates: { item: "backpack", price: "$52.99" },
            },
          ],
        },
        {
          id: "confirm_price",
          retryPrompt:
            "Confirm the price you heard, for example: “Did you say $24.99?”",
          responses: [
            {
              id: "confirm_heard_price",
              rule: {
                type: "contains_any",
                values: ["24.99", "39.99", "52.99", "did you say", "that's the price", "thats the price", "correct"],
              },
              reply:
                "Yes, that's correct. The {{item}} is {{price}}. Would you like to see a cheaper option?",
              nextStepId: "respond_to_offer",
              objectiveIds: ["confirm_price"],
              evidenceTags: ["number_comprehension", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "respond_to_offer",
          retryPrompt:
            "Accept or decline the offer to see a cheaper option.",
          responses: [
            {
              id: "ask_cheaper_option",
              rule: {
                type: "contains_any",
                values: ["yes", "cheaper", "another option", "less expensive"],
              },
              reply:
                "Yes. We have a smaller backpack for $19.99.",
              nextStepId: "close_interaction",
              objectiveIds: ["respond_to_offer"],
              evidenceTags: ["alternative_price", "shopping_follow_up"],
            },
            {
              id: "decline_option",
              rule: {
                type: "contains_any",
                values: ["no thanks", "no, thanks", "that's okay", "thats okay", "i'll take this one", "ill take this one"],
              },
              reply:
                "Perfect. You can take the backpack to the register.",
              nextStepId: "close_interaction",
              objectiveIds: ["respond_to_offer"],
              evidenceTags: ["polite_decline", "purchase_intent"],
            },
          ],
        },
        {
          id: "close_interaction",
          retryPrompt:
            "Thank the employee and close the conversation.",
          responses: [
            {
              id: "valid_closing",
              rule: {
                type: "contains_any",
                values: ["thank you", "thanks", "perfect", "i appreciate it"],
              },
              reply:
                "You're welcome. Enjoy your shopping.",
              completeMission: true,
              objectiveIds: ["close_interaction"],
              evidenceTags: ["social_closing", "price_conversation_complete"],
            },
          ],
        },
      ],
    },
  },
};

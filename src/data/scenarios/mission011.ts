import { ScenarioDefinition } from "../../services/scenario/types";

export const mission011Scenario: ScenarioDefinition = {
  missionIdPrefix: "011",
  title: "Find an Item in a Store",
  speaker: "staff",
  estimatedMinutes: 6,
  xp: 180,
  objectiveCount: 4,
  variants: {
    es: {
      opening:
        "Estás en una tienda buscando leche, pero no la encuentras. Pide ayuda con cortesía.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "ask_for_help",
          retryPrompt:
            "Pide ayuda, por ejemplo: “Disculpe, ¿me puede ayudar?”",
          responses: [
            {
              id: "valid_help_request",
              rule: {
                type: "contains_any",
                values: [
                  "disculpe",
                  "me puede ayudar",
                  "puede ayudarme",
                  "necesito ayuda",
                ],
              },
              reply:
                "Claro. ¿Qué estás buscando?",
              nextStepId: "name_item",
              objectiveIds: ["ask_for_help"],
              evidenceTags: [
                "polite_attention_getter",
                "help_request",
              ],
            },
          ],
        },
        {
          id: "name_item",
          retryPrompt:
            "Di qué buscas, por ejemplo: “Estoy buscando la leche.”",
          responses: [
            {
              id: "ask_for_milk",
              rule: {
                type: "contains_any",
                values: [
                  "busco la leche",
                  "estoy buscando la leche",
                  "dónde está la leche",
                  "donde esta la leche",
                  "leche",
                ],
              },
              reply:
                "La leche está en el pasillo 5, en la sección refrigerada, al lado del yogur.",
              nextStepId: "confirm_directions",
              objectiveIds: ["name_item"],
              evidenceTags: [
                "store_vocabulary",
                "location_question",
              ],
            },
          ],
        },
        {
          id: "confirm_directions",
          retryPrompt:
            "Confirma que entendiste, por ejemplo: “¿Pasillo 5, al lado del yogur?”",
          responses: [
            {
              id: "valid_direction_confirmation",
              rule: {
                type: "contains_any",
                values: [
                  "pasillo 5",
                  "al lado del yogur",
                  "sección refrigerada",
                  "seccion refrigerada",
                  "entendido",
                  "ya entendí",
                  "ya entendi",
                ],
              },
              reply:
                "Sí, exactamente. Está en el estante de abajo.",
              nextStepId: "close_interaction",
              objectiveIds: ["confirm_directions"],
              evidenceTags: [
                "direction_comprehension",
                "confirmation",
              ],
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
                values: [
                  "gracias",
                  "muchas gracias",
                  "perfecto",
                  "ya lo encontré",
                  "ya lo encontre",
                ],
              },
              reply:
                "Con gusto. Que tengas buenas compras.",
              completeMission: true,
              objectiveIds: ["close_interaction"],
              evidenceTags: [
                "social_closing",
                "shopping_navigation_complete",
              ],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "You're in a store looking for milk, but you can't find it. Ask for help politely.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "ask_for_help",
          retryPrompt:
            "Ask for help, for example: “Excuse me, can you help me?”",
          responses: [
            {
              id: "valid_help_request",
              rule: {
                type: "contains_any",
                values: [
                  "excuse me",
                  "can you help me",
                  "could you help me",
                  "i need help",
                ],
              },
              reply:
                "Of course. What are you looking for?",
              nextStepId: "name_item",
              objectiveIds: ["ask_for_help"],
              evidenceTags: [
                "polite_attention_getter",
                "help_request",
              ],
            },
          ],
        },
        {
          id: "name_item",
          retryPrompt:
            "Say what you're looking for, for example: “I'm looking for the milk.”",
          responses: [
            {
              id: "ask_for_milk",
              rule: {
                type: "contains_any",
                values: [
                  "i'm looking for the milk",
                  "im looking for the milk",
                  "where is the milk",
                  "where can i find the milk",
                  "milk",
                ],
              },
              reply:
                "The milk is in aisle 5, in the refrigerated section, next to the yogurt.",
              nextStepId: "confirm_directions",
              objectiveIds: ["name_item"],
              evidenceTags: [
                "store_vocabulary",
                "location_question",
              ],
            },
          ],
        },
        {
          id: "confirm_directions",
          retryPrompt:
            "Confirm what you heard, for example: “Aisle 5, next to the yogurt?”",
          responses: [
            {
              id: "valid_direction_confirmation",
              rule: {
                type: "contains_any",
                values: [
                  "aisle 5",
                  "next to the yogurt",
                  "refrigerated section",
                  "got it",
                  "i understand",
                ],
              },
              reply:
                "Yes, exactly. It's on the bottom shelf.",
              nextStepId: "close_interaction",
              objectiveIds: ["confirm_directions"],
              evidenceTags: [
                "direction_comprehension",
                "confirmation",
              ],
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
                values: [
                  "thank you",
                  "thanks",
                  "perfect",
                  "i found it",
                ],
              },
              reply:
                "You're welcome. Enjoy your shopping.",
              completeMission: true,
              objectiveIds: ["close_interaction"],
              evidenceTags: [
                "social_closing",
                "shopping_navigation_complete",
              ],
            },
          ],
        },
      ],
    },
  },
};

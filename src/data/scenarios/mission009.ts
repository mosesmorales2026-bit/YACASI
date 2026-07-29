import { ScenarioDefinition } from "../../services/scenario/types";

export const mission009Scenario: ScenarioDefinition = {
  missionIdPrefix: "009",
  title: "Fix a Wrong Order",
  speaker: "staff",
  estimatedMinutes: 6,
  xp: 170,
  objectiveCount: 4,
  variants: {
    es: {
      opening:
        "La mesera trae huevos y café, pero tú pediste panqueques y jugo. Explica el problema con cortesía.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "identify_problem",
          retryPrompt:
            "Explica el error, por ejemplo: “Perdón, creo que hay un error. Pedí panqueques y jugo.”",
          responses: [
            {
              id: "wrong_food",
              rule: {
                type: "contains_any",
                values: [
                  "pedí panqueques",
                  "pedi panqueques",
                  "ordené panqueques",
                  "ordene panqueques",
                  "quería panqueques",
                  "queria panqueques",
                  "hay un error",
                  "esta no es mi orden",
                  "esta no es mi orden",
                ],
              },
              reply:
                "Lo siento mucho. Entiendo que pediste panqueques. ¿También pediste jugo en vez de café?",
              nextStepId: "confirm_full_correction",
              objectiveIds: ["identify_problem"],
              evidenceTags: [
                "polite_correction",
                "problem_identification",
              ],
            },
            {
              id: "wrong_drink",
              rule: {
                type: "contains_any",
                values: [
                  "pedí jugo",
                  "pedi jugo",
                  "ordené jugo",
                  "ordene jugo",
                  "quería jugo",
                  "queria jugo",
                  "no pedí café",
                  "no pedi cafe",
                  "café está mal",
                  "cafe esta mal",
                ],
              },
              reply:
                "Lo siento. Voy a cambiar el café por jugo. ¿La comida está correcta?",
              nextStepId: "confirm_food_status",
              objectiveIds: ["identify_problem"],
              evidenceTags: [
                "polite_correction",
                "order_repair",
              ],
            },
          ],
        },
        {
          id: "confirm_full_correction",
          retryPrompt:
            "Confirma la orden correcta, por ejemplo: “Sí, pedí panqueques y jugo.”",
          responses: [
            {
              id: "confirm_both_items",
              rule: {
                type: "contains_any",
                values: [
                  "sí, pedí panqueques y jugo",
                  "si, pedi panqueques y jugo",
                  "panqueques y jugo",
                  "esa es mi orden",
                  "correcto",
                  "sí, correcto",
                  "si, correcto",
                ],
              },
              reply:
                "Gracias por aclararlo. Voy a traer los panqueques y el jugo ahora mismo.",
              nextStepId: "accept_solution",
              objectiveIds: ["confirm_correct_order"],
              evidenceTags: [
                "order_confirmation",
                "clarification",
              ],
            },
          ],
        },
        {
          id: "confirm_food_status",
          retryPrompt:
            "Aclara si la comida también está incorrecta.",
          responses: [
            {
              id: "food_also_wrong",
              rule: {
                type: "contains_any",
                values: [
                  "también está mal",
                  "tambien esta mal",
                  "también pedí panqueques",
                  "tambien pedi panqueques",
                  "pedí panqueques",
                  "pedi panqueques",
                  "la comida está mal",
                  "la comida esta mal",
                ],
              },
              reply:
                "Entendido. Cambiaré los huevos por panqueques y traeré jugo.",
              nextStepId: "accept_solution",
              objectiveIds: ["confirm_correct_order"],
              evidenceTags: [
                "clarification",
                "complete_order_repair",
              ],
            },
            {
              id: "food_is_correct",
              rule: {
                type: "contains_any",
                values: [
                  "la comida está bien",
                  "la comida esta bien",
                  "solo el café",
                  "solo el cafe",
                  "los huevos están bien",
                  "los huevos estan bien",
                  "sí, está correcta",
                  "si, esta correcta",
                ],
              },
              reply:
                "Perfecto. Solo cambiaré el café por jugo.",
              nextStepId: "accept_solution",
              objectiveIds: ["confirm_correct_order"],
              evidenceTags: [
                "clarification",
                "partial_order_repair",
              ],
            },
          ],
        },
        {
          id: "accept_solution",
          retryPrompt:
            "Acepta la solución con cortesía.",
          responses: [
            {
              id: "polite_close",
              rule: {
                type: "contains_any",
                values: [
                  "gracias",
                  "muchas gracias",
                  "perfecto",
                  "está bien",
                  "esta bien",
                  "se lo agradezco",
                ],
              },
              reply:
                "Con mucho gusto. Gracias por avisarme.",
              completeMission: true,
              objectiveIds: ["accept_solution", "close_politely"],
              evidenceTags: [
                "accepting_solution",
                "social_closing",
              ],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "The server brings eggs and coffee, but you ordered pancakes and juice. Explain the problem politely.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "identify_problem",
          retryPrompt:
            "Explain the mistake, for example: “Excuse me, I think there's a mistake. I ordered pancakes and juice.”",
          responses: [
            {
              id: "wrong_food",
              rule: {
                type: "contains_any",
                values: [
                  "i ordered pancakes",
                  "i asked for pancakes",
                  "i wanted pancakes",
                  "there's a mistake",
                  "theres a mistake",
                  "this isn't my order",
                  "this isnt my order",
                ],
              },
              reply:
                "I'm very sorry. I understand that you ordered pancakes. Did you also order juice instead of coffee?",
              nextStepId: "confirm_full_correction",
              objectiveIds: ["identify_problem"],
              evidenceTags: [
                "polite_correction",
                "problem_identification",
              ],
            },
            {
              id: "wrong_drink",
              rule: {
                type: "contains_any",
                values: [
                  "i ordered juice",
                  "i asked for juice",
                  "i wanted juice",
                  "i didn't order coffee",
                  "i didnt order coffee",
                  "the coffee is wrong",
                ],
              },
              reply:
                "I'm sorry. I'll replace the coffee with juice. Is the food correct?",
              nextStepId: "confirm_food_status",
              objectiveIds: ["identify_problem"],
              evidenceTags: [
                "polite_correction",
                "order_repair",
              ],
            },
          ],
        },
        {
          id: "confirm_full_correction",
          retryPrompt:
            "Confirm the correct order, for example: “Yes, I ordered pancakes and juice.”",
          responses: [
            {
              id: "confirm_both_items",
              rule: {
                type: "contains_any",
                values: [
                  "yes, i ordered pancakes and juice",
                  "i ordered pancakes and juice",
                  "pancakes and juice",
                  "that's my order",
                  "thats my order",
                  "correct",
                  "yes, correct",
                ],
              },
              reply:
                "Thank you for clarifying. I'll bring the pancakes and juice right away.",
              nextStepId: "accept_solution",
              objectiveIds: ["confirm_correct_order"],
              evidenceTags: [
                "order_confirmation",
                "clarification",
              ],
            },
          ],
        },
        {
          id: "confirm_food_status",
          retryPrompt:
            "Clarify whether the food is also incorrect.",
          responses: [
            {
              id: "food_also_wrong",
              rule: {
                type: "contains_any",
                values: [
                  "the food is wrong too",
                  "i also ordered pancakes",
                  "i ordered pancakes",
                  "the eggs are wrong",
                  "both are wrong",
                ],
              },
              reply:
                "Understood. I'll replace the eggs with pancakes and bring juice.",
              nextStepId: "accept_solution",
              objectiveIds: ["confirm_correct_order"],
              evidenceTags: [
                "clarification",
                "complete_order_repair",
              ],
            },
            {
              id: "food_is_correct",
              rule: {
                type: "contains_any",
                values: [
                  "the food is correct",
                  "the food is fine",
                  "only the coffee",
                  "the eggs are fine",
                  "yes, the food is correct",
                ],
              },
              reply:
                "Perfect. I'll only replace the coffee with juice.",
              nextStepId: "accept_solution",
              objectiveIds: ["confirm_correct_order"],
              evidenceTags: [
                "clarification",
                "partial_order_repair",
              ],
            },
          ],
        },
        {
          id: "accept_solution",
          retryPrompt:
            "Accept the solution politely.",
          responses: [
            {
              id: "polite_close",
              rule: {
                type: "contains_any",
                values: [
                  "thank you",
                  "thanks",
                  "perfect",
                  "that's fine",
                  "thats fine",
                  "i appreciate it",
                ],
              },
              reply:
                "You're welcome. Thank you for letting me know.",
              completeMission: true,
              objectiveIds: ["accept_solution", "close_politely"],
              evidenceTags: [
                "accepting_solution",
                "social_closing",
              ],
            },
          ],
        },
      ],
    },
  },
};

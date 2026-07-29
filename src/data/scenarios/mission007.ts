import { ScenarioDefinition } from "../../services/scenario/types";

export const mission007Scenario: ScenarioDefinition = {
  missionIdPrefix: "007",
  title: "Order Breakfast",
  speaker: "staff",
  estimatedMinutes: 6,
  xp: 150,
  objectiveCount: 4,
  variants: {
    es: {
      opening:
        "Estás en un restaurante para desayunar. La mesera te pregunta: “Buenos días. ¿Qué te gustaría ordenar?”",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "order_main_item",
          retryPrompt:
            "Pide un desayuno, por ejemplo: “Quiero huevos con tostadas, por favor.”",
          responses: [
            {
              id: "valid_breakfast_order",
              rule: {
                type: "contains_any",
                values: [
                  "quiero",
                  "quisiera",
                  "me gustaría",
                  "me gustaria",
                  "voy a pedir",
                ],
              },
              reply:
                "Perfecto. ¿Cómo quieres los huevos: revueltos o fritos?",
              nextStepId: "choose_preparation",
              objectiveIds: ["order_main_item"],
              evidenceTags: [
                "food_vocabulary",
                "polite_request",
              ],
            },
          ],
        },
        {
          id: "choose_preparation",
          retryPrompt:
            "Elige una preparación, por ejemplo: “Revueltos, por favor.”",
          responses: [
            {
              id: "valid_preparation_choice",
              rule: {
                type: "contains_any",
                values: [
                  "revueltos",
                  "fritos",
                  "estrellados",
                  "cocidos",
                  "duros",
                  "suaves",
                ],
              },
              reply:
                "Muy bien. ¿Quieres una o dos tostadas?",
              nextStepId: "choose_quantity",
              objectiveIds: ["choose_preparation"],
              evidenceTags: [
                "preparation_preference",
                "listening_independence",
              ],
            },
          ],
        },
        {
          id: "choose_quantity",
          retryPrompt:
            "Elige una cantidad, por ejemplo: “Dos tostadas.”",
          responses: [
            {
              id: "valid_quantity",
              rule: {
                type: "contains_any",
                values: [
                  "una",
                  "uno",
                  "dos",
                  "1",
                  "2",
                ],
              },
              reply:
                "Perfecto. ¿Quieres café, jugo o agua?",
              nextStepId: "choose_drink",
              objectiveIds: ["choose_quantity"],
              evidenceTags: ["quantity_expression"],
            },
          ],
        },
        {
          id: "choose_drink",
          retryPrompt:
            "Elige una bebida, por ejemplo: “Café, por favor.”",
          responses: [
            {
              id: "valid_drink_choice",
              rule: {
                type: "contains_any",
                values: [
                  "café",
                  "cafe",
                  "jugo",
                  "agua",
                  "té",
                  "te",
                ],
              },
              reply:
                "Perfecto. Huevos, dos tostadas y café. Tu orden estará lista pronto.",
              completeMission: true,
              objectiveIds: ["choose_drink"],
              evidenceTags: [
                "drink_choice",
                "order_confirmation",
              ],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "You're at a restaurant for breakfast. The server asks, “Good morning. What would you like to order?”",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "order_main_item",
          retryPrompt:
            "Order breakfast, for example: “I'd like eggs with toast, please.”",
          responses: [
            {
              id: "valid_breakfast_order",
              rule: {
                type: "contains_any",
                values: [
                  "i want",
                  "i'd like",
                  "id like",
                  "i would like",
                  "i'll have",
                  "ill have",
                ],
              },
              reply:
                "Great. How would you like your eggs: scrambled or fried?",
              nextStepId: "choose_preparation",
              objectiveIds: ["order_main_item"],
              evidenceTags: [
                "food_vocabulary",
                "polite_request",
              ],
            },
          ],
        },
        {
          id: "choose_preparation",
          retryPrompt:
            "Choose a preparation, for example: “Scrambled, please.”",
          responses: [
            {
              id: "valid_preparation_choice",
              rule: {
                type: "contains_any",
                values: [
                  "scrambled",
                  "fried",
                  "sunny side",
                  "boiled",
                  "hard",
                  "soft",
                ],
              },
              reply:
                "Sounds good. Would you like one or two slices of toast?",
              nextStepId: "choose_quantity",
              objectiveIds: ["choose_preparation"],
              evidenceTags: [
                "preparation_preference",
                "listening_independence",
              ],
            },
          ],
        },
        {
          id: "choose_quantity",
          retryPrompt:
            "Choose a quantity, for example: “Two slices.”",
          responses: [
            {
              id: "valid_quantity",
              rule: {
                type: "contains_any",
                values: [
                  "one",
                  "two",
                  "1",
                  "2",
                ],
              },
              reply:
                "Perfect. Would you like coffee, juice, or water?",
              nextStepId: "choose_drink",
              objectiveIds: ["choose_quantity"],
              evidenceTags: ["quantity_expression"],
            },
          ],
        },
        {
          id: "choose_drink",
          retryPrompt:
            "Choose a drink, for example: “Coffee, please.”",
          responses: [
            {
              id: "valid_drink_choice",
              rule: {
                type: "contains_any",
                values: [
                  "coffee",
                  "juice",
                  "water",
                  "tea",
                ],
              },
              reply:
                "Perfect. Eggs, two slices of toast, and coffee. Your order will be ready soon.",
              completeMission: true,
              objectiveIds: ["choose_drink"],
              evidenceTags: [
                "drink_choice",
                "order_confirmation",
              ],
            },
          ],
        },
      ],
    },
  },
};

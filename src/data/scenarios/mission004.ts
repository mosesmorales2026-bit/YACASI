import { ScenarioDefinition } from "../../services/scenario/types";

export const mission004Scenario: ScenarioDefinition = {
  missionIdPrefix: "004",
  title: "Find the Restroom",
  speaker: "staff",
  estimatedMinutes: 4,
  xp: 125,
  objectiveCount: 3,
  variants: {
    es: {
      opening:
        "Estás en una cafetería y necesitas encontrar el baño. Pregúntame dónde está.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "ask_location",
          retryPrompt: "Puedes decir: “¿Dónde está el baño?”",
          responses: [
            {
              id: "valid_location_question",
              rule: {
                type: "contains_all",
                values: ["baño"],
              },
              reply: "Está al fondo del pasillo, a la derecha.",
              nextStepId: "understand_direction",
              objectiveIds: ["ask_location"],
              evidenceTags: ["location_question"],
            },
          ],
        },
        {
          id: "understand_direction",
          retryPrompt:
            "Puedes confirmar la dirección o pedirme que la repita.",
          responses: [
            {
              id: "clarification_request",
              rule: {
                type: "contains_any",
                values: [
                  "otra vez",
                  "más despacio",
                  "mas despacio",
                  "puede repetir",
                  "derecha o izquierda",
                ],
              },
              reply:
                "Claro. Al fondo del pasillo, a la derecha. Ahora repite la dirección.",
              nextStepId: "confirm_route",
              objectiveIds: ["understand_direction"],
              evidenceTags: [
                "clarification",
                "listening_recovery",
              ],
            },
            {
              id: "direction_confirmation",
              rule: {
                type: "contains_any",
                values: [
                  "derecha",
                  "pasillo",
                  "al fondo",
                  "entiendo",
                  "gracias",
                ],
              },
              reply:
                "Exacto. Ahora repite la dirección completa para confirmar.",
              nextStepId: "confirm_route",
              objectiveIds: ["understand_direction"],
              evidenceTags: ["direction_comprehension"],
            },
          ],
        },
        {
          id: "confirm_route",
          retryPrompt:
            "Repite: “Al fondo del pasillo, a la derecha.”",
          responses: [
            {
              id: "valid_route_confirmation",
              rule: {
                type: "contains_any",
                values: ["derecha", "pasillo", "al fondo"],
              },
              reply:
                "Perfecto. Entendiste la dirección. ¡Misión completada!",
              completeMission: true,
              objectiveIds: ["confirm_route"],
              evidenceTags: ["route_confirmation"],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "You're in a café and need to find the restroom. Ask me where it is.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "ask_location",
          retryPrompt: "You can say: “Where is the restroom?”",
          responses: [
            {
              id: "valid_location_question",
              rule: {
                type: "contains_all",
                values: ["restroom"],
              },
              reply: "It's at the end of the hall, on the right.",
              nextStepId: "understand_direction",
              objectiveIds: ["ask_location"],
              evidenceTags: ["location_question"],
            },
          ],
        },
        {
          id: "understand_direction",
          retryPrompt:
            "Confirm the direction or ask me to repeat it.",
          responses: [
            {
              id: "clarification_request",
              rule: {
                type: "contains_any",
                values: [
                  "again",
                  "slower",
                  "can you repeat",
                  "right or left",
                ],
              },
              reply:
                "Of course. At the end of the hall, on the right. Now repeat the direction.",
              nextStepId: "confirm_route",
              objectiveIds: ["understand_direction"],
              evidenceTags: [
                "clarification",
                "listening_recovery",
              ],
            },
            {
              id: "direction_confirmation",
              rule: {
                type: "contains_any",
                values: [
                  "right",
                  "hall",
                  "end",
                  "got it",
                  "thank",
                ],
              },
              reply:
                "Exactly. Now repeat the complete direction to confirm.",
              nextStepId: "confirm_route",
              objectiveIds: ["understand_direction"],
              evidenceTags: ["direction_comprehension"],
            },
          ],
        },
        {
          id: "confirm_route",
          retryPrompt:
            "Repeat: “At the end of the hall, on the right.”",
          responses: [
            {
              id: "valid_route_confirmation",
              rule: {
                type: "contains_any",
                values: ["right", "hall", "end"],
              },
              reply:
                "Perfect. You understood the direction. Mission complete!",
              completeMission: true,
              objectiveIds: ["confirm_route"],
              evidenceTags: ["route_confirmation"],
            },
          ],
        },
      ],
    },
  },
};

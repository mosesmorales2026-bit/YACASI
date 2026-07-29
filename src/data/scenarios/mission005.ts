import { ScenarioDefinition } from "../../services/scenario/types";

export const mission005Scenario: ScenarioDefinition = {
  missionIdPrefix: "005",
  title: "Exchange Phone Numbers",
  speaker: "friend",
  estimatedMinutes: 5,
  xp: 135,
  objectiveCount: 4,
  variants: {
    es: {
      opening:
        "Diego quiere mantenerse en contacto contigo. Pregúntale por su número de teléfono.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "ask_number",
          retryPrompt:
            "Puedes preguntar: “¿Cuál es tu número de teléfono?”",
          responses: [
            {
              id: "valid_number_question",
              rule: {
                type: "contains_any",
                values: [
                  "cuál es tu número",
                  "cual es tu numero",
                  "número de teléfono",
                  "numero de telefono",
                  "me das tu número",
                  "me das tu numero",
                ],
              },
              reply:
                "Claro. Es 720-555-1842. Repítelo para confirmar.",
              nextStepId: "repeat_number",
              objectiveIds: ["ask_number"],
              evidenceTags: ["personal_information_question"],
            },
          ],
        },
        {
          id: "repeat_number",
          retryPrompt:
            "Repite el número completo: 720-555-1842.",
          responses: [
            {
              id: "correct_number_repeat",
              rule: {
                type: "regex",
                pattern:
                  "(720\\D*555\\D*1842|siete\\s+dos\\s+cero.*cinco\\s+cinco\\s+cinco.*uno\\s+ocho\\s+cuatro\\s+dos)",
                flags: "i",
              },
              reply:
                "Correcto. Ahora dime tu número de teléfono.",
              nextStepId: "share_number",
              objectiveIds: ["repeat_number"],
              evidenceTags: [
                "number_listening",
                "number_confirmation",
              ],
            },
          ],
        },
        {
          id: "share_number",
          retryPrompt:
            "Comparte un número usando nueve o diez dígitos.",
          responses: [
            {
              id: "valid_shared_number",
              rule: {
                type: "regex",
                pattern: "(?:\\d[\\s().-]*){9,10}",
              },
              reply:
                "Gracias. Para asegurarme, ¿los últimos cuatro dígitos son 9086?",
              nextStepId: "confirm_last_four",
              objectiveIds: ["share_number"],
              evidenceTags: ["personal_information_statement"],
            },
          ],
        },
        {
          id: "confirm_last_four",
          retryPrompt:
            "Confirma o corrige los últimos cuatro dígitos.",
          responses: [
            {
              id: "confirm_digits",
              rule: {
                type: "contains_any",
                values: [
                  "sí",
                  "si",
                  "correcto",
                  "exacto",
                  "9086",
                  "no",
                  "son",
                ],
              },
              reply:
                "Perfecto. Ya tenemos nuestros números. ¡Nos vemos!",
              completeMission: true,
              objectiveIds: ["confirm_last_four"],
              evidenceTags: [
                "confirmation",
                "number_accuracy",
                "social_closing",
              ],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "Jamie wants to stay in touch with you. Ask for their phone number.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "ask_number",
          retryPrompt:
            "You can ask: “What's your phone number?”",
          responses: [
            {
              id: "valid_number_question",
              rule: {
                type: "contains_any",
                values: [
                  "what's your number",
                  "what is your number",
                  "phone number",
                  "can i have your number",
                  "could i get your number",
                ],
              },
              reply:
                "Sure. It's 720-555-1842. Repeat it back to confirm.",
              nextStepId: "repeat_number",
              objectiveIds: ["ask_number"],
              evidenceTags: ["personal_information_question"],
            },
          ],
        },
        {
          id: "repeat_number",
          retryPrompt:
            "Repeat the complete number: 720-555-1842.",
          responses: [
            {
              id: "correct_number_repeat",
              rule: {
                type: "regex",
                pattern:
                  "(720\\D*555\\D*1842|seven\\s+two\\s+zero.*five\\s+five\\s+five.*one\\s+eight\\s+four\\s+two)",
                flags: "i",
              },
              reply:
                "That's right. Now tell me your phone number.",
              nextStepId: "share_number",
              objectiveIds: ["repeat_number"],
              evidenceTags: [
                "number_listening",
                "number_confirmation",
              ],
            },
          ],
        },
        {
          id: "share_number",
          retryPrompt:
            "Share a phone number using nine or ten digits.",
          responses: [
            {
              id: "valid_shared_number",
              rule: {
                type: "regex",
                pattern: "(?:\\d[\\s().-]*){9,10}",
              },
              reply:
                "Thanks. Just to confirm, are the last four digits 9086?",
              nextStepId: "confirm_last_four",
              objectiveIds: ["share_number"],
              evidenceTags: ["personal_information_statement"],
            },
          ],
        },
        {
          id: "confirm_last_four",
          retryPrompt:
            "Confirm or correct the last four digits.",
          responses: [
            {
              id: "confirm_digits",
              rule: {
                type: "contains_any",
                values: [
                  "yes",
                  "correct",
                  "that's right",
                  "9086",
                  "no",
                  "they are",
                ],
              },
              reply:
                "Perfect. We have each other's numbers now. See you!",
              completeMission: true,
              objectiveIds: ["confirm_last_four"],
              evidenceTags: [
                "confirmation",
                "number_accuracy",
                "social_closing",
              ],
            },
          ],
        },
      ],
    },
  },
};

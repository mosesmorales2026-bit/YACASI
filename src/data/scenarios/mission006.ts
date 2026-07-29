import { ScenarioDefinition } from "../../services/scenario/types";

export const mission006Scenario: ScenarioDefinition = {
  missionIdPrefix: "006",
  title: "Make a Simple Plan",
  speaker: "friend",
  estimatedMinutes: 5,
  xp: 140,
  objectiveCount: 4,
  variants: {
    es: {
      opening:
        "Diego quiere pasar tiempo contigo. Invítalo a hacer algo.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "make_invitation",
          retryPrompt:
            "Puedes decir: “¿Quieres tomar un café?” o “¿Quieres ir al parque?”",
          responses: [
            {
              id: "valid_invitation",
              rule: {
                type: "contains_any",
                values: [
                  "quieres",
                  "vamos",
                  "te gustaría",
                  "te gustaria",
                  "podemos",
                ],
              },
              reply:
                "Sí, me gustaría. ¿Qué día te funciona?",
              nextStepId: "choose_day",
              objectiveIds: ["make_invitation"],
              evidenceTags: ["invitation"],
            },
          ],
        },
        {
          id: "choose_day",
          retryPrompt:
            "Elige un día, por ejemplo: “El sábado.”",
          responses: [
            {
              id: "valid_day",
              rule: {
                type: "contains_any",
                values: [
                  "lunes",
                  "martes",
                  "miércoles",
                  "miercoles",
                  "jueves",
                  "viernes",
                  "sábado",
                  "sabado",
                  "domingo",
                  "mañana",
                  "manana",
                ],
              },
              reply:
                "Perfecto. ¿A qué hora?",
              nextStepId: "choose_time",
              objectiveIds: ["choose_day"],
              evidenceTags: ["day_expression"],
            },
          ],
        },
        {
          id: "choose_time",
          retryPrompt:
            "Di una hora, por ejemplo: “A las tres.”",
          responses: [
            {
              id: "valid_time",
              rule: {
                type: "regex",
                pattern:
                  "(a las?\\s+(una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|\\d{1,2})|\\d{1,2}[:.]?\\d{0,2})",
                flags: "i",
              },
              reply:
                "A las tres me funciona. Entonces, el sábado a las tres, ¿correcto?",
              nextStepId: "confirm_plan",
              objectiveIds: ["choose_time"],
              evidenceTags: ["time_expression"],
            },
          ],
        },
        {
          id: "confirm_plan",
          retryPrompt:
            "Confirma el plan o corrige el día o la hora.",
          responses: [
            {
              id: "confirm_or_correct",
              rule: {
                type: "contains_any",
                values: [
                  "sí",
                  "si",
                  "correcto",
                  "perfecto",
                  "exacto",
                  "no",
                  "mejor",
                  "a las",
                  "sábado",
                  "sabado",
                ],
              },
              reply:
                "Perfecto. Nos vemos entonces. ¡Misión completada!",
              completeMission: true,
              objectiveIds: ["confirm_plan"],
              evidenceTags: [
                "plan_confirmation",
                "social_closing",
              ],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "Jamie wants to spend time with you. Invite them to do something.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "make_invitation",
          retryPrompt:
            "You can say: “Do you want to get coffee?” or “Do you want to go to the park?”",
          responses: [
            {
              id: "valid_invitation",
              rule: {
                type: "contains_any",
                values: [
                  "do you want",
                  "would you like",
                  "let's",
                  "lets",
                  "can we",
                ],
              },
              reply:
                "Yes, I'd like that. What day works for you?",
              nextStepId: "choose_day",
              objectiveIds: ["make_invitation"],
              evidenceTags: ["invitation"],
            },
          ],
        },
        {
          id: "choose_day",
          retryPrompt:
            "Choose a day, for example: “Saturday.”",
          responses: [
            {
              id: "valid_day",
              rule: {
                type: "contains_any",
                values: [
                  "monday",
                  "tuesday",
                  "wednesday",
                  "thursday",
                  "friday",
                  "saturday",
                  "sunday",
                  "tomorrow",
                ],
              },
              reply:
                "Great. What time?",
              nextStepId: "choose_time",
              objectiveIds: ["choose_day"],
              evidenceTags: ["day_expression"],
            },
          ],
        },
        {
          id: "choose_time",
          retryPrompt:
            "Give a time, for example: “At three.”",
          responses: [
            {
              id: "valid_time",
              rule: {
                type: "regex",
                pattern:
                  "(at\\s+(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\\d{1,2})|\\d{1,2}[:.]?\\d{0,2})",
                flags: "i",
              },
              reply:
                "Three works for me. So, Saturday at three, right?",
              nextStepId: "confirm_plan",
              objectiveIds: ["choose_time"],
              evidenceTags: ["time_expression"],
            },
          ],
        },
        {
          id: "confirm_plan",
          retryPrompt:
            "Confirm the plan or correct the day or time.",
          responses: [
            {
              id: "confirm_or_correct",
              rule: {
                type: "contains_any",
                values: [
                  "yes",
                  "correct",
                  "perfect",
                  "that's right",
                  "thats right",
                  "no",
                  "better",
                  "at",
                  "saturday",
                ],
              },
              reply:
                "Perfect. See you then. Mission complete!",
              completeMission: true,
              objectiveIds: ["confirm_plan"],
              evidenceTags: [
                "plan_confirmation",
                "social_closing",
              ],
            },
          ],
        },
      ],
    },
  },
};

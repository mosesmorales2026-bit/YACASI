import { ScenarioDefinition } from "../../services/scenario/types";

export const mission035Scenario: ScenarioDefinition = {
  missionIdPrefix: "035",
  title: "Speak With Your Manager",
  speaker: "manager",
  estimatedMinutes: 9,
  xp: 350,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación de trabajo: Speak With Your Manager.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "request_conversation",
          retryPrompt: "Pide hablar con el gerente.",
          responseSelection: "random_match",
          responses: [
            {
              id: "feedback",
              rule: {
                type: "contains_any",
                values: ["quiero pedir comentarios sobre mi desempeño.", "comentarios de desempeño"],
              },
              reply: "Gracias por avisar. Explica el tema con claridad.",
              nextStepId: "state_topic",
              objectiveIds: ["request_conversation"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "comentarios de desempeño",
                followupDetail: "mejorar mi trabajo"
              },
            },
            {
              id: "schedule",
              rule: {
                type: "contains_any",
                values: ["necesito hablar sobre un cambio de horario.", "cambio de horario"],
              },
              reply: "Gracias por avisar. Explica el tema con claridad.",
              nextStepId: "state_topic",
              objectiveIds: ["request_conversation"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "cambio de horario",
                followupDetail: "confirmar mi disponibilidad"
              },
            },
            {
              id: "safety",
              rule: {
                type: "contains_any",
                values: ["necesito reportar una preocupación de seguridad.", "preocupación de seguridad"],
              },
              reply: "Gracias por avisar. Explica el tema con claridad.",
              nextStepId: "state_topic",
              objectiveIds: ["request_conversation"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "preocupación de seguridad",
                followupDetail: "prevenir un accidente"
              },
            },
            {
              id: "equipment",
              rule: {
                type: "contains_any",
                values: ["necesito reportar un problema con el equipo.", "problema de equipo"],
              },
              reply: "Gracias por avisar. Explica el tema con claridad.",
              nextStepId: "state_topic",
              objectiveIds: ["request_conversation"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "problema de equipo",
                followupDetail: "evitar retrasos"
              },
            },
            {
              id: "training",
              rule: {
                type: "contains_any",
                values: ["quiero solicitar capacitación adicional.", "capacitación"],
              },
              reply: "Gracias por avisar. Explica el tema con claridad.",
              nextStepId: "state_topic",
              objectiveIds: ["request_conversation"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "capacitación",
                followupDetail: "aprender una nueva tarea"
              },
            }
          ],
        },
        {
          id: "state_topic",
          retryPrompt: "Explica el tema con claridad.",
          responses: [
            {
              id: "state_topic_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias. Continuemos con el próximo paso.",
              nextStepId: "provide_details",
              objectiveIds: ["state_topic"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "provide_details",
          retryPrompt: "Da los detalles más importantes.",
          responses: [
            {
              id: "provide_details_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias. Continuemos con el próximo paso.",
              nextStepId: "ask_question",
              objectiveIds: ["provide_details"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "ask_question",
          retryPrompt: "Haz una pregunta o solicitud específica.",
          responses: [
            {
              id: "ask_question_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias. Continuemos con el próximo paso.",
              nextStepId: "confirm_expectation",
              objectiveIds: ["ask_question"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "confirm_expectation",
          retryPrompt: "Confirma qué se espera después.",
          responses: [
            {
              id: "confirm_expectation_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias. Continuemos con el próximo paso.",
              nextStepId: "close_professionally",
              objectiveIds: ["confirm_expectation"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "close_professionally",
          retryPrompt: "Agradece al gerente y termina profesionalmente.",
          responses: [
            {
              id: "close_professionally_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias por comunicarte de manera profesional.",
              completeMission: true,
              objectiveIds: ["close_professionally"],
              evidenceTags: ["professional_tone", "workplace_etiquette", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a workplace conversation: Speak With Your Manager.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "request_conversation",
          retryPrompt: "Ask to speak with the manager.",
          responseSelection: "random_match",
          responses: [
            {
              id: "feedback",
              rule: {
                type: "contains_any",
                values: ["i would like feedback about my performance.", "performance feedback"],
              },
              reply: "Thank you for letting me know. State the topic clearly.",
              nextStepId: "state_topic",
              objectiveIds: ["request_conversation"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "performance feedback",
                followupDetail: "improve my work"
              },
            },
            {
              id: "schedule",
              rule: {
                type: "contains_any",
                values: ["i need to discuss a schedule change.", "a schedule change"],
              },
              reply: "Thank you for letting me know. State the topic clearly.",
              nextStepId: "state_topic",
              objectiveIds: ["request_conversation"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "a schedule change",
                followupDetail: "confirm my availability"
              },
            },
            {
              id: "safety",
              rule: {
                type: "contains_any",
                values: ["i need to report a safety concern.", "a safety concern"],
              },
              reply: "Thank you for letting me know. State the topic clearly.",
              nextStepId: "state_topic",
              objectiveIds: ["request_conversation"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "a safety concern",
                followupDetail: "prevent an accident"
              },
            },
            {
              id: "equipment",
              rule: {
                type: "contains_any",
                values: ["i need to report an equipment problem.", "an equipment problem"],
              },
              reply: "Thank you for letting me know. State the topic clearly.",
              nextStepId: "state_topic",
              objectiveIds: ["request_conversation"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "an equipment problem",
                followupDetail: "avoid delays"
              },
            },
            {
              id: "training",
              rule: {
                type: "contains_any",
                values: ["i would like to request additional training.", "training"],
              },
              reply: "Thank you for letting me know. State the topic clearly.",
              nextStepId: "state_topic",
              objectiveIds: ["request_conversation"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "training",
                followupDetail: "learn a new task"
              },
            }
          ],
        },
        {
          id: "state_topic",
          retryPrompt: "State the topic clearly.",
          responses: [
            {
              id: "state_topic_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you. Let's continue with the next step.",
              nextStepId: "provide_details",
              objectiveIds: ["state_topic"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "provide_details",
          retryPrompt: "Provide the most important details.",
          responses: [
            {
              id: "provide_details_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you. Let's continue with the next step.",
              nextStepId: "ask_question",
              objectiveIds: ["provide_details"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "ask_question",
          retryPrompt: "Ask a specific question or request.",
          responses: [
            {
              id: "ask_question_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you. Let's continue with the next step.",
              nextStepId: "confirm_expectation",
              objectiveIds: ["ask_question"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "confirm_expectation",
          retryPrompt: "Confirm what is expected next.",
          responses: [
            {
              id: "confirm_expectation_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you. Let's continue with the next step.",
              nextStepId: "close_professionally",
              objectiveIds: ["confirm_expectation"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "close_professionally",
          retryPrompt: "Thank the manager and close professionally.",
          responses: [
            {
              id: "close_professionally_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you for communicating professionally.",
              completeMission: true,
              objectiveIds: ["close_professionally"],
              evidenceTags: ["professional_tone", "workplace_etiquette", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

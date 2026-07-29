import { ScenarioDefinition } from "../../services/scenario/types";

export const mission032Scenario: ScenarioDefinition = {
  missionIdPrefix: "032",
  title: "Request a Day Off",
  speaker: "manager",
  estimatedMinutes: 9,
  xp: 320,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación de trabajo: Request a Day Off.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "make_request",
          retryPrompt: "Pide el tiempo libre de manera cortés.",
          responseSelection: "random_match",
          responses: [
            {
              id: "family",
              rule: {
                type: "contains_any",
                values: ["necesito pedir el viernes libre por un evento familiar.", "evento familiar"],
              },
              reply: "Gracias por avisar. Explica brevemente la razón.",
              nextStepId: "give_reason",
              objectiveIds: ["make_request"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "evento familiar",
                followupDetail: "viernes"
              },
            },
            {
              id: "wedding",
              rule: {
                type: "contains_any",
                values: ["quisiera pedir el sábado libre para asistir a una boda.", "boda"],
              },
              reply: "Gracias por avisar. Explica brevemente la razón.",
              nextStepId: "give_reason",
              objectiveIds: ["make_request"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "boda",
                followupDetail: "sábado"
              },
            },
            {
              id: "appointment",
              rule: {
                type: "contains_any",
                values: ["necesito la mañana del martes libre para una cita.", "cita"],
              },
              reply: "Gracias por avisar. Explica brevemente la razón.",
              nextStepId: "give_reason",
              objectiveIds: ["make_request"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "cita",
                followupDetail: "martes por la mañana"
              },
            },
            {
              id: "vacation",
              rule: {
                type: "contains_any",
                values: ["quisiera pedir tres días libres para unas vacaciones.", "vacaciones"],
              },
              reply: "Gracias por avisar. Explica brevemente la razón.",
              nextStepId: "give_reason",
              objectiveIds: ["make_request"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "vacaciones",
                followupDetail: "tres días"
              },
            },
            {
              id: "emergency",
              rule: {
                type: "contains_any",
                values: ["necesito pedir mañana libre por una emergencia personal.", "emergencia personal"],
              },
              reply: "Gracias por avisar. Explica brevemente la razón.",
              nextStepId: "give_reason",
              objectiveIds: ["make_request"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "emergencia personal",
                followupDetail: "mañana"
              },
            }
          ],
        },
        {
          id: "give_reason",
          retryPrompt: "Explica brevemente la razón.",
          responses: [
            {
              id: "give_reason_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias. Continuemos con el próximo paso.",
              nextStepId: "confirm_dates",
              objectiveIds: ["give_reason"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "confirm_dates",
          retryPrompt: "Confirma la fecha o las fechas solicitadas.",
          responses: [
            {
              id: "confirm_dates_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias. Continuemos con el próximo paso.",
              nextStepId: "offer_flexibility",
              objectiveIds: ["confirm_dates"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "offer_flexibility",
          retryPrompt: "Ofrece otra fecha u opción de cobertura si es necesario.",
          responses: [
            {
              id: "offer_flexibility_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias. Continuemos con el próximo paso.",
              nextStepId: "ask_process",
              objectiveIds: ["offer_flexibility"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "ask_process",
          retryPrompt: "Pregunta si se requiere un formulario o solicitud en el sistema.",
          responses: [
            {
              id: "ask_process_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias. Continuemos con el próximo paso.",
              nextStepId: "confirm_outcome",
              objectiveIds: ["ask_process"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "confirm_outcome",
          retryPrompt: "Confirma el próximo paso y agradece al gerente.",
          responses: [
            {
              id: "confirm_outcome_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias por comunicarte de manera profesional.",
              completeMission: true,
              objectiveIds: ["confirm_outcome"],
              evidenceTags: ["professional_tone", "workplace_etiquette", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a workplace conversation: Request a Day Off.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "make_request",
          retryPrompt: "Politely request the time off.",
          responseSelection: "random_match",
          responses: [
            {
              id: "family",
              rule: {
                type: "contains_any",
                values: ["i need to request friday off for a family event.", "a family event"],
              },
              reply: "Thank you for letting me know. Briefly explain the reason.",
              nextStepId: "give_reason",
              objectiveIds: ["make_request"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "a family event",
                followupDetail: "Friday"
              },
            },
            {
              id: "wedding",
              rule: {
                type: "contains_any",
                values: ["i would like to request saturday off for a wedding.", "a wedding"],
              },
              reply: "Thank you for letting me know. Briefly explain the reason.",
              nextStepId: "give_reason",
              objectiveIds: ["make_request"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "a wedding",
                followupDetail: "Saturday"
              },
            },
            {
              id: "appointment",
              rule: {
                type: "contains_any",
                values: ["i need tuesday morning off for an appointment.", "an appointment"],
              },
              reply: "Thank you for letting me know. Briefly explain the reason.",
              nextStepId: "give_reason",
              objectiveIds: ["make_request"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "an appointment",
                followupDetail: "Tuesday morning"
              },
            },
            {
              id: "vacation",
              rule: {
                type: "contains_any",
                values: ["i would like to request three days off for a vacation.", "a vacation"],
              },
              reply: "Thank you for letting me know. Briefly explain the reason.",
              nextStepId: "give_reason",
              objectiveIds: ["make_request"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "a vacation",
                followupDetail: "three days"
              },
            },
            {
              id: "emergency",
              rule: {
                type: "contains_any",
                values: ["i need tomorrow off because of a personal emergency.", "a personal emergency"],
              },
              reply: "Thank you for letting me know. Briefly explain the reason.",
              nextStepId: "give_reason",
              objectiveIds: ["make_request"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "a personal emergency",
                followupDetail: "tomorrow"
              },
            }
          ],
        },
        {
          id: "give_reason",
          retryPrompt: "Briefly explain the reason.",
          responses: [
            {
              id: "give_reason_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you. Let's continue with the next step.",
              nextStepId: "confirm_dates",
              objectiveIds: ["give_reason"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "confirm_dates",
          retryPrompt: "Confirm the requested date or dates.",
          responses: [
            {
              id: "confirm_dates_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you. Let's continue with the next step.",
              nextStepId: "offer_flexibility",
              objectiveIds: ["confirm_dates"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "offer_flexibility",
          retryPrompt: "Offer another date or coverage option if needed.",
          responses: [
            {
              id: "offer_flexibility_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you. Let's continue with the next step.",
              nextStepId: "ask_process",
              objectiveIds: ["offer_flexibility"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "ask_process",
          retryPrompt: "Ask whether a form or system request is required.",
          responses: [
            {
              id: "ask_process_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you. Let's continue with the next step.",
              nextStepId: "confirm_outcome",
              objectiveIds: ["ask_process"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "confirm_outcome",
          retryPrompt: "Confirm the next step and thank the manager.",
          responses: [
            {
              id: "confirm_outcome_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you for communicating professionally.",
              completeMission: true,
              objectiveIds: ["confirm_outcome"],
              evidenceTags: ["professional_tone", "workplace_etiquette", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

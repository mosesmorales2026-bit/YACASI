import { ScenarioDefinition } from "../../services/scenario/types";

export const mission042Scenario: ScenarioDefinition = {
  missionIdPrefix: "042",
  title: "Apply for an Apartment",
  speaker: "leasing_agent",
  estimatedMinutes: 10,
  xp: 420,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación sobre vivienda: Apply for an Apartment.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "start_application",
          retryPrompt: "Indica que quieres solicitar el apartamento.",
          responseSelection: "random_match",
          responses: [
            {
              id: "documents",
              rule: {
                type: "contains_any",
                values: ["quiero saber qué documentos necesito para solicitar el apartamento.", "documentos"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "ask_documents",
              objectiveIds: ["start_application"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "documentos",
                housingDetail: "identificación y comprobante de ingresos"
              },
            },
            {
              id: "income",
              rule: {
                type: "contains_any",
                values: ["quiero preguntar cuánto ingreso debo demostrar.", "requisito de ingresos"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "ask_documents",
              objectiveIds: ["start_application"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "requisito de ingresos",
                housingDetail: "tres veces el alquiler"
              },
            },
            {
              id: "credit",
              rule: {
                type: "contains_any",
                values: ["quiero saber si revisan el crédito.", "verificación de crédito"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "ask_documents",
              objectiveIds: ["start_application"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "verificación de crédito",
                housingDetail: "$40 de solicitud"
              },
            },
            {
              id: "cosigner",
              rule: {
                type: "contains_any",
                values: ["quiero preguntar si aceptan un cofirmante.", "cofirmante"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "ask_documents",
              objectiveIds: ["start_application"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "cofirmante",
                housingDetail: "garante aprobado"
              },
            },
            {
              id: "timeline",
              rule: {
                type: "contains_any",
                values: ["quiero saber cuánto tarda la aprobación.", "tiempo de aprobación"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "ask_documents",
              objectiveIds: ["start_application"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "tiempo de aprobación",
                housingDetail: "dos a tres días"
              },
            }
          ],
        },
        {
          id: "ask_documents",
          retryPrompt: "Pregunta por los documentos requeridos.",
          responses: [
            {
              id: "ask_documents_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "Gracias. Continuemos.",
              nextStepId: "confirm_income",
              objectiveIds: ["ask_documents"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "confirm_income",
          retryPrompt: "Confirma requisitos de ingresos y empleo.",
          responses: [
            {
              id: "confirm_income_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "Gracias. Continuemos.",
              nextStepId: "ask_screening",
              objectiveIds: ["confirm_income"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "ask_screening",
          retryPrompt: "Pregunta por crédito, antecedentes y cargos.",
          responses: [
            {
              id: "ask_screening_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "Gracias. Continuemos.",
              nextStepId: "discuss_alternative",
              objectiveIds: ["ask_screening"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "discuss_alternative",
          retryPrompt: "Pregunta por cofirmante o alternativas de depósito.",
          responses: [
            {
              id: "discuss_alternative_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "Gracias. Continuemos.",
              nextStepId: "confirm_submission",
              objectiveIds: ["discuss_alternative"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "confirm_submission",
          retryPrompt: "Confirma cómo y cuándo entregar la solicitud.",
          responses: [
            {
              id: "confirm_submission_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "La conversación de vivienda se completó correctamente.",
              completeMission: true,
              objectiveIds: ["confirm_submission"],
              evidenceTags: ["clear_housing_language", "polite_tone", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a housing conversation: Apply for an Apartment.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "start_application",
          retryPrompt: "State that you want to apply.",
          responseSelection: "random_match",
          responses: [
            {
              id: "documents",
              rule: {
                type: "contains_any",
                values: ["i want to know which documents i need to apply.", "documents"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "ask_documents",
              objectiveIds: ["start_application"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "documents",
                housingDetail: "ID and proof of income"
              },
            },
            {
              id: "income",
              rule: {
                type: "contains_any",
                values: ["i want to ask how much income i need to show.", "income requirement"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "ask_documents",
              objectiveIds: ["start_application"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "income requirement",
                housingDetail: "three times the rent"
              },
            },
            {
              id: "credit",
              rule: {
                type: "contains_any",
                values: ["i want to know whether you check credit.", "credit check"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "ask_documents",
              objectiveIds: ["start_application"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "credit check",
                housingDetail: "$40 application fee"
              },
            },
            {
              id: "cosigner",
              rule: {
                type: "contains_any",
                values: ["i want to ask whether you accept a cosigner.", "cosigner"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "ask_documents",
              objectiveIds: ["start_application"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "cosigner",
                housingDetail: "approved guarantor"
              },
            },
            {
              id: "timeline",
              rule: {
                type: "contains_any",
                values: ["i want to know how long approval takes.", "approval timeline"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "ask_documents",
              objectiveIds: ["start_application"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "approval timeline",
                housingDetail: "two to three days"
              },
            }
          ],
        },
        {
          id: "ask_documents",
          retryPrompt: "Ask about required documents.",
          responses: [
            {
              id: "ask_documents_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "Thank you. Let's continue.",
              nextStepId: "confirm_income",
              objectiveIds: ["ask_documents"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "confirm_income",
          retryPrompt: "Confirm income and employment requirements.",
          responses: [
            {
              id: "confirm_income_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "Thank you. Let's continue.",
              nextStepId: "ask_screening",
              objectiveIds: ["confirm_income"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "ask_screening",
          retryPrompt: "Ask about credit, background checks, and fees.",
          responses: [
            {
              id: "ask_screening_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "Thank you. Let's continue.",
              nextStepId: "discuss_alternative",
              objectiveIds: ["ask_screening"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "discuss_alternative",
          retryPrompt: "Ask about cosigner or deposit alternatives.",
          responses: [
            {
              id: "discuss_alternative_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "Thank you. Let's continue.",
              nextStepId: "confirm_submission",
              objectiveIds: ["discuss_alternative"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "confirm_submission",
          retryPrompt: "Confirm how and when to submit the application.",
          responses: [
            {
              id: "confirm_submission_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "The housing conversation is complete.",
              completeMission: true,
              objectiveIds: ["confirm_submission"],
              evidenceTags: ["clear_housing_language", "polite_tone", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

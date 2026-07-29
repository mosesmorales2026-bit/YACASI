import { ScenarioDefinition } from "../../services/scenario/types";

export const mission056Scenario: ScenarioDefinition = {
  missionIdPrefix: "056",
  title: "Renew a Driver License",
  speaker: "dmv_clerk",
  estimatedMinutes: 10,
  xp: 560,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica un trámite gubernamental: Renew a Driver License.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "state_request",
          retryPrompt: "Explica que necesitas renovar tu licencia.",
          responseSelection: "random_match",
          responses: [
            {
              id: "expired",
              rule: {
                type: "contains_any",
                values: ["mi licencia venció y necesito renovarla.", "licencia vencida"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "confirm_identity",
              objectiveIds: ["state_request"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "licencia vencida",
                serviceDetail: "venció el mes pasado",
                formalityLevel: "formal"
              },
            },
            {
              id: "soon",
              rule: {
                type: "contains_any",
                values: ["mi licencia vence pronto.", "renovación anticipada"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "confirm_identity",
              objectiveIds: ["state_request"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "renovación anticipada",
                serviceDetail: "vence en dos semanas",
                formalityLevel: "formal"
              },
            },
            {
              id: "lost",
              rule: {
                type: "contains_any",
                values: ["perdí mi licencia y también necesito renovarla.", "licencia perdida"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "confirm_identity",
              objectiveIds: ["state_request"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "licencia perdida",
                serviceDetail: "no tengo la tarjeta",
                formalityLevel: "formal"
              },
            },
            {
              id: "name",
              rule: {
                type: "contains_any",
                values: ["necesito renovar y actualizar mi nombre.", "cambio de nombre"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "confirm_identity",
              objectiveIds: ["state_request"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "cambio de nombre",
                serviceDetail: "documentos legales",
                formalityLevel: "formal"
              },
            },
            {
              id: "vision",
              rule: {
                type: "contains_any",
                values: ["necesito saber si tengo que hacerme un examen de la vista.", "examen de la vista"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "confirm_identity",
              objectiveIds: ["state_request"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "examen de la vista",
                serviceDetail: "requisito de renovación",
                formalityLevel: "formal"
              },
            }
          ],
        },
        {
          id: "confirm_identity",
          retryPrompt: "Proporciona información de identificación cuando te la pidan.",
          responses: [
            {
              id: "confirm_identity_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "Bien. Continuemos con el trámite.",
              nextStepId: "ask_documents",
              objectiveIds: ["confirm_identity"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "ask_documents",
          retryPrompt: "Pregunta qué documentos son necesarios.",
          responses: [
            {
              id: "ask_documents_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "Bien. Continuemos con el trámite.",
              nextStepId: "ask_fees",
              objectiveIds: ["ask_documents"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "ask_fees",
          retryPrompt: "Pregunta por el costo de renovación y los métodos de pago.",
          responses: [
            {
              id: "ask_fees_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "Bien. Continuemos con el trámite.",
              nextStepId: "complete_requirements",
              objectiveIds: ["ask_fees"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "complete_requirements",
          retryPrompt: "Confirma cualquier requisito de examen, foto o firma.",
          responses: [
            {
              id: "complete_requirements_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "Bien. Continuemos con el trámite.",
              nextStepId: "confirm_delivery",
              objectiveIds: ["complete_requirements"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "confirm_delivery",
          retryPrompt: "Confirma cuándo y cómo recibirás la licencia.",
          responses: [
            {
              id: "confirm_delivery_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "El trámite se completó correctamente.",
              completeMission: true,
              objectiveIds: ["confirm_delivery"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a government service conversation: Renew a Driver License.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "state_request",
          retryPrompt: "Explain that you need to renew your license.",
          responseSelection: "random_match",
          responses: [
            {
              id: "expired",
              rule: {
                type: "contains_any",
                values: ["my license expired and i need to renew it.", "expired license"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "confirm_identity",
              objectiveIds: ["state_request"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "expired license",
                serviceDetail: "expired last month",
                formalityLevel: "formal"
              },
            },
            {
              id: "soon",
              rule: {
                type: "contains_any",
                values: ["my license expires soon.", "early renewal"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "confirm_identity",
              objectiveIds: ["state_request"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "early renewal",
                serviceDetail: "expires in two weeks",
                formalityLevel: "formal"
              },
            },
            {
              id: "lost",
              rule: {
                type: "contains_any",
                values: ["i lost my license and also need to renew it.", "lost license"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "confirm_identity",
              objectiveIds: ["state_request"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "lost license",
                serviceDetail: "do not have the card",
                formalityLevel: "formal"
              },
            },
            {
              id: "name",
              rule: {
                type: "contains_any",
                values: ["i need to renew and update my name.", "name change"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "confirm_identity",
              objectiveIds: ["state_request"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "name change",
                serviceDetail: "legal documents",
                formalityLevel: "formal"
              },
            },
            {
              id: "vision",
              rule: {
                type: "contains_any",
                values: ["i need to know whether i need a vision test.", "vision test"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "confirm_identity",
              objectiveIds: ["state_request"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "vision test",
                serviceDetail: "renewal requirement",
                formalityLevel: "formal"
              },
            }
          ],
        },
        {
          id: "confirm_identity",
          retryPrompt: "Provide identifying information when asked.",
          responses: [
            {
              id: "confirm_identity_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "Good. Let's continue with the process.",
              nextStepId: "ask_documents",
              objectiveIds: ["confirm_identity"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "ask_documents",
          retryPrompt: "Ask which documents are required.",
          responses: [
            {
              id: "ask_documents_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "Good. Let's continue with the process.",
              nextStepId: "ask_fees",
              objectiveIds: ["ask_documents"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "ask_fees",
          retryPrompt: "Ask about the renewal fee and payment methods.",
          responses: [
            {
              id: "ask_fees_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "Good. Let's continue with the process.",
              nextStepId: "complete_requirements",
              objectiveIds: ["ask_fees"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "complete_requirements",
          retryPrompt: "Confirm any test, photo, or signature requirements.",
          responses: [
            {
              id: "complete_requirements_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "Good. Let's continue with the process.",
              nextStepId: "confirm_delivery",
              objectiveIds: ["complete_requirements"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "confirm_delivery",
          retryPrompt: "Confirm when and how you will receive the license.",
          responses: [
            {
              id: "confirm_delivery_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "The service conversation is complete.",
              completeMission: true,
              objectiveIds: ["confirm_delivery"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

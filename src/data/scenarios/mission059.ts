import { ScenarioDefinition } from "../../services/scenario/types";

export const mission059Scenario: ScenarioDefinition = {
  missionIdPrefix: "059",
  title: "Ask About Required Documents",
  speaker: "government_clerk",
  estimatedMinutes: 10,
  xp: 590,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica un trámite gubernamental: Ask About Required Documents.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "state_service",
          retryPrompt: "Explica qué servicio estás solicitando.",
          responseSelection: "random_match",
          responses: [
            {
              id: "identity",
              rule: {
                type: "contains_any",
                values: ["necesito saber qué documentos sirven como identificación.", "prueba de identidad"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "ask_document_list",
              objectiveIds: ["state_service"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "prueba de identidad",
                serviceDetail: "pasaporte o acta",
                formalityLevel: "formal"
              },
            },
            {
              id: "residency",
              rule: {
                type: "contains_any",
                values: ["necesito saber cómo comprobar mi dirección.", "prueba de residencia"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "ask_document_list",
              objectiveIds: ["state_service"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "prueba de residencia",
                serviceDetail: "factura o contrato",
                formalityLevel: "formal"
              },
            },
            {
              id: "citizenship",
              rule: {
                type: "contains_any",
                values: ["me pidieron prueba de ciudadanía o estatus legal.", "estatus legal"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "ask_document_list",
              objectiveIds: ["state_service"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "estatus legal",
                serviceDetail: "documento migratorio",
                formalityLevel: "formal"
              },
            },
            {
              id: "name",
              rule: {
                type: "contains_any",
                values: ["mis documentos tienen nombres diferentes.", "nombres diferentes"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "ask_document_list",
              objectiveIds: ["state_service"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "nombres diferentes",
                serviceDetail: "certificado de matrimonio",
                formalityLevel: "formal"
              },
            },
            {
              id: "missing",
              rule: {
                type: "contains_any",
                values: ["me falta uno de los documentos requeridos.", "documento faltante"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "ask_document_list",
              objectiveIds: ["state_service"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "documento faltante",
                serviceDetail: "opciones alternativas",
                formalityLevel: "formal"
              },
            }
          ],
        },
        {
          id: "ask_document_list",
          retryPrompt: "Pide la lista completa de documentos.",
          responses: [
            {
              id: "ask_document_list_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "Bien. Continuemos con el trámite.",
              nextStepId: "clarify_originals",
              objectiveIds: ["ask_document_list"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "clarify_originals",
          retryPrompt: "Pregunta si necesitas originales, copias o copias certificadas.",
          responses: [
            {
              id: "clarify_originals_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "Bien. Continuemos con el trámite.",
              nextStepId: "clarify_alternatives",
              objectiveIds: ["clarify_originals"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "clarify_alternatives",
          retryPrompt: "Pregunta por documentos alternativos.",
          responses: [
            {
              id: "clarify_alternatives_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "Bien. Continuemos con el trámite.",
              nextStepId: "confirm_name_match",
              objectiveIds: ["clarify_alternatives"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "confirm_name_match",
          retryPrompt: "Confirma cómo deben coincidir los nombres y las fechas.",
          responses: [
            {
              id: "confirm_name_match_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "Bien. Continuemos con el trámite.",
              nextStepId: "repeat_checklist",
              objectiveIds: ["confirm_name_match"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "repeat_checklist",
          retryPrompt: "Repite la lista final para confirmar que entendiste.",
          responses: [
            {
              id: "repeat_checklist_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "El trámite se completó correctamente.",
              completeMission: true,
              objectiveIds: ["repeat_checklist"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a government service conversation: Ask About Required Documents.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "state_service",
          retryPrompt: "Explain which service you are applying for.",
          responseSelection: "random_match",
          responses: [
            {
              id: "identity",
              rule: {
                type: "contains_any",
                values: ["i need to know which documents count as identification.", "proof of identity"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "ask_document_list",
              objectiveIds: ["state_service"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "proof of identity",
                serviceDetail: "passport or birth certificate",
                formalityLevel: "formal"
              },
            },
            {
              id: "residency",
              rule: {
                type: "contains_any",
                values: ["i need to know how to prove my address.", "proof of residency"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "ask_document_list",
              objectiveIds: ["state_service"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "proof of residency",
                serviceDetail: "bill or lease",
                formalityLevel: "formal"
              },
            },
            {
              id: "citizenship",
              rule: {
                type: "contains_any",
                values: ["i was asked for proof of citizenship or legal status.", "legal status"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "ask_document_list",
              objectiveIds: ["state_service"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "legal status",
                serviceDetail: "immigration document",
                formalityLevel: "formal"
              },
            },
            {
              id: "name",
              rule: {
                type: "contains_any",
                values: ["my documents show different names.", "different names"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "ask_document_list",
              objectiveIds: ["state_service"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "different names",
                serviceDetail: "marriage certificate",
                formalityLevel: "formal"
              },
            },
            {
              id: "missing",
              rule: {
                type: "contains_any",
                values: ["i am missing one of the required documents.", "missing document"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "ask_document_list",
              objectiveIds: ["state_service"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "missing document",
                serviceDetail: "alternative options",
                formalityLevel: "formal"
              },
            }
          ],
        },
        {
          id: "ask_document_list",
          retryPrompt: "Ask for the complete document list.",
          responses: [
            {
              id: "ask_document_list_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "Good. Let's continue with the process.",
              nextStepId: "clarify_originals",
              objectiveIds: ["ask_document_list"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "clarify_originals",
          retryPrompt: "Ask whether originals, copies, or certified copies are needed.",
          responses: [
            {
              id: "clarify_originals_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "Good. Let's continue with the process.",
              nextStepId: "clarify_alternatives",
              objectiveIds: ["clarify_originals"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "clarify_alternatives",
          retryPrompt: "Ask about alternative documents.",
          responses: [
            {
              id: "clarify_alternatives_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "Good. Let's continue with the process.",
              nextStepId: "confirm_name_match",
              objectiveIds: ["clarify_alternatives"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "confirm_name_match",
          retryPrompt: "Confirm how names and dates must match.",
          responses: [
            {
              id: "confirm_name_match_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "Good. Let's continue with the process.",
              nextStepId: "repeat_checklist",
              objectiveIds: ["confirm_name_match"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "repeat_checklist",
          retryPrompt: "Repeat the final checklist to confirm understanding.",
          responses: [
            {
              id: "repeat_checklist_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "The service conversation is complete.",
              completeMission: true,
              objectiveIds: ["repeat_checklist"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

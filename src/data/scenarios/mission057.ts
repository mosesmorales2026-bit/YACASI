import { ScenarioDefinition } from "../../services/scenario/types";

export const mission057Scenario: ScenarioDefinition = {
  missionIdPrefix: "057",
  title: "Register a Vehicle",
  speaker: "dmv_clerk",
  estimatedMinutes: 10,
  xp: 570,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica un trámite gubernamental: Register a Vehicle.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "state_vehicle_request",
          retryPrompt: "Explica qué servicio necesitas para el vehículo.",
          responseSelection: "random_match",
          responses: [
            {
              id: "new",
              rule: {
                type: "contains_any",
                values: ["compré un carro nuevo y necesito registrarlo.", "vehículo nuevo"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "provide_ownership",
              objectiveIds: ["state_vehicle_request"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "vehículo nuevo",
                serviceDetail: "comprado en concesionario",
                formalityLevel: "formal"
              },
            },
            {
              id: "used",
              rule: {
                type: "contains_any",
                values: ["compré un carro usado de un vendedor privado.", "vehículo usado"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "provide_ownership",
              objectiveIds: ["state_vehicle_request"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "vehículo usado",
                serviceDetail: "título firmado",
                formalityLevel: "formal"
              },
            },
            {
              id: "outstate",
              rule: {
                type: "contains_any",
                values: ["me mudé de otro estado y necesito registrar mi carro.", "registro de otro estado"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "provide_ownership",
              objectiveIds: ["state_vehicle_request"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "registro de otro estado",
                serviceDetail: "placas actuales",
                formalityLevel: "formal"
              },
            },
            {
              id: "gift",
              rule: {
                type: "contains_any",
                values: ["recibí un vehículo como regalo.", "vehículo regalado"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "provide_ownership",
              objectiveIds: ["state_vehicle_request"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "vehículo regalado",
                serviceDetail: "transferencia familiar",
                formalityLevel: "formal"
              },
            },
            {
              id: "replacement",
              rule: {
                type: "contains_any",
                values: ["necesito reemplazar mis placas y revisar el registro.", "placas de reemplazo"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "provide_ownership",
              objectiveIds: ["state_vehicle_request"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "placas de reemplazo",
                serviceDetail: "placa dañada",
                formalityLevel: "formal"
              },
            }
          ],
        },
        {
          id: "provide_ownership",
          retryPrompt: "Proporciona información de propiedad o título.",
          responses: [
            {
              id: "provide_ownership_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "Bien. Continuemos con el trámite.",
              nextStepId: "ask_insurance",
              objectiveIds: ["provide_ownership"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "ask_insurance",
          retryPrompt: "Pregunta por los requisitos de seguro.",
          responses: [
            {
              id: "ask_insurance_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "Bien. Continuemos con el trámite.",
              nextStepId: "ask_inspection",
              objectiveIds: ["ask_insurance"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "ask_inspection",
          retryPrompt: "Pregunta si se requiere inspección o prueba de emisiones.",
          responses: [
            {
              id: "ask_inspection_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "Bien. Continuemos con el trámite.",
              nextStepId: "confirm_costs",
              objectiveIds: ["ask_inspection"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "confirm_costs",
          retryPrompt: "Confirma impuestos, cargos de registro y pago.",
          responses: [
            {
              id: "confirm_costs_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "Bien. Continuemos con el trámite.",
              nextStepId: "confirm_documents",
              objectiveIds: ["confirm_costs"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "confirm_documents",
          retryPrompt: "Confirma los documentos, placas y registro que recibirás.",
          responses: [
            {
              id: "confirm_documents_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "El trámite se completó correctamente.",
              completeMission: true,
              objectiveIds: ["confirm_documents"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a government service conversation: Register a Vehicle.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "state_vehicle_request",
          retryPrompt: "Explain which vehicle service you need.",
          responseSelection: "random_match",
          responses: [
            {
              id: "new",
              rule: {
                type: "contains_any",
                values: ["i bought a new car and need to register it.", "new vehicle"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "provide_ownership",
              objectiveIds: ["state_vehicle_request"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "new vehicle",
                serviceDetail: "bought from a dealer",
                formalityLevel: "formal"
              },
            },
            {
              id: "used",
              rule: {
                type: "contains_any",
                values: ["i bought a used car from a private seller.", "used vehicle"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "provide_ownership",
              objectiveIds: ["state_vehicle_request"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "used vehicle",
                serviceDetail: "signed title",
                formalityLevel: "formal"
              },
            },
            {
              id: "outstate",
              rule: {
                type: "contains_any",
                values: ["i moved from another state and need to register my car.", "out-of-state registration"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "provide_ownership",
              objectiveIds: ["state_vehicle_request"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "out-of-state registration",
                serviceDetail: "current plates",
                formalityLevel: "formal"
              },
            },
            {
              id: "gift",
              rule: {
                type: "contains_any",
                values: ["i received a vehicle as a gift.", "gifted vehicle"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "provide_ownership",
              objectiveIds: ["state_vehicle_request"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "gifted vehicle",
                serviceDetail: "family transfer",
                formalityLevel: "formal"
              },
            },
            {
              id: "replacement",
              rule: {
                type: "contains_any",
                values: ["i need replacement plates and need to check the registration.", "replacement plates"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "provide_ownership",
              objectiveIds: ["state_vehicle_request"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "replacement plates",
                serviceDetail: "damaged plate",
                formalityLevel: "formal"
              },
            }
          ],
        },
        {
          id: "provide_ownership",
          retryPrompt: "Provide ownership or title information.",
          responses: [
            {
              id: "provide_ownership_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "Good. Let's continue with the process.",
              nextStepId: "ask_insurance",
              objectiveIds: ["provide_ownership"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "ask_insurance",
          retryPrompt: "Ask about insurance requirements.",
          responses: [
            {
              id: "ask_insurance_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "Good. Let's continue with the process.",
              nextStepId: "ask_inspection",
              objectiveIds: ["ask_insurance"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "ask_inspection",
          retryPrompt: "Ask whether an inspection or emissions test is required.",
          responses: [
            {
              id: "ask_inspection_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "Good. Let's continue with the process.",
              nextStepId: "confirm_costs",
              objectiveIds: ["ask_inspection"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "confirm_costs",
          retryPrompt: "Confirm taxes, registration fees, and payment.",
          responses: [
            {
              id: "confirm_costs_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "Good. Let's continue with the process.",
              nextStepId: "confirm_documents",
              objectiveIds: ["confirm_costs"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "confirm_documents",
          retryPrompt: "Confirm the documents, plates, and registration you will receive.",
          responses: [
            {
              id: "confirm_documents_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "The service conversation is complete.",
              completeMission: true,
              objectiveIds: ["confirm_documents"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

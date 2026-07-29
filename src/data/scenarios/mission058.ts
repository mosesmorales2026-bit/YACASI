import { ScenarioDefinition } from "../../services/scenario/types";

export const mission058Scenario: ScenarioDefinition = {
  missionIdPrefix: "058",
  title: "Update Your Address",
  speaker: "government_clerk",
  estimatedMinutes: 10,
  xp: 580,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica un trámite gubernamental: Update Your Address.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "request_address_change",
          retryPrompt: "Solicita el cambio de dirección.",
          responseSelection: "random_match",
          responses: [
            {
              id: "license",
              rule: {
                type: "contains_any",
                values: ["necesito cambiar la dirección en mi licencia.", "dirección de licencia"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "provide_old_new",
              objectiveIds: ["request_address_change"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "dirección de licencia",
                serviceDetail: "mudanza reciente",
                formalityLevel: "formal"
              },
            },
            {
              id: "vehicle",
              rule: {
                type: "contains_any",
                values: ["necesito actualizar la dirección del registro de mi carro.", "dirección de vehículo"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "provide_old_new",
              objectiveIds: ["request_address_change"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "dirección de vehículo",
                serviceDetail: "registro actual",
                formalityLevel: "formal"
              },
            },
            {
              id: "both",
              rule: {
                type: "contains_any",
                values: ["necesito actualizar mi licencia y el registro del carro.", "actualización múltiple"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "provide_old_new",
              objectiveIds: ["request_address_change"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "actualización múltiple",
                serviceDetail: "licencia y vehículo",
                formalityLevel: "formal"
              },
            },
            {
              id: "mail",
              rule: {
                type: "contains_any",
                values: ["no estoy recibiendo correspondencia en mi nueva dirección.", "correo oficial"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "provide_old_new",
              objectiveIds: ["request_address_change"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "correo oficial",
                serviceDetail: "dirección postal",
                formalityLevel: "formal"
              },
            },
            {
              id: "online",
              rule: {
                type: "contains_any",
                values: ["intenté cambiar mi dirección por internet y no funcionó.", "problema en línea"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "provide_old_new",
              objectiveIds: ["request_address_change"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "problema en línea",
                serviceDetail: "cuenta bloqueada",
                formalityLevel: "formal"
              },
            }
          ],
        },
        {
          id: "provide_old_new",
          retryPrompt: "Proporciona la dirección anterior y la nueva.",
          responses: [
            {
              id: "provide_old_new_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "Bien. Continuemos con el trámite.",
              nextStepId: "confirm_records",
              objectiveIds: ["provide_old_new"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "confirm_records",
          retryPrompt: "Confirma qué registros gubernamentales necesitan actualización.",
          responses: [
            {
              id: "confirm_records_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "Bien. Continuemos con el trámite.",
              nextStepId: "ask_proof",
              objectiveIds: ["confirm_records"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "ask_proof",
          retryPrompt: "Pregunta qué comprobante de dirección se acepta.",
          responses: [
            {
              id: "ask_proof_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "Bien. Continuemos con el trámite.",
              nextStepId: "confirm_deadline",
              objectiveIds: ["ask_proof"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "confirm_deadline",
          retryPrompt: "Pregunta si hay una fecha límite para actualizar.",
          responses: [
            {
              id: "confirm_deadline_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "Bien. Continuemos con el trámite.",
              nextStepId: "confirm_completion",
              objectiveIds: ["confirm_deadline"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "confirm_completion",
          retryPrompt: "Confirma que el cambio se completó y si necesitas un documento nuevo.",
          responses: [
            {
              id: "confirm_completion_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "El trámite se completó correctamente.",
              completeMission: true,
              objectiveIds: ["confirm_completion"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a government service conversation: Update Your Address.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "request_address_change",
          retryPrompt: "Request the address change.",
          responseSelection: "random_match",
          responses: [
            {
              id: "license",
              rule: {
                type: "contains_any",
                values: ["i need to change the address on my license.", "license address"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "provide_old_new",
              objectiveIds: ["request_address_change"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "license address",
                serviceDetail: "recent move",
                formalityLevel: "formal"
              },
            },
            {
              id: "vehicle",
              rule: {
                type: "contains_any",
                values: ["i need to update the address on my vehicle registration.", "vehicle address"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "provide_old_new",
              objectiveIds: ["request_address_change"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "vehicle address",
                serviceDetail: "current registration",
                formalityLevel: "formal"
              },
            },
            {
              id: "both",
              rule: {
                type: "contains_any",
                values: ["i need to update my license and vehicle registration.", "multiple update"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "provide_old_new",
              objectiveIds: ["request_address_change"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "multiple update",
                serviceDetail: "license and vehicle",
                formalityLevel: "formal"
              },
            },
            {
              id: "mail",
              rule: {
                type: "contains_any",
                values: ["i am not receiving official mail at my new address.", "official mail"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "provide_old_new",
              objectiveIds: ["request_address_change"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "official mail",
                serviceDetail: "mailing address",
                formalityLevel: "formal"
              },
            },
            {
              id: "online",
              rule: {
                type: "contains_any",
                values: ["i tried to change my address online and it did not work.", "online issue"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "provide_old_new",
              objectiveIds: ["request_address_change"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "online issue",
                serviceDetail: "locked account",
                formalityLevel: "formal"
              },
            }
          ],
        },
        {
          id: "provide_old_new",
          retryPrompt: "Provide the old and new addresses.",
          responses: [
            {
              id: "provide_old_new_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "Good. Let's continue with the process.",
              nextStepId: "confirm_records",
              objectiveIds: ["provide_old_new"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "confirm_records",
          retryPrompt: "Confirm which government records need updating.",
          responses: [
            {
              id: "confirm_records_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "Good. Let's continue with the process.",
              nextStepId: "ask_proof",
              objectiveIds: ["confirm_records"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "ask_proof",
          retryPrompt: "Ask what proof of address is accepted.",
          responses: [
            {
              id: "ask_proof_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "Good. Let's continue with the process.",
              nextStepId: "confirm_deadline",
              objectiveIds: ["ask_proof"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "confirm_deadline",
          retryPrompt: "Ask whether there is a deadline for updating.",
          responses: [
            {
              id: "confirm_deadline_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "Good. Let's continue with the process.",
              nextStepId: "confirm_completion",
              objectiveIds: ["confirm_deadline"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "confirm_completion",
          retryPrompt: "Confirm that the change was completed and whether a new document is needed.",
          responses: [
            {
              id: "confirm_completion_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "The service conversation is complete.",
              completeMission: true,
              objectiveIds: ["confirm_completion"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

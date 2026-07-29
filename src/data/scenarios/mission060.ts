import { ScenarioDefinition } from "../../services/scenario/types";

export const mission060Scenario: ScenarioDefinition = {
  missionIdPrefix: "060",
  title: "Take the Driving Test",
  speaker: "driving_examiner",
  estimatedMinutes: 10,
  xp: 600,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica un trámite gubernamental: Take the Driving Test.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "check_in",
          retryPrompt: "Regístrate para el examen.",
          responseSelection: "random_match",
          responses: [
            {
              id: "road",
              rule: {
                type: "contains_any",
                values: ["estoy aquí para el examen práctico de manejo.", "examen práctico"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "confirm_documents",
              objectiveIds: ["check_in"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "examen práctico",
                serviceDetail: "cita confirmada",
                formalityLevel: "formal"
              },
            },
            {
              id: "written",
              rule: {
                type: "contains_any",
                values: ["necesito tomar el examen escrito.", "examen escrito"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "confirm_documents",
              objectiveIds: ["check_in"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "examen escrito",
                serviceDetail: "primera vez",
                formalityLevel: "formal"
              },
            },
            {
              id: "retake",
              rule: {
                type: "contains_any",
                values: ["estoy aquí para repetir el examen.", "repetición de examen"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "confirm_documents",
              objectiveIds: ["check_in"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "repetición de examen",
                serviceDetail: "intento anterior",
                formalityLevel: "formal"
              },
            },
            {
              id: "vehicle",
              rule: {
                type: "contains_any",
                values: ["quiero confirmar que mi vehículo cumple los requisitos.", "vehículo de examen"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "confirm_documents",
              objectiveIds: ["check_in"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "vehículo de examen",
                serviceDetail: "seguro y luces",
                formalityLevel: "formal"
              },
            },
            {
              id: "instructions",
              rule: {
                type: "contains_any",
                values: ["quiero asegurarme de entender las instrucciones del examinador.", "instrucciones"],
              },
              reply: "Entiendo. Voy a revisar su solicitud.",
              nextStepId: "confirm_documents",
              objectiveIds: ["check_in"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "instrucciones",
                serviceDetail: "preguntas antes de comenzar",
                formalityLevel: "formal"
              },
            }
          ],
        },
        {
          id: "confirm_documents",
          retryPrompt: "Confirma tu permiso, identificación, seguro y registro.",
          responses: [
            {
              id: "confirm_documents_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "Bien. Continuemos con el trámite.",
              nextStepId: "ask_test_format",
              objectiveIds: ["confirm_documents"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "ask_test_format",
          retryPrompt: "Pregunta cómo funcionará el examen.",
          responses: [
            {
              id: "ask_test_format_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "Bien. Continuemos con el trámite.",
              nextStepId: "clarify_instruction",
              objectiveIds: ["ask_test_format"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "clarify_instruction",
          retryPrompt: "Pide aclaración cortésmente si una instrucción no está clara.",
          responses: [
            {
              id: "clarify_instruction_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "Bien. Continuemos con el trámite.",
              nextStepId: "respond_feedback",
              objectiveIds: ["clarify_instruction"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "respond_feedback",
          retryPrompt: "Responde apropiadamente a los comentarios del examinador.",
          responses: [
            {
              id: "respond_feedback_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "Bien. Continuemos con el trámite.",
              nextStepId: "confirm_results",
              objectiveIds: ["respond_feedback"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "confirm_results",
          retryPrompt: "Pregunta por el resultado y los próximos pasos.",
          responses: [
            {
              id: "confirm_results_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "tengo los documentos", "quiero confirmar", "de acuerdo", "gracias"],
              },
              reply: "El trámite se completó correctamente.",
              completeMission: true,
              objectiveIds: ["confirm_results"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a government service conversation: Take the Driving Test.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "check_in",
          retryPrompt: "Check in for the test.",
          responseSelection: "random_match",
          responses: [
            {
              id: "road",
              rule: {
                type: "contains_any",
                values: ["i am here for the road test.", "road test"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "confirm_documents",
              objectiveIds: ["check_in"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "road test",
                serviceDetail: "confirmed appointment",
                formalityLevel: "formal"
              },
            },
            {
              id: "written",
              rule: {
                type: "contains_any",
                values: ["i need to take the written test.", "written test"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "confirm_documents",
              objectiveIds: ["check_in"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "written test",
                serviceDetail: "first attempt",
                formalityLevel: "formal"
              },
            },
            {
              id: "retake",
              rule: {
                type: "contains_any",
                values: ["i am here to retake the test.", "test retake"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "confirm_documents",
              objectiveIds: ["check_in"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "test retake",
                serviceDetail: "previous attempt",
                formalityLevel: "formal"
              },
            },
            {
              id: "vehicle",
              rule: {
                type: "contains_any",
                values: ["i want to confirm that my vehicle meets the requirements.", "test vehicle"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "confirm_documents",
              objectiveIds: ["check_in"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "test vehicle",
                serviceDetail: "insurance and lights",
                formalityLevel: "formal"
              },
            },
            {
              id: "instructions",
              rule: {
                type: "contains_any",
                values: ["i want to make sure i understand the examiner's instructions.", "instructions"],
              },
              reply: "I understand. I will review your request.",
              nextStepId: "confirm_documents",
              objectiveIds: ["check_in"],
              evidenceTags: ["government_service_selected"],
              memoryUpdates: {
                serviceType: "instructions",
                serviceDetail: "questions before starting",
                formalityLevel: "formal"
              },
            }
          ],
        },
        {
          id: "confirm_documents",
          retryPrompt: "Confirm your permit, identification, insurance, and registration.",
          responses: [
            {
              id: "confirm_documents_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "Good. Let's continue with the process.",
              nextStepId: "ask_test_format",
              objectiveIds: ["confirm_documents"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "ask_test_format",
          retryPrompt: "Ask how the test will work.",
          responses: [
            {
              id: "ask_test_format_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "Good. Let's continue with the process.",
              nextStepId: "clarify_instruction",
              objectiveIds: ["ask_test_format"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "clarify_instruction",
          retryPrompt: "Politely ask for clarification if an instruction is unclear.",
          responses: [
            {
              id: "clarify_instruction_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "Good. Let's continue with the process.",
              nextStepId: "respond_feedback",
              objectiveIds: ["clarify_instruction"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "respond_feedback",
          retryPrompt: "Respond appropriately to examiner feedback.",
          responses: [
            {
              id: "respond_feedback_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "Good. Let's continue with the process.",
              nextStepId: "confirm_results",
              objectiveIds: ["respond_feedback"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding"],
            },
          ],
        },
        {
          id: "confirm_results",
          retryPrompt: "Ask about the result and next steps.",
          responses: [
            {
              id: "confirm_results_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i have the documents", "i want to confirm", "okay", "thank you"],
              },
              reply: "The service conversation is complete.",
              completeMission: true,
              objectiveIds: ["confirm_results"],
              evidenceTags: ["formal_service_language", "document_clarity", "process_understanding", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

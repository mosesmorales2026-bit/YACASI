import { ScenarioDefinition } from "../../services/scenario/types";

export const mission030Scenario: ScenarioDefinition = {
  missionIdPrefix: "030",
  title: "Handle a Pharmacy Problem",
  speaker: "pharmacy_technician",
  estimatedMinutes: 10,
  xp: 300,
  objectiveCount: 6,
  variants: {
    es: {
      opening:
        "Hay un problema con tu receta. Explica la situación, pide una solución y confirma el próximo paso.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "report_problem",
          retryPrompt:
            "Explica qué problema tienes con la receta.",
          responseSelection: "random_match",
          responses: [
            {
              id: "wrong_medication",
              rule: {
                type: "contains_any",
                values: [
                  "me dieron el medicamento equivocado",
                  "este no es mi medicamento",
                  "la medicina es incorrecta",
                  "recibí otra receta",
                  "recibi otra receta"
                ],
              },
              reply:
                "Lo siento. No use el medicamento. ¿Puede decirme qué esperaba recibir?",
              nextStepId: "provide_details",
              objectiveIds: ["report_problem"],
              evidenceTags: ["wrong_medication_problem"],
              memoryUpdates: {
                problemType: "medicamento equivocado",
                expectedItem: "amoxicilina de 500 mg",
                resolution: "corregir y reemplazar la receta"
              },
            },
            {
              id: "missing_prescription",
              rule: {
                type: "contains_any",
                values: [
                  "no encuentran mi receta",
                  "mi receta no aparece",
                  "el doctor envió la receta",
                  "el doctor envio la receta",
                  "la farmacia no tiene mi receta"
                ],
              },
              reply:
                "Entiendo. ¿Cuándo la envió el consultorio y qué medicamento era?",
              nextStepId: "provide_details",
              objectiveIds: ["report_problem"],
              evidenceTags: ["missing_prescription_problem"],
              memoryUpdates: {
                problemType: "receta no recibida",
                expectedItem: "loratadina de 10 mg",
                resolution: "contactar al consultorio y localizar la receta"
              },
            },
            {
              id: "insurance_rejection",
              rule: {
                type: "contains_any",
                values: [
                  "mi seguro rechazó la receta",
                  "mi seguro rechazo la receta",
                  "el seguro no la cubre",
                  "el copago es demasiado alto",
                  "hay un problema con el seguro"
                ],
              },
              reply:
                "Entiendo. ¿Desea que revisemos la información del seguro o las opciones de pago?",
              nextStepId: "provide_details",
              objectiveIds: ["report_problem"],
              evidenceTags: ["insurance_rejection_problem"],
              memoryUpdates: {
                problemType: "rechazo del seguro",
                expectedItem: "ibuprofeno de 600 mg",
                resolution: "revisar el seguro y ofrecer opciones de pago"
              },
            },
            {
              id: "delayed_fill",
              rule: {
                type: "contains_any",
                values: [
                  "mi receta todavía no está lista",
                  "mi receta todavia no esta lista",
                  "me dijeron que estaría lista hoy",
                  "me dijeron que estaria lista hoy",
                  "la receta está retrasada",
                  "la receta esta retrasada"
                ],
              },
              reply:
                "Lo siento por la demora. ¿A qué hora le dijeron que estaría lista?",
              nextStepId: "provide_details",
              objectiveIds: ["report_problem"],
              evidenceTags: ["delayed_fill_problem"],
              memoryUpdates: {
                problemType: "receta retrasada",
                expectedItem: "medicamento listo hoy",
                resolution: "confirmar el tiempo de espera y priorizar la preparación"
              },
            },
          ],
        },
        {
          id: "provide_details",
          retryPrompt:
            "Da los detalles solicitados sobre la receta.",
          responses: [
            {
              id: "details_given",
              rule: {
                type: "contains_any",
                values: [
                  "esperaba amoxicilina de 500 mg",
                  "era loratadina de 10 mg",
                  "es ibuprofeno de 600 mg",
                  "la enviaron esta mañana",
                  "me dijeron que estaría lista a las tres",
                  "me dijeron que estaria lista a las tres",
                  "me dijeron que estaría lista hoy",
                  "me dijeron que estaria lista hoy"
                ],
              },
              reply:
                "Gracias. Voy a revisar el sistema. ¿Puede confirmar su nombre completo y fecha de nacimiento?",
              nextStepId: "verify_identity",
              objectiveIds: ["provide_details"],
              evidenceTags: ["problem_details_provided"],
            },
          ],
        },
        {
          id: "verify_identity",
          retryPrompt:
            "Confirma tu nombre completo y fecha de nacimiento.",
          responses: [
            {
              id: "identity_verified",
              rule: {
                type: "contains_any",
                values: [
                  "me llamo carlos rivera y nací el 16 de noviembre de 1990",
                  "me llamo carlos rivera y naci el 16 de noviembre de 1990",
                  "carlos rivera, 16 de noviembre de 1990",
                  "mi nombre es carlos rivera y mi fecha de nacimiento es el 16 de noviembre de 1990"
                ],
              },
              reply:
                "Gracias. Confirmé su identidad y veo el problema de {{problemType}}.",
              nextStepId: "request_resolution",
              objectiveIds: ["verify_identity"],
              evidenceTags: ["identity_verified", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "request_resolution",
          retryPrompt:
            "Pide una solución clara.",
          responses: [
            {
              id: "request_fix",
              rule: {
                type: "contains_any",
                values: [
                  "pueden corregirlo hoy",
                  "necesito una solución",
                  "qué pueden hacer",
                  "que pueden hacer",
                  "pueden resolverlo ahora",
                  "quiero que revisen la receta"
                ],
              },
              reply:
                "Podemos {{resolution}}. ¿Desea esperar aquí o recibir una llamada cuando esté listo?",
              nextStepId: "choose_followup",
              objectiveIds: ["request_resolution"],
              evidenceTags: ["resolution_requested", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "choose_followup",
          retryPrompt:
            "Elige esperar o recibir una llamada.",
          responses: [
            {
              id: "wait_in_store",
              rule: {
                type: "contains_any",
                values: [
                  "esperaré aquí",
                  "esperare aqui",
                  "puedo esperar",
                  "me quedaré en la farmacia",
                  "me quedare en la farmacia"
                ],
              },
              reply:
                "De acuerdo. El tiempo estimado es de 20 minutos. Le llamaremos por su nombre.",
              nextStepId: "confirm_escalation",
              objectiveIds: ["choose_followup"],
              evidenceTags: ["wait_in_store"],
              memoryUpdates: {
                followupMethod: "esperar en la farmacia",
                estimatedTime: "20 minutos"
              },
            },
            {
              id: "request_call",
              rule: {
                type: "contains_any",
                values: [
                  "prefiero una llamada",
                  "llámenme cuando esté listo",
                  "llamenme cuando este listo",
                  "pueden llamarme",
                  "quiero recibir una llamada"
                ],
              },
              reply:
                "Perfecto. Le llamaremos al número registrado cuando esté resuelto.",
              nextStepId: "confirm_escalation",
              objectiveIds: ["choose_followup"],
              evidenceTags: ["phone_followup"],
              memoryUpdates: {
                followupMethod: "llamada telefónica",
                estimatedTime: "antes de cerrar"
              },
            },
          ],
        },
        {
          id: "confirm_escalation",
          retryPrompt:
            "Pregunta qué pasará si el problema no se resuelve.",
          responses: [
            {
              id: "ask_escalation",
              rule: {
                type: "contains_any",
                values: [
                  "qué hago si no se resuelve",
                  "que hago si no se resuelve",
                  "con quién hablo si sigue el problema",
                  "con quien hablo si sigue el problema",
                  "puedo hablar con el farmacéutico",
                  "puedo hablar con el farmaceutico"
                ],
              },
              reply:
                "Si no se resuelve, pida hablar con el farmacéutico encargado. También podemos contactar al consultorio o al seguro.",
              nextStepId: "confirm_next_step",
              objectiveIds: ["confirm_escalation"],
              evidenceTags: ["escalation_plan_requested"],
            },
          ],
        },
        {
          id: "confirm_next_step",
          retryPrompt:
            "Confirma el próximo paso y agradece.",
          responses: [
            {
              id: "complete_problem_resolution",
              rule: {
                type: "contains_any",
                values: [
                  "entiendo el próximo paso",
                  "entiendo el proximo paso",
                  "esperaré la llamada",
                  "esperare la llamada",
                  "esperaré aquí",
                  "esperare aqui",
                  "gracias por ayudarme",
                  "de acuerdo, gracias"
                ],
              },
              reply:
                "Perfecto. Vamos a {{resolution}} y el seguimiento será por {{followupMethod}}. Gracias por su paciencia.",
              completeMission: true,
              objectiveIds: ["confirm_next_step"],
              evidenceTags: ["problem_resolution_confirmed", "polite_closing", "conversation_memory_used"],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "There is a problem with your prescription. Explain the situation, request a solution, and confirm the next step.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "report_problem",
          retryPrompt:
            "Explain the problem with your prescription.",
          responseSelection: "random_match",
          responses: [
            {
              id: "wrong_medication",
              rule: {
                type: "contains_any",
                values: [
                  "i was given the wrong medication",
                  "this is not my medication",
                  "the medicine is incorrect",
                  "i received someone else's prescription",
                  "i received someone elses prescription"
                ],
              },
              reply:
                "I'm sorry. Do not use the medication. What were you expecting to receive?",
              nextStepId: "provide_details",
              objectiveIds: ["report_problem"],
              evidenceTags: ["wrong_medication_problem"],
              memoryUpdates: {
                problemType: "wrong medication",
                expectedItem: "500 mg amoxicillin",
                resolution: "correct and replace the prescription"
              },
            },
            {
              id: "missing_prescription",
              rule: {
                type: "contains_any",
                values: [
                  "you cannot find my prescription",
                  "my prescription is missing",
                  "the doctor sent the prescription",
                  "the pharmacy does not have my prescription"
                ],
              },
              reply:
                "I understand. When did the office send it, and what medication was it?",
              nextStepId: "provide_details",
              objectiveIds: ["report_problem"],
              evidenceTags: ["missing_prescription_problem"],
              memoryUpdates: {
                problemType: "missing prescription",
                expectedItem: "10 mg loratadine",
                resolution: "contact the doctor's office and locate the prescription"
              },
            },
            {
              id: "insurance_rejection",
              rule: {
                type: "contains_any",
                values: [
                  "my insurance rejected the prescription",
                  "my insurance does not cover it",
                  "the copay is too high",
                  "there is a problem with my insurance"
                ],
              },
              reply:
                "I understand. Would you like us to review the insurance information or payment options?",
              nextStepId: "provide_details",
              objectiveIds: ["report_problem"],
              evidenceTags: ["insurance_rejection_problem"],
              memoryUpdates: {
                problemType: "insurance rejection",
                expectedItem: "600 mg ibuprofen",
                resolution: "review the insurance and offer payment options"
              },
            },
            {
              id: "delayed_fill",
              rule: {
                type: "contains_any",
                values: [
                  "my prescription is still not ready",
                  "i was told it would be ready today",
                  "the prescription is delayed",
                  "it should have been ready already"
                ],
              },
              reply:
                "I'm sorry for the delay. What time were you told it would be ready?",
              nextStepId: "provide_details",
              objectiveIds: ["report_problem"],
              evidenceTags: ["delayed_fill_problem"],
              memoryUpdates: {
                problemType: "delayed prescription",
                expectedItem: "medication ready today",
                resolution: "confirm the wait time and prioritize the fill"
              },
            },
          ],
        },
        {
          id: "provide_details",
          retryPrompt:
            "Give the requested prescription details.",
          responses: [
            {
              id: "details_given",
              rule: {
                type: "contains_any",
                values: [
                  "i expected 500 mg amoxicillin",
                  "it was 10 mg loratadine",
                  "it is 600 mg ibuprofen",
                  "they sent it this morning",
                  "they said it would be ready at three",
                  "they said it would be ready today"
                ],
              },
              reply:
                "Thank you. I'll check the system. Can you confirm your full name and date of birth?",
              nextStepId: "verify_identity",
              objectiveIds: ["provide_details"],
              evidenceTags: ["problem_details_provided"],
            },
          ],
        },
        {
          id: "verify_identity",
          retryPrompt:
            "Confirm your full name and date of birth.",
          responses: [
            {
              id: "identity_verified",
              rule: {
                type: "contains_any",
                values: [
                  "my name is carlos rivera and i was born on november 16, 1990",
                  "carlos rivera, november 16, 1990",
                  "my name is carlos rivera and my date of birth is november 16, 1990"
                ],
              },
              reply:
                "Thank you. I confirmed your identity and found the {{problemType}} issue.",
              nextStepId: "request_resolution",
              objectiveIds: ["verify_identity"],
              evidenceTags: ["identity_verified", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "request_resolution",
          retryPrompt:
            "Ask for a clear solution.",
          responses: [
            {
              id: "request_fix",
              rule: {
                type: "contains_any",
                values: [
                  "can you fix it today",
                  "i need a solution",
                  "what can you do",
                  "can you resolve it now",
                  "please review the prescription"
                ],
              },
              reply:
                "We can {{resolution}}. Would you like to wait here or receive a call when it is ready?",
              nextStepId: "choose_followup",
              objectiveIds: ["request_resolution"],
              evidenceTags: ["resolution_requested", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "choose_followup",
          retryPrompt:
            "Choose to wait or receive a call.",
          responses: [
            {
              id: "wait_in_store",
              rule: {
                type: "contains_any",
                values: [
                  "i'll wait here",
                  "ill wait here",
                  "i can wait",
                  "i'll stay at the pharmacy",
                  "ill stay at the pharmacy"
                ],
              },
              reply:
                "Okay. The estimated wait is 20 minutes. We will call your name.",
              nextStepId: "confirm_escalation",
              objectiveIds: ["choose_followup"],
              evidenceTags: ["wait_in_store"],
              memoryUpdates: {
                followupMethod: "waiting in the pharmacy",
                estimatedTime: "20 minutes"
              },
            },
            {
              id: "request_call",
              rule: {
                type: "contains_any",
                values: [
                  "i prefer a call",
                  "call me when it is ready",
                  "you can call me",
                  "i want a phone call"
                ],
              },
              reply:
                "Perfect. We will call the number on file when the issue is resolved.",
              nextStepId: "confirm_escalation",
              objectiveIds: ["choose_followup"],
              evidenceTags: ["phone_followup"],
              memoryUpdates: {
                followupMethod: "a phone call",
                estimatedTime: "before closing"
              },
            },
          ],
        },
        {
          id: "confirm_escalation",
          retryPrompt:
            "Ask what happens if the issue is not resolved.",
          responses: [
            {
              id: "ask_escalation",
              rule: {
                type: "contains_any",
                values: [
                  "what should i do if it is not resolved",
                  "who do i speak with if the problem continues",
                  "can i speak with the pharmacist",
                  "what happens if you cannot fix it"
                ],
              },
              reply:
                "If it is not resolved, ask for the pharmacist in charge. We can also contact the doctor's office or insurance company.",
              nextStepId: "confirm_next_step",
              objectiveIds: ["confirm_escalation"],
              evidenceTags: ["escalation_plan_requested"],
            },
          ],
        },
        {
          id: "confirm_next_step",
          retryPrompt:
            "Confirm the next step and thank the employee.",
          responses: [
            {
              id: "complete_problem_resolution",
              rule: {
                type: "contains_any",
                values: [
                  "i understand the next step",
                  "i'll wait for the call",
                  "ill wait for the call",
                  "i'll wait here",
                  "ill wait here",
                  "thank you for helping me",
                  "okay, thank you"
                ],
              },
              reply:
                "Perfect. We will {{resolution}}, and follow up through {{followupMethod}}. Thank you for your patience.",
              completeMission: true,
              objectiveIds: ["confirm_next_step"],
              evidenceTags: ["problem_resolution_confirmed", "polite_closing", "conversation_memory_used"],
            },
          ],
        },
      ],
    },
  },
};

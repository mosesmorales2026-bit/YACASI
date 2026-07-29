import { ScenarioDefinition } from "../../services/scenario/types";

export const mission044Scenario: ScenarioDefinition = {
  missionIdPrefix: "044",
  title: "Talk to a Neighbor",
  speaker: "neighbor",
  estimatedMinutes: 10,
  xp: 440,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación sobre vivienda: Talk to a Neighbor.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "start_politely",
          retryPrompt: "Comienza la conversación de manera cortés.",
          responseSelection: "random_match",
          responses: [
            {
              id: "noise",
              rule: {
                type: "contains_any",
                values: ["quiero hablar sobre el ruido durante la noche.", "ruido nocturno"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "state_issue",
              objectiveIds: ["start_politely"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "ruido nocturno",
                housingDetail: "después de las 10"
              },
            },
            {
              id: "parking",
              rule: {
                type: "contains_any",
                values: ["quiero hablar sobre un espacio de estacionamiento.", "estacionamiento"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "state_issue",
              objectiveIds: ["start_politely"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "estacionamiento",
                housingDetail: "espacio asignado"
              },
            },
            {
              id: "package",
              rule: {
                type: "contains_any",
                values: ["creo que recibiste mi paquete por error.", "paquete entregado mal"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "state_issue",
              objectiveIds: ["start_politely"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "paquete entregado mal",
                housingDetail: "caja pequeña"
              },
            },
            {
              id: "trash",
              rule: {
                type: "contains_any",
                values: ["quiero hablar sobre basura dejada en el pasillo.", "basura en el pasillo"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "state_issue",
              objectiveIds: ["start_politely"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "basura en el pasillo",
                housingDetail: "área común"
              },
            },
            {
              id: "introduction",
              rule: {
                type: "contains_any",
                values: ["quiero presentarme porque soy nuevo en el edificio.", "presentación"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "state_issue",
              objectiveIds: ["start_politely"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "presentación",
                housingDetail: "nuevo vecino"
              },
            }
          ],
        },
        {
          id: "state_issue",
          retryPrompt: "Explica el problema sin acusar.",
          responses: [
            {
              id: "state_issue_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "Gracias. Continuemos.",
              nextStepId: "give_details",
              objectiveIds: ["state_issue"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "give_details",
          retryPrompt: "Da los detalles importantes de hora, lugar u objeto.",
          responses: [
            {
              id: "give_details_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "Gracias. Continuemos.",
              nextStepId: "request_solution",
              objectiveIds: ["give_details"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "request_solution",
          retryPrompt: "Pide una solución razonable.",
          responses: [
            {
              id: "request_solution_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "Gracias. Continuemos.",
              nextStepId: "confirm_agreement",
              objectiveIds: ["request_solution"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "confirm_agreement",
          retryPrompt: "Confirma lo que hará cada persona.",
          responses: [
            {
              id: "confirm_agreement_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "Gracias. Continuemos.",
              nextStepId: "close_friendly",
              objectiveIds: ["confirm_agreement"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "close_friendly",
          retryPrompt: "Agradece al vecino y termina con respeto.",
          responses: [
            {
              id: "close_friendly_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "La conversación de vivienda se completó correctamente.",
              completeMission: true,
              objectiveIds: ["close_friendly"],
              evidenceTags: ["clear_housing_language", "polite_tone", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a housing conversation: Talk to a Neighbor.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "start_politely",
          retryPrompt: "Start the conversation politely.",
          responseSelection: "random_match",
          responses: [
            {
              id: "noise",
              rule: {
                type: "contains_any",
                values: ["i want to talk about noise late at night.", "late-night noise"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "state_issue",
              objectiveIds: ["start_politely"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "late-night noise",
                housingDetail: "after 10 p.m."
              },
            },
            {
              id: "parking",
              rule: {
                type: "contains_any",
                values: ["i want to talk about a parking space.", "parking"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "state_issue",
              objectiveIds: ["start_politely"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "parking",
                housingDetail: "assigned space"
              },
            },
            {
              id: "package",
              rule: {
                type: "contains_any",
                values: ["i think you received my package by mistake.", "misdelivered package"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "state_issue",
              objectiveIds: ["start_politely"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "misdelivered package",
                housingDetail: "small box"
              },
            },
            {
              id: "trash",
              rule: {
                type: "contains_any",
                values: ["i want to talk about trash left in the hallway.", "hallway trash"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "state_issue",
              objectiveIds: ["start_politely"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "hallway trash",
                housingDetail: "common area"
              },
            },
            {
              id: "introduction",
              rule: {
                type: "contains_any",
                values: ["i want to introduce myself because i am new to the building.", "introduction"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "state_issue",
              objectiveIds: ["start_politely"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "introduction",
                housingDetail: "new neighbor"
              },
            }
          ],
        },
        {
          id: "state_issue",
          retryPrompt: "Explain the issue without accusing.",
          responses: [
            {
              id: "state_issue_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "Thank you. Let's continue.",
              nextStepId: "give_details",
              objectiveIds: ["state_issue"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "give_details",
          retryPrompt: "Give the important time, place, or item details.",
          responses: [
            {
              id: "give_details_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "Thank you. Let's continue.",
              nextStepId: "request_solution",
              objectiveIds: ["give_details"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "request_solution",
          retryPrompt: "Ask for a reasonable solution.",
          responses: [
            {
              id: "request_solution_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "Thank you. Let's continue.",
              nextStepId: "confirm_agreement",
              objectiveIds: ["request_solution"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "confirm_agreement",
          retryPrompt: "Confirm what each person will do.",
          responses: [
            {
              id: "confirm_agreement_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "Thank you. Let's continue.",
              nextStepId: "close_friendly",
              objectiveIds: ["confirm_agreement"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "close_friendly",
          retryPrompt: "Thank the neighbor and close respectfully.",
          responses: [
            {
              id: "close_friendly_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "The housing conversation is complete.",
              completeMission: true,
              objectiveIds: ["close_friendly"],
              evidenceTags: ["clear_housing_language", "polite_tone", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

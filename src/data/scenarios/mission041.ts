import { ScenarioDefinition } from "../../services/scenario/types";

export const mission041Scenario: ScenarioDefinition = {
  missionIdPrefix: "041",
  title: "Ask About an Apartment",
  speaker: "leasing_agent",
  estimatedMinutes: 10,
  xp: 410,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación sobre vivienda: Ask About an Apartment.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "ask_listing",
          retryPrompt: "Pregunta por el anuncio del apartamento.",
          responseSelection: "random_match",
          responses: [
            {
              id: "rent",
              rule: {
                type: "contains_any",
                values: ["quiero saber cuánto cuesta el alquiler mensual.", "alquiler mensual"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "confirm_price",
              objectiveIds: ["ask_listing"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "alquiler mensual",
                housingDetail: "$1,650"
              },
            },
            {
              id: "deposit",
              rule: {
                type: "contains_any",
                values: ["quiero preguntar por el depósito de seguridad.", "depósito de seguridad"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "confirm_price",
              objectiveIds: ["ask_listing"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "depósito de seguridad",
                housingDetail: "$1,000"
              },
            },
            {
              id: "utilities",
              rule: {
                type: "contains_any",
                values: ["quiero saber qué servicios están incluidos.", "servicios incluidos"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "confirm_price",
              objectiveIds: ["ask_listing"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "servicios incluidos",
                housingDetail: "agua y basura"
              },
            },
            {
              id: "availability",
              rule: {
                type: "contains_any",
                values: ["quiero saber cuándo estará disponible el apartamento.", "fecha disponible"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "confirm_price",
              objectiveIds: ["ask_listing"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "fecha disponible",
                housingDetail: "el primero del mes"
              },
            },
            {
              id: "pets",
              rule: {
                type: "contains_any",
                values: ["quiero preguntar si aceptan mascotas.", "política de mascotas"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "confirm_price",
              objectiveIds: ["ask_listing"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "política de mascotas",
                housingDetail: "$300 de depósito"
              },
            }
          ],
        },
        {
          id: "confirm_price",
          retryPrompt: "Confirma alquiler, depósito y costos de mudanza.",
          responses: [
            {
              id: "confirm_price_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "Gracias. Continuemos.",
              nextStepId: "ask_features",
              objectiveIds: ["confirm_price"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "ask_features",
          retryPrompt: "Pregunta por habitaciones, estacionamiento, lavandería o servicios.",
          responses: [
            {
              id: "ask_features_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "Gracias. Continuemos.",
              nextStepId: "ask_rules",
              objectiveIds: ["ask_features"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "ask_rules",
          retryPrompt: "Pregunta por duración del contrato, visitas o mascotas.",
          responses: [
            {
              id: "ask_rules_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "Gracias. Continuemos.",
              nextStepId: "schedule_viewing",
              objectiveIds: ["ask_rules"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "schedule_viewing",
          retryPrompt: "Solicita una visita al apartamento.",
          responses: [
            {
              id: "schedule_viewing_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "Gracias. Continuemos.",
              nextStepId: "confirm_next_step",
              objectiveIds: ["schedule_viewing"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "confirm_next_step",
          retryPrompt: "Confirma los documentos y el próximo paso.",
          responses: [
            {
              id: "confirm_next_step_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "La conversación de vivienda se completó correctamente.",
              completeMission: true,
              objectiveIds: ["confirm_next_step"],
              evidenceTags: ["clear_housing_language", "polite_tone", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a housing conversation: Ask About an Apartment.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "ask_listing",
          retryPrompt: "Ask about the apartment listing.",
          responseSelection: "random_match",
          responses: [
            {
              id: "rent",
              rule: {
                type: "contains_any",
                values: ["i want to know the monthly rent.", "monthly rent"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "confirm_price",
              objectiveIds: ["ask_listing"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "monthly rent",
                housingDetail: "$1,650"
              },
            },
            {
              id: "deposit",
              rule: {
                type: "contains_any",
                values: ["i want to ask about the security deposit.", "security deposit"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "confirm_price",
              objectiveIds: ["ask_listing"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "security deposit",
                housingDetail: "$1,000"
              },
            },
            {
              id: "utilities",
              rule: {
                type: "contains_any",
                values: ["i want to know which utilities are included.", "included utilities"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "confirm_price",
              objectiveIds: ["ask_listing"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "included utilities",
                housingDetail: "water and trash"
              },
            },
            {
              id: "availability",
              rule: {
                type: "contains_any",
                values: ["i want to know when the apartment is available.", "availability date"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "confirm_price",
              objectiveIds: ["ask_listing"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "availability date",
                housingDetail: "the first of the month"
              },
            },
            {
              id: "pets",
              rule: {
                type: "contains_any",
                values: ["i want to ask whether pets are allowed.", "pet policy"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "confirm_price",
              objectiveIds: ["ask_listing"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "pet policy",
                housingDetail: "$300 deposit"
              },
            }
          ],
        },
        {
          id: "confirm_price",
          retryPrompt: "Confirm rent, deposit, and move-in costs.",
          responses: [
            {
              id: "confirm_price_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "Thank you. Let's continue.",
              nextStepId: "ask_features",
              objectiveIds: ["confirm_price"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "ask_features",
          retryPrompt: "Ask about bedrooms, parking, laundry, or utilities.",
          responses: [
            {
              id: "ask_features_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "Thank you. Let's continue.",
              nextStepId: "ask_rules",
              objectiveIds: ["ask_features"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "ask_rules",
          retryPrompt: "Ask about lease length, guests, or pets.",
          responses: [
            {
              id: "ask_rules_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "Thank you. Let's continue.",
              nextStepId: "schedule_viewing",
              objectiveIds: ["ask_rules"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "schedule_viewing",
          retryPrompt: "Request a tour or viewing.",
          responses: [
            {
              id: "schedule_viewing_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "Thank you. Let's continue.",
              nextStepId: "confirm_next_step",
              objectiveIds: ["schedule_viewing"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "confirm_next_step",
          retryPrompt: "Confirm documents and the next step.",
          responses: [
            {
              id: "confirm_next_step_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "The housing conversation is complete.",
              completeMission: true,
              objectiveIds: ["confirm_next_step"],
              evidenceTags: ["clear_housing_language", "polite_tone", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

import { ScenarioDefinition } from "../../services/scenario/types";

export const mission045Scenario: ScenarioDefinition = {
  missionIdPrefix: "045",
  title: "Move Out of an Apartment",
  speaker: "property_manager",
  estimatedMinutes: 10,
  xp: 450,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación sobre vivienda: Move Out of an Apartment.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "give_notice",
          retryPrompt: "Da aviso formal de tu fecha de mudanza.",
          responseSelection: "random_match",
          responses: [
            {
              id: "notice",
              rule: {
                type: "contains_any",
                values: ["quiero dar aviso de que me voy a mudar.", "aviso de mudanza"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "confirm_lease",
              objectiveIds: ["give_notice"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "aviso de mudanza",
                housingDetail: "30 días"
              },
            },
            {
              id: "inspection",
              rule: {
                type: "contains_any",
                values: ["quiero programar la inspección final.", "inspección final"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "confirm_lease",
              objectiveIds: ["give_notice"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "inspección final",
                housingDetail: "viernes por la tarde"
              },
            },
            {
              id: "deposit",
              rule: {
                type: "contains_any",
                values: ["quiero preguntar cuándo recibiré mi depósito.", "devolución del depósito"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "confirm_lease",
              objectiveIds: ["give_notice"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "devolución del depósito",
                housingDetail: "30 días"
              },
            },
            {
              id: "keys",
              rule: {
                type: "contains_any",
                values: ["quiero saber dónde debo entregar las llaves.", "entrega de llaves"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "confirm_lease",
              objectiveIds: ["give_notice"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "entrega de llaves",
                housingDetail: "oficina principal"
              },
            },
            {
              id: "cleaning",
              rule: {
                type: "contains_any",
                values: ["quiero confirmar los requisitos de limpieza.", "limpieza final"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "confirm_lease",
              objectiveIds: ["give_notice"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "limpieza final",
                housingDetail: "alfombras y electrodomésticos"
              },
            }
          ],
        },
        {
          id: "confirm_lease",
          retryPrompt: "Confirma los requisitos del contrato y aviso.",
          responses: [
            {
              id: "confirm_lease_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "Gracias. Continuemos.",
              nextStepId: "ask_inspection",
              objectiveIds: ["confirm_lease"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "ask_inspection",
          retryPrompt: "Programa la inspección de salida.",
          responses: [
            {
              id: "ask_inspection_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "Gracias. Continuemos.",
              nextStepId: "ask_cleaning",
              objectiveIds: ["ask_inspection"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "ask_cleaning",
          retryPrompt: "Pregunta por limpieza y reparaciones.",
          responses: [
            {
              id: "ask_cleaning_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "Gracias. Continuemos.",
              nextStepId: "return_property",
              objectiveIds: ["ask_cleaning"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "return_property",
          retryPrompt: "Confirma la devolución de llaves, pase y acceso.",
          responses: [
            {
              id: "return_property_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "Gracias. Continuemos.",
              nextStepId: "confirm_deposit",
              objectiveIds: ["return_property"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "confirm_deposit",
          retryPrompt: "Pregunta por el estado y devolución del depósito.",
          responses: [
            {
              id: "confirm_deposit_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "La conversación de vivienda se completó correctamente.",
              completeMission: true,
              objectiveIds: ["confirm_deposit"],
              evidenceTags: ["clear_housing_language", "polite_tone", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a housing conversation: Move Out of an Apartment.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "give_notice",
          retryPrompt: "Give formal notice of your move-out date.",
          responseSelection: "random_match",
          responses: [
            {
              id: "notice",
              rule: {
                type: "contains_any",
                values: ["i want to give notice that i am moving out.", "move-out notice"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "confirm_lease",
              objectiveIds: ["give_notice"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "move-out notice",
                housingDetail: "30 days"
              },
            },
            {
              id: "inspection",
              rule: {
                type: "contains_any",
                values: ["i want to schedule the final inspection.", "final inspection"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "confirm_lease",
              objectiveIds: ["give_notice"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "final inspection",
                housingDetail: "Friday afternoon"
              },
            },
            {
              id: "deposit",
              rule: {
                type: "contains_any",
                values: ["i want to ask when i will receive my deposit.", "deposit return"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "confirm_lease",
              objectiveIds: ["give_notice"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "deposit return",
                housingDetail: "30 days"
              },
            },
            {
              id: "keys",
              rule: {
                type: "contains_any",
                values: ["i want to know where to return the keys.", "key return"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "confirm_lease",
              objectiveIds: ["give_notice"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "key return",
                housingDetail: "main office"
              },
            },
            {
              id: "cleaning",
              rule: {
                type: "contains_any",
                values: ["i want to confirm the cleaning requirements.", "final cleaning"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "confirm_lease",
              objectiveIds: ["give_notice"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "final cleaning",
                housingDetail: "carpets and appliances"
              },
            }
          ],
        },
        {
          id: "confirm_lease",
          retryPrompt: "Confirm lease and notice requirements.",
          responses: [
            {
              id: "confirm_lease_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "Thank you. Let's continue.",
              nextStepId: "ask_inspection",
              objectiveIds: ["confirm_lease"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "ask_inspection",
          retryPrompt: "Schedule the move-out inspection.",
          responses: [
            {
              id: "ask_inspection_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "Thank you. Let's continue.",
              nextStepId: "ask_cleaning",
              objectiveIds: ["ask_inspection"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "ask_cleaning",
          retryPrompt: "Ask about cleaning and repair expectations.",
          responses: [
            {
              id: "ask_cleaning_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "Thank you. Let's continue.",
              nextStepId: "return_property",
              objectiveIds: ["ask_cleaning"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "return_property",
          retryPrompt: "Confirm key, parking pass, and access return.",
          responses: [
            {
              id: "return_property_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "Thank you. Let's continue.",
              nextStepId: "confirm_deposit",
              objectiveIds: ["return_property"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "confirm_deposit",
          retryPrompt: "Ask about the deposit statement and refund timeline.",
          responses: [
            {
              id: "confirm_deposit_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "The housing conversation is complete.",
              completeMission: true,
              objectiveIds: ["confirm_deposit"],
              evidenceTags: ["clear_housing_language", "polite_tone", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

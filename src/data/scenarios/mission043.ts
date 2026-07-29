import { ScenarioDefinition } from "../../services/scenario/types";

export const mission043Scenario: ScenarioDefinition = {
  missionIdPrefix: "043",
  title: "Report a Maintenance Problem",
  speaker: "maintenance_coordinator",
  estimatedMinutes: 10,
  xp: 430,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación sobre vivienda: Report a Maintenance Problem.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "report_problem",
          retryPrompt: "Reporta claramente el problema de mantenimiento.",
          responseSelection: "random_match",
          responses: [
            {
              id: "leak",
              rule: {
                type: "contains_any",
                values: ["hay una fuga de agua debajo del fregadero.", "fuga de agua"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "describe_location",
              objectiveIds: ["report_problem"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "fuga de agua",
                housingDetail: "debajo del fregadero"
              },
            },
            {
              id: "heat",
              rule: {
                type: "contains_any",
                values: ["la calefacción no está funcionando.", "calefacción dañada"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "describe_location",
              objectiveIds: ["report_problem"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "calefacción dañada",
                housingDetail: "el apartamento está frío"
              },
            },
            {
              id: "outlet",
              rule: {
                type: "contains_any",
                values: ["un enchufe está haciendo chispas.", "enchufe peligroso"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "describe_location",
              objectiveIds: ["report_problem"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "enchufe peligroso",
                housingDetail: "riesgo eléctrico"
              },
            },
            {
              id: "toilet",
              rule: {
                type: "contains_any",
                values: ["el inodoro está desbordándose.", "inodoro desbordado"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "describe_location",
              objectiveIds: ["report_problem"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "inodoro desbordado",
                housingDetail: "agua en el piso"
              },
            },
            {
              id: "fridge",
              rule: {
                type: "contains_any",
                values: ["el refrigerador dejó de enfriar.", "refrigerador dañado"],
              },
              reply: "Entiendo. Dame los detalles importantes.",
              nextStepId: "describe_location",
              objectiveIds: ["report_problem"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "refrigerador dañado",
                housingDetail: "comida en riesgo"
              },
            }
          ],
        },
        {
          id: "describe_location",
          retryPrompt: "Explica dónde está el problema.",
          responses: [
            {
              id: "describe_location_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "Gracias. Continuemos.",
              nextStepId: "describe_urgency",
              objectiveIds: ["describe_location"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "describe_urgency",
          retryPrompt: "Explica si es urgente o inseguro.",
          responses: [
            {
              id: "describe_urgency_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "Gracias. Continuemos.",
              nextStepId: "confirm_access",
              objectiveIds: ["describe_urgency"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "confirm_access",
          retryPrompt: "Confirma cuándo mantenimiento puede entrar.",
          responses: [
            {
              id: "confirm_access_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "Gracias. Continuemos.",
              nextStepId: "ask_timeline",
              objectiveIds: ["confirm_access"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "ask_timeline",
          retryPrompt: "Pregunta cuándo llegará alguien.",
          responses: [
            {
              id: "ask_timeline_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "Gracias. Continuemos.",
              nextStepId: "confirm_ticket",
              objectiveIds: ["ask_timeline"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "confirm_ticket",
          retryPrompt: "Confirma el número de orden y el próximo paso.",
          responses: [
            {
              id: "confirm_ticket_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"],
              },
              reply: "La conversación de vivienda se completó correctamente.",
              completeMission: true,
              objectiveIds: ["confirm_ticket"],
              evidenceTags: ["clear_housing_language", "polite_tone", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a housing conversation: Report a Maintenance Problem.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "report_problem",
          retryPrompt: "Report the maintenance problem clearly.",
          responseSelection: "random_match",
          responses: [
            {
              id: "leak",
              rule: {
                type: "contains_any",
                values: ["there is a water leak under the sink.", "water leak"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "describe_location",
              objectiveIds: ["report_problem"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "water leak",
                housingDetail: "under the sink"
              },
            },
            {
              id: "heat",
              rule: {
                type: "contains_any",
                values: ["the heat is not working.", "broken heat"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "describe_location",
              objectiveIds: ["report_problem"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "broken heat",
                housingDetail: "the apartment is cold"
              },
            },
            {
              id: "outlet",
              rule: {
                type: "contains_any",
                values: ["an outlet is sparking.", "dangerous outlet"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "describe_location",
              objectiveIds: ["report_problem"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "dangerous outlet",
                housingDetail: "electrical risk"
              },
            },
            {
              id: "toilet",
              rule: {
                type: "contains_any",
                values: ["the toilet is overflowing.", "overflowing toilet"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "describe_location",
              objectiveIds: ["report_problem"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "overflowing toilet",
                housingDetail: "water on the floor"
              },
            },
            {
              id: "fridge",
              rule: {
                type: "contains_any",
                values: ["the refrigerator stopped cooling.", "broken refrigerator"],
              },
              reply: "I understand. Give me the important details.",
              nextStepId: "describe_location",
              objectiveIds: ["report_problem"],
              evidenceTags: ["housing_scenario_selected"],
              memoryUpdates: {
                housingTopic: "broken refrigerator",
                housingDetail: "food at risk"
              },
            }
          ],
        },
        {
          id: "describe_location",
          retryPrompt: "Explain where the problem is located.",
          responses: [
            {
              id: "describe_location_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "Thank you. Let's continue.",
              nextStepId: "describe_urgency",
              objectiveIds: ["describe_location"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "describe_urgency",
          retryPrompt: "Explain whether it is urgent or unsafe.",
          responses: [
            {
              id: "describe_urgency_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "Thank you. Let's continue.",
              nextStepId: "confirm_access",
              objectiveIds: ["describe_urgency"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "confirm_access",
          retryPrompt: "Confirm when maintenance may enter.",
          responses: [
            {
              id: "confirm_access_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "Thank you. Let's continue.",
              nextStepId: "ask_timeline",
              objectiveIds: ["confirm_access"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "ask_timeline",
          retryPrompt: "Ask when someone will arrive.",
          responses: [
            {
              id: "ask_timeline_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "Thank you. Let's continue.",
              nextStepId: "confirm_ticket",
              objectiveIds: ["ask_timeline"],
              evidenceTags: ["clear_housing_language", "polite_tone"],
            },
          ],
        },
        {
          id: "confirm_ticket",
          retryPrompt: "Confirm the work order number and next step.",
          responses: [
            {
              id: "confirm_ticket_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"],
              },
              reply: "The housing conversation is complete.",
              completeMission: true,
              objectiveIds: ["confirm_ticket"],
              evidenceTags: ["clear_housing_language", "polite_tone", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

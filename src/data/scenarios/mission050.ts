import { ScenarioDefinition } from "../../services/scenario/types";

export const mission050Scenario: ScenarioDefinition = {
  missionIdPrefix: "050",
  title: "Plan a Weekend Together",
  speaker: "friend",
  estimatedMinutes: 10,
  xp: 500,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación social: Plan a Weekend Together.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "suggest_activity",
          retryPrompt: "Sugiere una actividad para el fin de semana.",
          responseSelection: "random_match",
          responses: [
            {
              id: "roadtrip",
              rule: {
                type: "contains_any",
                values: ["quiero planificar un viaje corto por carretera.", "viaje por carretera"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "discuss_schedule",
              objectiveIds: ["suggest_activity"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "viaje por carretera",
                socialDetail: "$120",
                npcPersonality: "curious"
              },
            },
            {
              id: "hiking",
              rule: {
                type: "contains_any",
                values: ["quiero planificar una caminata.", "senderismo"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "discuss_schedule",
              objectiveIds: ["suggest_activity"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "senderismo",
                socialDetail: "salir a las 8",
                npcPersonality: "curious"
              },
            },
            {
              id: "museum",
              rule: {
                type: "contains_any",
                values: ["quiero visitar un museo.", "museo"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "discuss_schedule",
              objectiveIds: ["suggest_activity"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "museo",
                socialDetail: "$25",
                npcPersonality: "curious"
              },
            },
            {
              id: "festival",
              rule: {
                type: "contains_any",
                values: ["quiero ir a un festival local.", "festival"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "discuss_schedule",
              objectiveIds: ["suggest_activity"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "festival",
                socialDetail: "sábado por la tarde",
                npcPersonality: "curious"
              },
            },
            {
              id: "picnic",
              rule: {
                type: "contains_any",
                values: ["quiero hacer un picnic en el parque.", "picnic"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "discuss_schedule",
              objectiveIds: ["suggest_activity"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "picnic",
                socialDetail: "$40",
                npcPersonality: "curious"
              },
            }
          ],
        },
        {
          id: "discuss_schedule",
          retryPrompt: "Habla del día y la hora.",
          responses: [
            {
              id: "discuss_schedule_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "Bien. Sigamos.",
              nextStepId: "discuss_transport",
              objectiveIds: ["discuss_schedule"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "discuss_transport",
          retryPrompt: "Habla del transporte.",
          responses: [
            {
              id: "discuss_transport_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "Bien. Sigamos.",
              nextStepId: "discuss_budget",
              objectiveIds: ["discuss_transport"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "discuss_budget",
          retryPrompt: "Habla del presupuesto o costo.",
          responses: [
            {
              id: "discuss_budget_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "Bien. Sigamos.",
              nextStepId: "make_backup",
              objectiveIds: ["discuss_budget"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "make_backup",
          retryPrompt: "Crea un plan alternativo.",
          responses: [
            {
              id: "make_backup_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "Bien. Sigamos.",
              nextStepId: "confirm_weekend",
              objectiveIds: ["make_backup"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "confirm_weekend",
          retryPrompt: "Confirma el plan final del fin de semana.",
          responses: [
            {
              id: "confirm_weekend_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "La conversación social se completó correctamente.",
              completeMission: true,
              objectiveIds: ["confirm_weekend"],
              evidenceTags: ["natural_social_language", "friendly_tone", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a social conversation: Plan a Weekend Together.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "suggest_activity",
          retryPrompt: "Suggest a weekend activity.",
          responseSelection: "random_match",
          responses: [
            {
              id: "roadtrip",
              rule: {
                type: "contains_any",
                values: ["i want to plan a short road trip.", "road trip"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "discuss_schedule",
              objectiveIds: ["suggest_activity"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "road trip",
                socialDetail: "$120",
                npcPersonality: "curious"
              },
            },
            {
              id: "hiking",
              rule: {
                type: "contains_any",
                values: ["i want to plan a hike.", "hiking"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "discuss_schedule",
              objectiveIds: ["suggest_activity"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "hiking",
                socialDetail: "leave at 8",
                npcPersonality: "curious"
              },
            },
            {
              id: "museum",
              rule: {
                type: "contains_any",
                values: ["i want to visit a museum.", "museum"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "discuss_schedule",
              objectiveIds: ["suggest_activity"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "museum",
                socialDetail: "$25",
                npcPersonality: "curious"
              },
            },
            {
              id: "festival",
              rule: {
                type: "contains_any",
                values: ["i want to go to a local festival.", "festival"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "discuss_schedule",
              objectiveIds: ["suggest_activity"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "festival",
                socialDetail: "Saturday afternoon",
                npcPersonality: "curious"
              },
            },
            {
              id: "picnic",
              rule: {
                type: "contains_any",
                values: ["i want to have a picnic in the park.", "picnic"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "discuss_schedule",
              objectiveIds: ["suggest_activity"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "picnic",
                socialDetail: "$40",
                npcPersonality: "curious"
              },
            }
          ],
        },
        {
          id: "discuss_schedule",
          retryPrompt: "Discuss the day and time.",
          responses: [
            {
              id: "discuss_schedule_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "Good. Let's keep going.",
              nextStepId: "discuss_transport",
              objectiveIds: ["discuss_schedule"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "discuss_transport",
          retryPrompt: "Discuss transportation.",
          responses: [
            {
              id: "discuss_transport_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "Good. Let's keep going.",
              nextStepId: "discuss_budget",
              objectiveIds: ["discuss_transport"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "discuss_budget",
          retryPrompt: "Discuss the budget or cost.",
          responses: [
            {
              id: "discuss_budget_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "Good. Let's keep going.",
              nextStepId: "make_backup",
              objectiveIds: ["discuss_budget"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "make_backup",
          retryPrompt: "Create a backup plan.",
          responses: [
            {
              id: "make_backup_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "Good. Let's keep going.",
              nextStepId: "confirm_weekend",
              objectiveIds: ["make_backup"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "confirm_weekend",
          retryPrompt: "Confirm the final weekend plan.",
          responses: [
            {
              id: "confirm_weekend_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "The social conversation is complete.",
              completeMission: true,
              objectiveIds: ["confirm_weekend"],
              evidenceTags: ["natural_social_language", "friendly_tone", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

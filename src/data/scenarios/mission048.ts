import { ScenarioDefinition } from "../../services/scenario/types";

export const mission048Scenario: ScenarioDefinition = {
  missionIdPrefix: "048",
  title: "Invite Someone Out",
  speaker: "friend",
  estimatedMinutes: 10,
  xp: 480,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación social: Invite Someone Out.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "make_invitation",
          retryPrompt: "Haz una invitación clara y amistosa.",
          responseSelection: "random_match",
          responses: [
            {
              id: "coffee",
              rule: {
                type: "contains_any",
                values: ["quiero invitar a alguien a tomar café.", "café"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "suggest_activity",
              objectiveIds: ["make_invitation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "café",
                socialDetail: "sábado por la mañana",
                npcPersonality: "curious"
              },
            },
            {
              id: "dinner",
              rule: {
                type: "contains_any",
                values: ["quiero invitar a alguien a cenar.", "cena"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "suggest_activity",
              objectiveIds: ["make_invitation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "cena",
                socialDetail: "viernes por la noche",
                npcPersonality: "curious"
              },
            },
            {
              id: "movie",
              rule: {
                type: "contains_any",
                values: ["quiero invitar a alguien al cine.", "película"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "suggest_activity",
              objectiveIds: ["make_invitation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "película",
                socialDetail: "domingo por la tarde",
                npcPersonality: "curious"
              },
            },
            {
              id: "hiking",
              rule: {
                type: "contains_any",
                values: ["quiero invitar a alguien a caminar por la montaña.", "senderismo"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "suggest_activity",
              objectiveIds: ["make_invitation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "senderismo",
                socialDetail: "sábado",
                npcPersonality: "curious"
              },
            },
            {
              id: "game",
              rule: {
                type: "contains_any",
                values: ["quiero invitar a alguien a un evento deportivo.", "evento deportivo"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "suggest_activity",
              objectiveIds: ["make_invitation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "evento deportivo",
                socialDetail: "boletos disponibles",
                npcPersonality: "curious"
              },
            }
          ],
        },
        {
          id: "suggest_activity",
          retryPrompt: "Sugiere la actividad y el lugar.",
          responses: [
            {
              id: "suggest_activity_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "Bien. Sigamos.",
              nextStepId: "suggest_time",
              objectiveIds: ["suggest_activity"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "suggest_time",
          retryPrompt: "Sugiere un día y una hora.",
          responses: [
            {
              id: "suggest_time_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "Bien. Sigamos.",
              nextStepId: "respond_availability",
              objectiveIds: ["suggest_time"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "respond_availability",
          retryPrompt: "Responde a la disponibilidad de la persona.",
          responses: [
            {
              id: "respond_availability_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "Bien. Sigamos.",
              nextStepId: "confirm_plan",
              objectiveIds: ["respond_availability"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "confirm_plan",
          retryPrompt: "Confirma el plan final.",
          responses: [
            {
              id: "confirm_plan_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "Bien. Sigamos.",
              nextStepId: "close_positive",
              objectiveIds: ["confirm_plan"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "close_positive",
          retryPrompt: "Termina de manera positiva y natural.",
          responses: [
            {
              id: "close_positive_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "La conversación social se completó correctamente.",
              completeMission: true,
              objectiveIds: ["close_positive"],
              evidenceTags: ["natural_social_language", "friendly_tone", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a social conversation: Invite Someone Out.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "make_invitation",
          retryPrompt: "Make a clear and friendly invitation.",
          responseSelection: "random_match",
          responses: [
            {
              id: "coffee",
              rule: {
                type: "contains_any",
                values: ["i want to invite someone for coffee.", "coffee"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "suggest_activity",
              objectiveIds: ["make_invitation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "coffee",
                socialDetail: "Saturday morning",
                npcPersonality: "curious"
              },
            },
            {
              id: "dinner",
              rule: {
                type: "contains_any",
                values: ["i want to invite someone to dinner.", "dinner"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "suggest_activity",
              objectiveIds: ["make_invitation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "dinner",
                socialDetail: "Friday night",
                npcPersonality: "curious"
              },
            },
            {
              id: "movie",
              rule: {
                type: "contains_any",
                values: ["i want to invite someone to a movie.", "movie"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "suggest_activity",
              objectiveIds: ["make_invitation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "movie",
                socialDetail: "Sunday afternoon",
                npcPersonality: "curious"
              },
            },
            {
              id: "hiking",
              rule: {
                type: "contains_any",
                values: ["i want to invite someone hiking.", "hiking"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "suggest_activity",
              objectiveIds: ["make_invitation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "hiking",
                socialDetail: "Saturday",
                npcPersonality: "curious"
              },
            },
            {
              id: "game",
              rule: {
                type: "contains_any",
                values: ["i want to invite someone to a sports event.", "sports event"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "suggest_activity",
              objectiveIds: ["make_invitation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "sports event",
                socialDetail: "tickets available",
                npcPersonality: "curious"
              },
            }
          ],
        },
        {
          id: "suggest_activity",
          retryPrompt: "Suggest the activity and place.",
          responses: [
            {
              id: "suggest_activity_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "Good. Let's keep going.",
              nextStepId: "suggest_time",
              objectiveIds: ["suggest_activity"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "suggest_time",
          retryPrompt: "Suggest a day and time.",
          responses: [
            {
              id: "suggest_time_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "Good. Let's keep going.",
              nextStepId: "respond_availability",
              objectiveIds: ["suggest_time"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "respond_availability",
          retryPrompt: "Respond to the person's availability.",
          responses: [
            {
              id: "respond_availability_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "Good. Let's keep going.",
              nextStepId: "confirm_plan",
              objectiveIds: ["respond_availability"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "confirm_plan",
          retryPrompt: "Confirm the final plan.",
          responses: [
            {
              id: "confirm_plan_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "Good. Let's keep going.",
              nextStepId: "close_positive",
              objectiveIds: ["confirm_plan"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "close_positive",
          retryPrompt: "End positively and naturally.",
          responses: [
            {
              id: "close_positive_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "The social conversation is complete.",
              completeMission: true,
              objectiveIds: ["close_positive"],
              evidenceTags: ["natural_social_language", "friendly_tone", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

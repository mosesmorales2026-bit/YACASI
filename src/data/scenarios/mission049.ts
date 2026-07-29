import { ScenarioDefinition } from "../../services/scenario/types";

export const mission049Scenario: ScenarioDefinition = {
  missionIdPrefix: "049",
  title: "Decline an Invitation Politely",
  speaker: "friend",
  estimatedMinutes: 10,
  xp: 490,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación social: Decline an Invitation Politely.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "thank_invitation",
          retryPrompt: "Agradece a la persona por la invitación.",
          responseSelection: "random_match",
          responses: [
            {
              id: "work",
              rule: {
                type: "contains_any",
                values: ["no puedo ir porque tengo que trabajar.", "trabajo"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "decline_politely",
              objectiveIds: ["thank_invitation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "trabajo",
                socialDetail: "otro día",
                npcPersonality: "curious"
              },
            },
            {
              id: "family",
              rule: {
                type: "contains_any",
                values: ["tengo un compromiso familiar.", "familia"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "decline_politely",
              objectiveIds: ["thank_invitation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "familia",
                socialDetail: "fin de semana ocupado",
                npcPersonality: "curious"
              },
            },
            {
              id: "sick",
              rule: {
                type: "contains_any",
                values: ["no me siento bien.", "enfermo"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "decline_politely",
              objectiveIds: ["thank_invitation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "enfermo",
                socialDetail: "descansar",
                npcPersonality: "curious"
              },
            },
            {
              id: "plans",
              rule: {
                type: "contains_any",
                values: ["ya tengo otros planes.", "otros planes"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "decline_politely",
              objectiveIds: ["thank_invitation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "otros planes",
                socialDetail: "próxima semana",
                npcPersonality: "curious"
              },
            },
            {
              id: "budget",
              rule: {
                type: "contains_any",
                values: ["ahora mismo necesito ahorrar dinero.", "presupuesto"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "decline_politely",
              objectiveIds: ["thank_invitation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "presupuesto",
                socialDetail: "actividad económica",
                npcPersonality: "curious"
              },
            }
          ],
        },
        {
          id: "decline_politely",
          retryPrompt: "Rechaza la invitación de forma cortés y clara.",
          responses: [
            {
              id: "decline_politely_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "Bien. Sigamos.",
              nextStepId: "give_reason",
              objectiveIds: ["decline_politely"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "give_reason",
          retryPrompt: "Da una razón breve si es apropiado.",
          responses: [
            {
              id: "give_reason_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "Bien. Sigamos.",
              nextStepId: "show_interest",
              objectiveIds: ["give_reason"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "show_interest",
          retryPrompt: "Demuestra que aprecias la invitación.",
          responses: [
            {
              id: "show_interest_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "Bien. Sigamos.",
              nextStepId: "offer_alternative",
              objectiveIds: ["show_interest"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "offer_alternative",
          retryPrompt: "Ofrece otro momento o actividad.",
          responses: [
            {
              id: "offer_alternative_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "Bien. Sigamos.",
              nextStepId: "close_warmly",
              objectiveIds: ["offer_alternative"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "close_warmly",
          retryPrompt: "Termina con calidez y respeto.",
          responses: [
            {
              id: "close_warmly_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "La conversación social se completó correctamente.",
              completeMission: true,
              objectiveIds: ["close_warmly"],
              evidenceTags: ["natural_social_language", "friendly_tone", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a social conversation: Decline an Invitation Politely.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "thank_invitation",
          retryPrompt: "Thank the person for the invitation.",
          responseSelection: "random_match",
          responses: [
            {
              id: "work",
              rule: {
                type: "contains_any",
                values: ["i cannot go because i have to work.", "work"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "decline_politely",
              objectiveIds: ["thank_invitation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "work",
                socialDetail: "another day",
                npcPersonality: "curious"
              },
            },
            {
              id: "family",
              rule: {
                type: "contains_any",
                values: ["i have a family commitment.", "family"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "decline_politely",
              objectiveIds: ["thank_invitation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "family",
                socialDetail: "busy weekend",
                npcPersonality: "curious"
              },
            },
            {
              id: "sick",
              rule: {
                type: "contains_any",
                values: ["i do not feel well.", "sick"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "decline_politely",
              objectiveIds: ["thank_invitation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "sick",
                socialDetail: "rest",
                npcPersonality: "curious"
              },
            },
            {
              id: "plans",
              rule: {
                type: "contains_any",
                values: ["i already have other plans.", "other plans"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "decline_politely",
              objectiveIds: ["thank_invitation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "other plans",
                socialDetail: "next week",
                npcPersonality: "curious"
              },
            },
            {
              id: "budget",
              rule: {
                type: "contains_any",
                values: ["i need to save money right now.", "budget"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "decline_politely",
              objectiveIds: ["thank_invitation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "budget",
                socialDetail: "low-cost activity",
                npcPersonality: "curious"
              },
            }
          ],
        },
        {
          id: "decline_politely",
          retryPrompt: "Decline politely and clearly.",
          responses: [
            {
              id: "decline_politely_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "Good. Let's keep going.",
              nextStepId: "give_reason",
              objectiveIds: ["decline_politely"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "give_reason",
          retryPrompt: "Give a brief reason if appropriate.",
          responses: [
            {
              id: "give_reason_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "Good. Let's keep going.",
              nextStepId: "show_interest",
              objectiveIds: ["give_reason"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "show_interest",
          retryPrompt: "Show that you appreciate the invitation.",
          responses: [
            {
              id: "show_interest_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "Good. Let's keep going.",
              nextStepId: "offer_alternative",
              objectiveIds: ["show_interest"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "offer_alternative",
          retryPrompt: "Offer another time or activity.",
          responses: [
            {
              id: "offer_alternative_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "Good. Let's keep going.",
              nextStepId: "close_warmly",
              objectiveIds: ["offer_alternative"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "close_warmly",
          retryPrompt: "End warmly and respectfully.",
          responses: [
            {
              id: "close_warmly_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "The social conversation is complete.",
              completeMission: true,
              objectiveIds: ["close_warmly"],
              evidenceTags: ["natural_social_language", "friendly_tone", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

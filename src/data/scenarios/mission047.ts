import { ScenarioDefinition } from "../../services/scenario/types";

export const mission047Scenario: ScenarioDefinition = {
  missionIdPrefix: "047",
  title: "Make a New Friend",
  speaker: "new_acquaintance",
  estimatedMinutes: 10,
  xp: 470,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación social: Make a New Friend.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "start_friendly",
          retryPrompt: "Comienza la conversación de manera amistosa.",
          responseSelection: "random_match",
          responses: [
            {
              id: "gym",
              rule: {
                type: "contains_any",
                values: ["conocí a alguien nuevo en el gimnasio.", "gimnasio"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "ask_interest",
              objectiveIds: ["start_friendly"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "gimnasio",
                socialDetail: "rutina de ejercicio",
                npcPersonality: "curious"
              },
            },
            {
              id: "coffee",
              rule: {
                type: "contains_any",
                values: ["estoy hablando con alguien en una cafetería.", "cafetería"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "ask_interest",
              objectiveIds: ["start_friendly"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "cafetería",
                socialDetail: "bebida favorita",
                npcPersonality: "curious"
              },
            },
            {
              id: "exchange",
              rule: {
                type: "contains_any",
                values: ["conocí a alguien en un intercambio de idiomas.", "intercambio de idiomas"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "ask_interest",
              objectiveIds: ["start_friendly"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "intercambio de idiomas",
                socialDetail: "aprender juntos",
                npcPersonality: "curious"
              },
            },
            {
              id: "park",
              rule: {
                type: "contains_any",
                values: ["estoy hablando con alguien en el parque.", "parque"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "ask_interest",
              objectiveIds: ["start_friendly"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "parque",
                socialDetail: "mascotas o caminatas",
                npcPersonality: "curious"
              },
            },
            {
              id: "concert",
              rule: {
                type: "contains_any",
                values: ["conocí a alguien en un concierto.", "concierto"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "ask_interest",
              objectiveIds: ["start_friendly"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "concierto",
                socialDetail: "música favorita",
                npcPersonality: "curious"
              },
            }
          ],
        },
        {
          id: "ask_interest",
          retryPrompt: "Pregunta por un interés o actividad.",
          responses: [
            {
              id: "ask_interest_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "Bien. Sigamos.",
              nextStepId: "share_interest",
              objectiveIds: ["ask_interest"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "share_interest",
          retryPrompt: "Comparte uno de tus propios intereses.",
          responses: [
            {
              id: "share_interest_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "Bien. Sigamos.",
              nextStepId: "ask_followup",
              objectiveIds: ["share_interest"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "ask_followup",
          retryPrompt: "Haz una pregunta de seguimiento natural.",
          responses: [
            {
              id: "ask_followup_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "Bien. Sigamos.",
              nextStepId: "suggest_connection",
              objectiveIds: ["ask_followup"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "suggest_connection",
          retryPrompt: "Sugiere hablar o verse otra vez.",
          responses: [
            {
              id: "suggest_connection_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "Bien. Sigamos.",
              nextStepId: "exchange_contact",
              objectiveIds: ["suggest_connection"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "exchange_contact",
          retryPrompt: "Intercambien información de contacto cortésmente.",
          responses: [
            {
              id: "exchange_contact_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "La conversación social se completó correctamente.",
              completeMission: true,
              objectiveIds: ["exchange_contact"],
              evidenceTags: ["natural_social_language", "friendly_tone", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a social conversation: Make a New Friend.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "start_friendly",
          retryPrompt: "Start the conversation in a friendly way.",
          responseSelection: "random_match",
          responses: [
            {
              id: "gym",
              rule: {
                type: "contains_any",
                values: ["i met someone new at the gym.", "gym"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "ask_interest",
              objectiveIds: ["start_friendly"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "gym",
                socialDetail: "workout routine",
                npcPersonality: "curious"
              },
            },
            {
              id: "coffee",
              rule: {
                type: "contains_any",
                values: ["i am talking with someone at a coffee shop.", "coffee shop"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "ask_interest",
              objectiveIds: ["start_friendly"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "coffee shop",
                socialDetail: "favorite drink",
                npcPersonality: "curious"
              },
            },
            {
              id: "exchange",
              rule: {
                type: "contains_any",
                values: ["i met someone at a language exchange.", "language exchange"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "ask_interest",
              objectiveIds: ["start_friendly"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "language exchange",
                socialDetail: "learn together",
                npcPersonality: "curious"
              },
            },
            {
              id: "park",
              rule: {
                type: "contains_any",
                values: ["i am talking with someone at the park.", "park"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "ask_interest",
              objectiveIds: ["start_friendly"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "park",
                socialDetail: "pets or walking",
                npcPersonality: "curious"
              },
            },
            {
              id: "concert",
              rule: {
                type: "contains_any",
                values: ["i met someone at a concert.", "concert"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "ask_interest",
              objectiveIds: ["start_friendly"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "concert",
                socialDetail: "favorite music",
                npcPersonality: "curious"
              },
            }
          ],
        },
        {
          id: "ask_interest",
          retryPrompt: "Ask about an interest or activity.",
          responses: [
            {
              id: "ask_interest_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "Good. Let's keep going.",
              nextStepId: "share_interest",
              objectiveIds: ["ask_interest"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "share_interest",
          retryPrompt: "Share one of your own interests.",
          responses: [
            {
              id: "share_interest_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "Good. Let's keep going.",
              nextStepId: "ask_followup",
              objectiveIds: ["share_interest"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "ask_followup",
          retryPrompt: "Ask a natural follow-up question.",
          responses: [
            {
              id: "ask_followup_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "Good. Let's keep going.",
              nextStepId: "suggest_connection",
              objectiveIds: ["ask_followup"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "suggest_connection",
          retryPrompt: "Suggest talking or meeting again.",
          responses: [
            {
              id: "suggest_connection_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "Good. Let's keep going.",
              nextStepId: "exchange_contact",
              objectiveIds: ["suggest_connection"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "exchange_contact",
          retryPrompt: "Exchange contact information politely.",
          responses: [
            {
              id: "exchange_contact_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "The social conversation is complete.",
              completeMission: true,
              objectiveIds: ["exchange_contact"],
              evidenceTags: ["natural_social_language", "friendly_tone", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

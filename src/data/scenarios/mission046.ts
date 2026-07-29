import { ScenarioDefinition } from "../../services/scenario/types";

export const mission046Scenario: ScenarioDefinition = {
  missionIdPrefix: "046",
  title: "Introduce Yourself at a Party",
  speaker: "party_guest",
  estimatedMinutes: 10,
  xp: 460,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación social: Introduce Yourself at a Party.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "open_conversation",
          retryPrompt: "Comienza con un saludo y una presentación.",
          responseSelection: "random_match",
          responses: [
            {
              id: "birthday",
              rule: {
                type: "contains_any",
                values: ["estoy en la fiesta de cumpleaños de un amigo.", "fiesta de cumpleaños"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "share_background",
              objectiveIds: ["open_conversation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "fiesta de cumpleaños",
                socialDetail: "amigo en común",
                npcPersonality: "curious"
              },
            },
            {
              id: "work",
              rule: {
                type: "contains_any",
                values: ["estoy en un evento social del trabajo.", "evento del trabajo"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "share_background",
              objectiveIds: ["open_conversation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "evento del trabajo",
                socialDetail: "compañero nuevo",
                npcPersonality: "curious"
              },
            },
            {
              id: "bbq",
              rule: {
                type: "contains_any",
                values: ["estoy en una barbacoa del vecindario.", "barbacoa"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "share_background",
              objectiveIds: ["open_conversation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "barbacoa",
                socialDetail: "nuevo vecino",
                npcPersonality: "curious"
              },
            },
            {
              id: "meetup",
              rule: {
                type: "contains_any",
                values: ["estoy en una reunión de intercambio de idiomas.", "intercambio de idiomas"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "share_background",
              objectiveIds: ["open_conversation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "intercambio de idiomas",
                socialDetail: "practicar inglés",
                npcPersonality: "curious"
              },
            },
            {
              id: "community",
              rule: {
                type: "contains_any",
                values: ["estoy en un evento comunitario.", "evento comunitario"],
              },
              reply: "Perfecto. Continuemos la conversación de forma natural.",
              nextStepId: "share_background",
              objectiveIds: ["open_conversation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "evento comunitario",
                socialDetail: "conocer gente",
                npcPersonality: "curious"
              },
            }
          ],
        },
        {
          id: "share_background",
          retryPrompt: "Comparte tu nombre y un poco sobre ti.",
          responses: [
            {
              id: "share_background_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "Bien. Sigamos.",
              nextStepId: "ask_question",
              objectiveIds: ["share_background"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "ask_question",
          retryPrompt: "Hazle una pregunta amistosa a la otra persona.",
          responses: [
            {
              id: "ask_question_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "Bien. Sigamos.",
              nextStepId: "find_connection",
              objectiveIds: ["ask_question"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "find_connection",
          retryPrompt: "Encuentra algo que tengan en común.",
          responses: [
            {
              id: "find_connection_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "Bien. Sigamos.",
              nextStepId: "continue_small_talk",
              objectiveIds: ["find_connection"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "continue_small_talk",
          retryPrompt: "Continúa la conversación de manera natural.",
          responses: [
            {
              id: "continue_small_talk_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "Bien. Sigamos.",
              nextStepId: "close_conversation",
              objectiveIds: ["continue_small_talk"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "close_conversation",
          retryPrompt: "Termina la conversación cortésmente.",
          responses: [
            {
              id: "close_conversation_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "sí", "gracias", "me parece bien", "quiero continuar"],
              },
              reply: "La conversación social se completó correctamente.",
              completeMission: true,
              objectiveIds: ["close_conversation"],
              evidenceTags: ["natural_social_language", "friendly_tone", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a social conversation: Introduce Yourself at a Party.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "open_conversation",
          retryPrompt: "Start with a greeting and introduction.",
          responseSelection: "random_match",
          responses: [
            {
              id: "birthday",
              rule: {
                type: "contains_any",
                values: ["i am at a friend's birthday party.", "birthday party"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "share_background",
              objectiveIds: ["open_conversation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "birthday party",
                socialDetail: "mutual friend",
                npcPersonality: "curious"
              },
            },
            {
              id: "work",
              rule: {
                type: "contains_any",
                values: ["i am at a work social event.", "work event"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "share_background",
              objectiveIds: ["open_conversation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "work event",
                socialDetail: "new coworker",
                npcPersonality: "curious"
              },
            },
            {
              id: "bbq",
              rule: {
                type: "contains_any",
                values: ["i am at a neighborhood barbecue.", "barbecue"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "share_background",
              objectiveIds: ["open_conversation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "barbecue",
                socialDetail: "new neighbor",
                npcPersonality: "curious"
              },
            },
            {
              id: "meetup",
              rule: {
                type: "contains_any",
                values: ["i am at a language exchange meetup.", "language exchange"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "share_background",
              objectiveIds: ["open_conversation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "language exchange",
                socialDetail: "practice Spanish",
                npcPersonality: "curious"
              },
            },
            {
              id: "community",
              rule: {
                type: "contains_any",
                values: ["i am at a community event.", "community event"],
              },
              reply: "Great. Let's continue the conversation naturally.",
              nextStepId: "share_background",
              objectiveIds: ["open_conversation"],
              evidenceTags: ["social_scenario_selected"],
              memoryUpdates: {
                socialTopic: "community event",
                socialDetail: "meet people",
                npcPersonality: "curious"
              },
            }
          ],
        },
        {
          id: "share_background",
          retryPrompt: "Share your name and a little about yourself.",
          responses: [
            {
              id: "share_background_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "Good. Let's keep going.",
              nextStepId: "ask_question",
              objectiveIds: ["share_background"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "ask_question",
          retryPrompt: "Ask the other person a friendly question.",
          responses: [
            {
              id: "ask_question_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "Good. Let's keep going.",
              nextStepId: "find_connection",
              objectiveIds: ["ask_question"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "find_connection",
          retryPrompt: "Find something you have in common.",
          responses: [
            {
              id: "find_connection_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "Good. Let's keep going.",
              nextStepId: "continue_small_talk",
              objectiveIds: ["find_connection"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "continue_small_talk",
          retryPrompt: "Continue the small talk naturally.",
          responses: [
            {
              id: "continue_small_talk_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "Good. Let's keep going.",
              nextStepId: "close_conversation",
              objectiveIds: ["continue_small_talk"],
              evidenceTags: ["natural_social_language", "friendly_tone"],
            },
          ],
        },
        {
          id: "close_conversation",
          retryPrompt: "End the conversation politely.",
          responses: [
            {
              id: "close_conversation_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "yes", "thank you", "sounds good", "i want to continue"],
              },
              reply: "The social conversation is complete.",
              completeMission: true,
              objectiveIds: ["close_conversation"],
              evidenceTags: ["natural_social_language", "friendly_tone", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

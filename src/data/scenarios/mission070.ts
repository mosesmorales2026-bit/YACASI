import { ScenarioDefinition } from "../../services/scenario/types";

export const mission070Scenario: ScenarioDefinition = {
  missionIdPrefix: "070",
  title: "Lead a Difficult Conversation",
  speaker: "discussion_partner",
  estimatedMinutes: 12,
  xp: 700,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación avanzada: Lead a Difficult Conversation.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "prepare_opening",
          retryPrompt: "Comienza de manera directa pero respetuosa.",
          responseSelection: "random_match",
          responses: [
            {
              id: "performance",
              rule: {
                type: "contains_any",
                values: ["necesito hablar con alguien sobre un problema de desempeño.", "desempeño"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "state_issue",
              objectiveIds: ["prepare_opening"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "desempeño",
                conversationDetail: "expectativas no cumplidas",
                discourseLevel: "advanced"
              },
            },
            {
              id: "boundary",
              rule: {
                type: "contains_any",
                values: ["necesito establecer un límite personal.", "límite personal"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "state_issue",
              objectiveIds: ["prepare_opening"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "límite personal",
                conversationDetail: "comunicación repetida",
                discourseLevel: "advanced"
              },
            },
            {
              id: "bad_news",
              rule: {
                type: "contains_any",
                values: ["necesito comunicar una decisión que la otra persona no va a querer escuchar.", "noticia difícil"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "state_issue",
              objectiveIds: ["prepare_opening"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "noticia difícil",
                conversationDetail: "decisión final",
                discourseLevel: "advanced"
              },
            },
            {
              id: "accountability",
              rule: {
                type: "contains_any",
                values: ["necesito pedirle a alguien que asuma responsabilidad.", "responsabilidad"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "state_issue",
              objectiveIds: ["prepare_opening"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "responsabilidad",
                conversationDetail: "compromiso incumplido",
                discourseLevel: "advanced"
              },
            },
            {
              id: "relationship",
              rule: {
                type: "contains_any",
                values: ["necesito hablar sobre un problema serio en una relación.", "relación"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "state_issue",
              objectiveIds: ["prepare_opening"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "relación",
                conversationDetail: "confianza y comunicación",
                discourseLevel: "advanced"
              },
            }
          ],
        },
        {
          id: "state_issue",
          retryPrompt: "Explica el problema usando hechos específicos.",
          responses: [
            {
              id: "state_issue_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "Buen argumento. Continúa desarrollando tu idea.",
              nextStepId: "explain_expectation",
              objectiveIds: ["state_issue"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "explain_expectation",
          retryPrompt: "Explica la expectativa o el límite.",
          responses: [
            {
              id: "explain_expectation_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "Buen argumento. Continúa desarrollando tu idea.",
              nextStepId: "handle_emotion",
              objectiveIds: ["explain_expectation"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "handle_emotion",
          retryPrompt: "Responde con calma a una reacción emocional.",
          responses: [
            {
              id: "handle_emotion_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "Buen argumento. Continúa desarrollando tu idea.",
              nextStepId: "set_action",
              objectiveIds: ["handle_emotion"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "set_action",
          retryPrompt: "Establece una acción o próximo paso claro.",
          responses: [
            {
              id: "set_action_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "Buen argumento. Continúa desarrollando tu idea.",
              nextStepId: "close_respectfully",
              objectiveIds: ["set_action"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "close_respectfully",
          retryPrompt: "Termina la conversación con respeto y firmeza.",
          responses: [
            {
              id: "close_respectfully_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "La conversación avanzada se completó correctamente.",
              completeMission: true,
              objectiveIds: ["close_respectfully"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice an advanced conversation: Lead a Difficult Conversation.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "prepare_opening",
          retryPrompt: "Begin directly but respectfully.",
          responseSelection: "random_match",
          responses: [
            {
              id: "performance",
              rule: {
                type: "contains_any",
                values: ["i need to speak with someone about a performance problem.", "performance"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "state_issue",
              objectiveIds: ["prepare_opening"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "performance",
                conversationDetail: "unmet expectations",
                discourseLevel: "advanced"
              },
            },
            {
              id: "boundary",
              rule: {
                type: "contains_any",
                values: ["i need to set a personal boundary.", "personal boundary"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "state_issue",
              objectiveIds: ["prepare_opening"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "personal boundary",
                conversationDetail: "repeated communication",
                discourseLevel: "advanced"
              },
            },
            {
              id: "bad_news",
              rule: {
                type: "contains_any",
                values: ["i need to communicate a decision the other person will not want to hear.", "difficult news"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "state_issue",
              objectiveIds: ["prepare_opening"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "difficult news",
                conversationDetail: "final decision",
                discourseLevel: "advanced"
              },
            },
            {
              id: "accountability",
              rule: {
                type: "contains_any",
                values: ["i need to ask someone to take responsibility.", "accountability"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "state_issue",
              objectiveIds: ["prepare_opening"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "accountability",
                conversationDetail: "unmet commitment",
                discourseLevel: "advanced"
              },
            },
            {
              id: "relationship",
              rule: {
                type: "contains_any",
                values: ["i need to discuss a serious relationship problem.", "relationship"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "state_issue",
              objectiveIds: ["prepare_opening"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "relationship",
                conversationDetail: "trust and communication",
                discourseLevel: "advanced"
              },
            }
          ],
        },
        {
          id: "state_issue",
          retryPrompt: "State the issue using specific facts.",
          responses: [
            {
              id: "state_issue_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "Good point. Continue developing your idea.",
              nextStepId: "explain_expectation",
              objectiveIds: ["state_issue"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "explain_expectation",
          retryPrompt: "Explain the expectation or boundary.",
          responses: [
            {
              id: "explain_expectation_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "Good point. Continue developing your idea.",
              nextStepId: "handle_emotion",
              objectiveIds: ["explain_expectation"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "handle_emotion",
          retryPrompt: "Respond calmly to an emotional reaction.",
          responses: [
            {
              id: "handle_emotion_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "Good point. Continue developing your idea.",
              nextStepId: "set_action",
              objectiveIds: ["handle_emotion"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "set_action",
          retryPrompt: "Set a clear action or next step.",
          responses: [
            {
              id: "set_action_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "Good point. Continue developing your idea.",
              nextStepId: "close_respectfully",
              objectiveIds: ["set_action"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "close_respectfully",
          retryPrompt: "Close the conversation respectfully and firmly.",
          responses: [
            {
              id: "close_respectfully_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "The advanced conversation is complete.",
              completeMission: true,
              objectiveIds: ["close_respectfully"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

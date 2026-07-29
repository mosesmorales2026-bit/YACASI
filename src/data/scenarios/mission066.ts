import { ScenarioDefinition } from "../../services/scenario/types";

export const mission066Scenario: ScenarioDefinition = {
  missionIdPrefix: "066",
  title: "Express and Defend an Opinion",
  speaker: "conversation_partner",
  estimatedMinutes: 12,
  xp: 660,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación avanzada: Express and Defend an Opinion.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "state_opinion",
          retryPrompt: "Expresa tu opinión claramente.",
          responseSelection: "random_match",
          responses: [
            {
              id: "remote_work",
              rule: {
                type: "contains_any",
                values: ["creo que trabajar desde casa tiene más beneficios que desventajas.", "trabajo remoto"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "give_reason",
              objectiveIds: ["state_opinion"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "trabajo remoto",
                conversationDetail: "productividad y balance",
                discourseLevel: "advanced"
              },
            },
            {
              id: "technology",
              rule: {
                type: "contains_any",
                values: ["pienso que la tecnología mejora la vida, pero también crea dependencia.", "tecnología"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "give_reason",
              objectiveIds: ["state_opinion"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "tecnología",
                conversationDetail: "beneficios y riesgos",
                discourseLevel: "advanced"
              },
            },
            {
              id: "education",
              rule: {
                type: "contains_any",
                values: ["creo que las escuelas deberían enseñar más habilidades prácticas.", "educación"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "give_reason",
              objectiveIds: ["state_opinion"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "educación",
                conversationDetail: "preparación para la vida",
                discourseLevel: "advanced"
              },
            },
            {
              id: "transport",
              rule: {
                type: "contains_any",
                values: ["pienso que las ciudades deberían invertir más en transporte público.", "transporte público"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "give_reason",
              objectiveIds: ["state_opinion"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "transporte público",
                conversationDetail: "costo y acceso",
                discourseLevel: "advanced"
              },
            },
            {
              id: "social_media",
              rule: {
                type: "contains_any",
                values: ["creo que las redes sociales tienen efectos positivos y negativos.", "redes sociales"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "give_reason",
              objectiveIds: ["state_opinion"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "redes sociales",
                conversationDetail: "conexión y privacidad",
                discourseLevel: "advanced"
              },
            }
          ],
        },
        {
          id: "give_reason",
          retryPrompt: "Da una razón sólida para tu opinión.",
          responses: [
            {
              id: "give_reason_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "Buen argumento. Continúa desarrollando tu idea.",
              nextStepId: "give_example",
              objectiveIds: ["give_reason"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "give_example",
          retryPrompt: "Apoya tu punto de vista con un ejemplo.",
          responses: [
            {
              id: "give_example_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "Buen argumento. Continúa desarrollando tu idea.",
              nextStepId: "acknowledge_other",
              objectiveIds: ["give_example"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "acknowledge_other",
          retryPrompt: "Reconoce otro punto de vista.",
          responses: [
            {
              id: "acknowledge_other_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "Buen argumento. Continúa desarrollando tu idea.",
              nextStepId: "respond_challenge",
              objectiveIds: ["acknowledge_other"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "respond_challenge",
          retryPrompt: "Responde con calma a un reto o desacuerdo.",
          responses: [
            {
              id: "respond_challenge_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "Buen argumento. Continúa desarrollando tu idea.",
              nextStepId: "summarize_position",
              objectiveIds: ["respond_challenge"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "summarize_position",
          retryPrompt: "Resume tu posición final.",
          responses: [
            {
              id: "summarize_position_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "La conversación avanzada se completó correctamente.",
              completeMission: true,
              objectiveIds: ["summarize_position"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice an advanced conversation: Express and Defend an Opinion.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "state_opinion",
          retryPrompt: "State your opinion clearly.",
          responseSelection: "random_match",
          responses: [
            {
              id: "remote_work",
              rule: {
                type: "contains_any",
                values: ["i believe working from home has more benefits than disadvantages.", "remote work"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "give_reason",
              objectiveIds: ["state_opinion"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "remote work",
                conversationDetail: "productivity and balance",
                discourseLevel: "advanced"
              },
            },
            {
              id: "technology",
              rule: {
                type: "contains_any",
                values: ["i think technology improves life but also creates dependence.", "technology"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "give_reason",
              objectiveIds: ["state_opinion"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "technology",
                conversationDetail: "benefits and risks",
                discourseLevel: "advanced"
              },
            },
            {
              id: "education",
              rule: {
                type: "contains_any",
                values: ["i believe schools should teach more practical skills.", "education"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "give_reason",
              objectiveIds: ["state_opinion"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "education",
                conversationDetail: "life preparation",
                discourseLevel: "advanced"
              },
            },
            {
              id: "transport",
              rule: {
                type: "contains_any",
                values: ["i think cities should invest more in public transportation.", "public transportation"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "give_reason",
              objectiveIds: ["state_opinion"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "public transportation",
                conversationDetail: "cost and access",
                discourseLevel: "advanced"
              },
            },
            {
              id: "social_media",
              rule: {
                type: "contains_any",
                values: ["i believe social media has both positive and negative effects.", "social media"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "give_reason",
              objectiveIds: ["state_opinion"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "social media",
                conversationDetail: "connection and privacy",
                discourseLevel: "advanced"
              },
            }
          ],
        },
        {
          id: "give_reason",
          retryPrompt: "Give a strong reason for your opinion.",
          responses: [
            {
              id: "give_reason_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "Good point. Continue developing your idea.",
              nextStepId: "give_example",
              objectiveIds: ["give_reason"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "give_example",
          retryPrompt: "Support your view with an example.",
          responses: [
            {
              id: "give_example_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "Good point. Continue developing your idea.",
              nextStepId: "acknowledge_other",
              objectiveIds: ["give_example"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "acknowledge_other",
          retryPrompt: "Acknowledge another point of view.",
          responses: [
            {
              id: "acknowledge_other_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "Good point. Continue developing your idea.",
              nextStepId: "respond_challenge",
              objectiveIds: ["acknowledge_other"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "respond_challenge",
          retryPrompt: "Respond calmly to a challenge or disagreement.",
          responses: [
            {
              id: "respond_challenge_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "Good point. Continue developing your idea.",
              nextStepId: "summarize_position",
              objectiveIds: ["respond_challenge"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "summarize_position",
          retryPrompt: "Summarize your final position.",
          responses: [
            {
              id: "summarize_position_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "The advanced conversation is complete.",
              completeMission: true,
              objectiveIds: ["summarize_position"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

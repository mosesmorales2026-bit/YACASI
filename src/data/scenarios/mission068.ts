import { ScenarioDefinition } from "../../services/scenario/types";

export const mission068Scenario: ScenarioDefinition = {
  missionIdPrefix: "068",
  title: "Negotiate an Agreement",
  speaker: "negotiation_partner",
  estimatedMinutes: 12,
  xp: 680,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación avanzada: Negotiate an Agreement.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "state_goal",
          retryPrompt: "Explica qué quieres negociar.",
          responseSelection: "random_match",
          responses: [
            {
              id: "salary",
              rule: {
                type: "contains_any",
                values: ["quiero negociar una oferta de trabajo.", "oferta de trabajo"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "give_reason",
              objectiveIds: ["state_goal"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "oferta de trabajo",
                conversationDetail: "$72,000",
                discourseLevel: "advanced"
              },
            },
            {
              id: "rent",
              rule: {
                type: "contains_any",
                values: ["quiero negociar una renovación de alquiler.", "renovación de alquiler"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "give_reason",
              objectiveIds: ["state_goal"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "renovación de alquiler",
                conversationDetail: "$1,850",
                discourseLevel: "advanced"
              },
            },
            {
              id: "service",
              rule: {
                type: "contains_any",
                values: ["quiero negociar el precio de un servicio.", "servicio"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "give_reason",
              objectiveIds: ["state_goal"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "servicio",
                conversationDetail: "$450",
                discourseLevel: "advanced"
              },
            },
            {
              id: "deadline",
              rule: {
                type: "contains_any",
                values: ["necesito negociar una fecha límite diferente.", "fecha límite"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "give_reason",
              objectiveIds: ["state_goal"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "fecha límite",
                conversationDetail: "una semana adicional",
                discourseLevel: "advanced"
              },
            },
            {
              id: "purchase",
              rule: {
                type: "contains_any",
                values: ["quiero negociar las condiciones de una compra grande.", "compra"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "give_reason",
              objectiveIds: ["state_goal"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "compra",
                conversationDetail: "$2,400",
                discourseLevel: "advanced"
              },
            }
          ],
        },
        {
          id: "give_reason",
          retryPrompt: "Da una justificación razonable.",
          responses: [
            {
              id: "give_reason_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "Buen argumento. Continúa desarrollando tu idea.",
              nextStepId: "make_proposal",
              objectiveIds: ["give_reason"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "make_proposal",
          retryPrompt: "Haz una propuesta específica.",
          responses: [
            {
              id: "make_proposal_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "Buen argumento. Continúa desarrollando tu idea.",
              nextStepId: "respond_counter",
              objectiveIds: ["make_proposal"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "respond_counter",
          retryPrompt: "Responde a una contraoferta.",
          responses: [
            {
              id: "respond_counter_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "Buen argumento. Continúa desarrollando tu idea.",
              nextStepId: "identify_tradeoff",
              objectiveIds: ["respond_counter"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "identify_tradeoff",
          retryPrompt: "Identifica un compromiso o intercambio.",
          responses: [
            {
              id: "identify_tradeoff_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "Buen argumento. Continúa desarrollando tu idea.",
              nextStepId: "confirm_terms",
              objectiveIds: ["identify_tradeoff"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "confirm_terms",
          retryPrompt: "Confirma claramente los términos finales.",
          responses: [
            {
              id: "confirm_terms_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "La conversación avanzada se completó correctamente.",
              completeMission: true,
              objectiveIds: ["confirm_terms"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice an advanced conversation: Negotiate an Agreement.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "state_goal",
          retryPrompt: "State what you want to negotiate.",
          responseSelection: "random_match",
          responses: [
            {
              id: "salary",
              rule: {
                type: "contains_any",
                values: ["i want to negotiate a job offer.", "job offer"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "give_reason",
              objectiveIds: ["state_goal"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "job offer",
                conversationDetail: "$72,000",
                discourseLevel: "advanced"
              },
            },
            {
              id: "rent",
              rule: {
                type: "contains_any",
                values: ["i want to negotiate a lease renewal.", "lease renewal"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "give_reason",
              objectiveIds: ["state_goal"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "lease renewal",
                conversationDetail: "$1,850",
                discourseLevel: "advanced"
              },
            },
            {
              id: "service",
              rule: {
                type: "contains_any",
                values: ["i want to negotiate the price of a service.", "service"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "give_reason",
              objectiveIds: ["state_goal"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "service",
                conversationDetail: "$450",
                discourseLevel: "advanced"
              },
            },
            {
              id: "deadline",
              rule: {
                type: "contains_any",
                values: ["i need to negotiate a different deadline.", "deadline"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "give_reason",
              objectiveIds: ["state_goal"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "deadline",
                conversationDetail: "one additional week",
                discourseLevel: "advanced"
              },
            },
            {
              id: "purchase",
              rule: {
                type: "contains_any",
                values: ["i want to negotiate the terms of a large purchase.", "purchase"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "give_reason",
              objectiveIds: ["state_goal"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "purchase",
                conversationDetail: "$2,400",
                discourseLevel: "advanced"
              },
            }
          ],
        },
        {
          id: "give_reason",
          retryPrompt: "Give a reasonable justification.",
          responses: [
            {
              id: "give_reason_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "Good point. Continue developing your idea.",
              nextStepId: "make_proposal",
              objectiveIds: ["give_reason"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "make_proposal",
          retryPrompt: "Make a specific proposal.",
          responses: [
            {
              id: "make_proposal_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "Good point. Continue developing your idea.",
              nextStepId: "respond_counter",
              objectiveIds: ["make_proposal"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "respond_counter",
          retryPrompt: "Respond to a counteroffer.",
          responses: [
            {
              id: "respond_counter_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "Good point. Continue developing your idea.",
              nextStepId: "identify_tradeoff",
              objectiveIds: ["respond_counter"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "identify_tradeoff",
          retryPrompt: "Identify a compromise or tradeoff.",
          responses: [
            {
              id: "identify_tradeoff_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "Good point. Continue developing your idea.",
              nextStepId: "confirm_terms",
              objectiveIds: ["identify_tradeoff"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "confirm_terms",
          retryPrompt: "Confirm the final terms clearly.",
          responses: [
            {
              id: "confirm_terms_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "The advanced conversation is complete.",
              completeMission: true,
              objectiveIds: ["confirm_terms"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

import { ScenarioDefinition } from "../../services/scenario/types";

export const mission069Scenario: ScenarioDefinition = {
  missionIdPrefix: "069",
  title: "Explain a Complex Situation",
  speaker: "listener",
  estimatedMinutes: 12,
  xp: 690,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación avanzada: Explain a Complex Situation.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "give_context",
          retryPrompt: "Da el contexto necesario.",
          responseSelection: "random_match",
          responses: [
            {
              id: "work_problem",
              rule: {
                type: "contains_any",
                values: ["necesito explicar un problema complicado en el trabajo.", "problema laboral"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "explain_sequence",
              objectiveIds: ["give_context"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "problema laboral",
                conversationDetail: "varias causas",
                discourseLevel: "advanced"
              },
            },
            {
              id: "travel_delay",
              rule: {
                type: "contains_any",
                values: ["necesito explicar por qué un viaje se retrasó.", "retraso de viaje"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "explain_sequence",
              objectiveIds: ["give_context"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "retraso de viaje",
                conversationDetail: "conexiones perdidas",
                discourseLevel: "advanced"
              },
            },
            {
              id: "billing",
              rule: {
                type: "contains_any",
                values: ["necesito explicar un error complicado de facturación.", "facturación"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "explain_sequence",
              objectiveIds: ["give_context"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "facturación",
                conversationDetail: "cargos duplicados",
                discourseLevel: "advanced"
              },
            },
            {
              id: "family_plan",
              rule: {
                type: "contains_any",
                values: ["necesito explicar un cambio importante en un plan familiar.", "plan familiar"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "explain_sequence",
              objectiveIds: ["give_context"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "plan familiar",
                conversationDetail: "varias personas afectadas",
                discourseLevel: "advanced"
              },
            },
            {
              id: "project",
              rule: {
                type: "contains_any",
                values: ["necesito explicar por qué un proyecto cambió de dirección.", "proyecto"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "explain_sequence",
              objectiveIds: ["give_context"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "proyecto",
                conversationDetail: "nueva prioridad",
                discourseLevel: "advanced"
              },
            }
          ],
        },
        {
          id: "explain_sequence",
          retryPrompt: "Explica los eventos en el orden correcto.",
          responses: [
            {
              id: "explain_sequence_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "Buen argumento. Continúa desarrollando tu idea.",
              nextStepId: "identify_cause",
              objectiveIds: ["explain_sequence"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "identify_cause",
          retryPrompt: "Identifica la causa o causas principales.",
          responses: [
            {
              id: "identify_cause_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "Buen argumento. Continúa desarrollando tu idea.",
              nextStepId: "explain_impact",
              objectiveIds: ["identify_cause"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "explain_impact",
          retryPrompt: "Explica el resultado o impacto.",
          responses: [
            {
              id: "explain_impact_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "Buen argumento. Continúa desarrollando tu idea.",
              nextStepId: "clarify_question",
              objectiveIds: ["explain_impact"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "clarify_question",
          retryPrompt: "Responde una pregunta de aclaración.",
          responses: [
            {
              id: "clarify_question_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "Buen argumento. Continúa desarrollando tu idea.",
              nextStepId: "summarize_next",
              objectiveIds: ["clarify_question"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "summarize_next",
          retryPrompt: "Resume la situación y los próximos pasos.",
          responses: [
            {
              id: "summarize_next_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "La conversación avanzada se completó correctamente.",
              completeMission: true,
              objectiveIds: ["summarize_next"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice an advanced conversation: Explain a Complex Situation.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "give_context",
          retryPrompt: "Give the necessary background.",
          responseSelection: "random_match",
          responses: [
            {
              id: "work_problem",
              rule: {
                type: "contains_any",
                values: ["i need to explain a complicated problem at work.", "work problem"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "explain_sequence",
              objectiveIds: ["give_context"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "work problem",
                conversationDetail: "multiple causes",
                discourseLevel: "advanced"
              },
            },
            {
              id: "travel_delay",
              rule: {
                type: "contains_any",
                values: ["i need to explain why a trip was delayed.", "travel delay"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "explain_sequence",
              objectiveIds: ["give_context"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "travel delay",
                conversationDetail: "missed connections",
                discourseLevel: "advanced"
              },
            },
            {
              id: "billing",
              rule: {
                type: "contains_any",
                values: ["i need to explain a complicated billing error.", "billing"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "explain_sequence",
              objectiveIds: ["give_context"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "billing",
                conversationDetail: "duplicate charges",
                discourseLevel: "advanced"
              },
            },
            {
              id: "family_plan",
              rule: {
                type: "contains_any",
                values: ["i need to explain a major change to a family plan.", "family plan"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "explain_sequence",
              objectiveIds: ["give_context"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "family plan",
                conversationDetail: "several people affected",
                discourseLevel: "advanced"
              },
            },
            {
              id: "project",
              rule: {
                type: "contains_any",
                values: ["i need to explain why a project changed direction.", "project"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "explain_sequence",
              objectiveIds: ["give_context"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "project",
                conversationDetail: "new priority",
                discourseLevel: "advanced"
              },
            }
          ],
        },
        {
          id: "explain_sequence",
          retryPrompt: "Explain events in the correct order.",
          responses: [
            {
              id: "explain_sequence_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "Good point. Continue developing your idea.",
              nextStepId: "identify_cause",
              objectiveIds: ["explain_sequence"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "identify_cause",
          retryPrompt: "Identify the main cause or causes.",
          responses: [
            {
              id: "identify_cause_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "Good point. Continue developing your idea.",
              nextStepId: "explain_impact",
              objectiveIds: ["identify_cause"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "explain_impact",
          retryPrompt: "Explain the result or impact.",
          responses: [
            {
              id: "explain_impact_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "Good point. Continue developing your idea.",
              nextStepId: "clarify_question",
              objectiveIds: ["explain_impact"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "clarify_question",
          retryPrompt: "Answer a clarifying question.",
          responses: [
            {
              id: "clarify_question_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "Good point. Continue developing your idea.",
              nextStepId: "summarize_next",
              objectiveIds: ["clarify_question"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "summarize_next",
          retryPrompt: "Summarize the situation and next steps.",
          responses: [
            {
              id: "summarize_next_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "The advanced conversation is complete.",
              completeMission: true,
              objectiveIds: ["summarize_next"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

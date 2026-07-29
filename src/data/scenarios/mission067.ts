import { ScenarioDefinition } from "../../services/scenario/types";

export const mission067Scenario: ScenarioDefinition = {
  missionIdPrefix: "067",
  title: "Resolve a Conflict",
  speaker: "coworker_or_friend",
  estimatedMinutes: 12,
  xp: 670,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación avanzada: Resolve a Conflict.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "open_calmly",
          retryPrompt: "Comienza la conversación con calma y respeto.",
          responseSelection: "random_match",
          responses: [
            {
              id: "schedule",
              rule: {
                type: "contains_any",
                values: ["tenemos un conflicto por un cambio de horario.", "conflicto de horario"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "describe_issue",
              objectiveIds: ["open_calmly"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "conflicto de horario",
                conversationDetail: "expectativas diferentes",
                discourseLevel: "advanced"
              },
            },
            {
              id: "noise",
              rule: {
                type: "contains_any",
                values: ["necesito hablar con mi vecino sobre el ruido.", "ruido"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "describe_issue",
              objectiveIds: ["open_calmly"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "ruido",
                conversationDetail: "problema repetido",
                discourseLevel: "advanced"
              },
            },
            {
              id: "money",
              rule: {
                type: "contains_any",
                values: ["un amigo y yo no estamos de acuerdo sobre un gasto compartido.", "gasto compartido"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "describe_issue",
              objectiveIds: ["open_calmly"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "gasto compartido",
                conversationDetail: "$80",
                discourseLevel: "advanced"
              },
            },
            {
              id: "workload",
              rule: {
                type: "contains_any",
                values: ["siento que la carga de trabajo no está distribuida justamente.", "carga de trabajo"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "describe_issue",
              objectiveIds: ["open_calmly"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "carga de trabajo",
                conversationDetail: "responsabilidades",
                discourseLevel: "advanced"
              },
            },
            {
              id: "misunderstanding",
              rule: {
                type: "contains_any",
                values: ["hubo un malentendido por un mensaje.", "malentendido"],
              },
              reply: "Entiendo tu punto. Explícalo con más detalle.",
              nextStepId: "describe_issue",
              objectiveIds: ["open_calmly"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "malentendido",
                conversationDetail: "tono del mensaje",
                discourseLevel: "advanced"
              },
            }
          ],
        },
        {
          id: "describe_issue",
          retryPrompt: "Describe el problema sin culpar.",
          responses: [
            {
              id: "describe_issue_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "Buen argumento. Continúa desarrollando tu idea.",
              nextStepId: "explain_impact",
              objectiveIds: ["describe_issue"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "explain_impact",
          retryPrompt: "Explica cómo te afectó la situación.",
          responses: [
            {
              id: "explain_impact_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "Buen argumento. Continúa desarrollando tu idea.",
              nextStepId: "listen_response",
              objectiveIds: ["explain_impact"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "listen_response",
          retryPrompt: "Reconoce la explicación de la otra persona.",
          responses: [
            {
              id: "listen_response_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "Buen argumento. Continúa desarrollando tu idea.",
              nextStepId: "propose_solution",
              objectiveIds: ["listen_response"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "propose_solution",
          retryPrompt: "Propón una solución justa.",
          responses: [
            {
              id: "propose_solution_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "Buen argumento. Continúa desarrollando tu idea.",
              nextStepId: "confirm_agreement",
              objectiveIds: ["propose_solution"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "confirm_agreement",
          retryPrompt: "Confirma el acuerdo y el próximo paso.",
          responses: [
            {
              id: "confirm_agreement_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "desde mi punto de vista", "por ejemplo", "sin embargo", "propongo", "estoy de acuerdo", "para resumir"],
              },
              reply: "La conversación avanzada se completó correctamente.",
              completeMission: true,
              objectiveIds: ["confirm_agreement"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice an advanced conversation: Resolve a Conflict.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "open_calmly",
          retryPrompt: "Open the conversation calmly and respectfully.",
          responseSelection: "random_match",
          responses: [
            {
              id: "schedule",
              rule: {
                type: "contains_any",
                values: ["we have a conflict about a schedule change.", "schedule conflict"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "describe_issue",
              objectiveIds: ["open_calmly"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "schedule conflict",
                conversationDetail: "different expectations",
                discourseLevel: "advanced"
              },
            },
            {
              id: "noise",
              rule: {
                type: "contains_any",
                values: ["i need to talk to my neighbor about noise.", "noise"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "describe_issue",
              objectiveIds: ["open_calmly"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "noise",
                conversationDetail: "repeated problem",
                discourseLevel: "advanced"
              },
            },
            {
              id: "money",
              rule: {
                type: "contains_any",
                values: ["a friend and i disagree about a shared expense.", "shared expense"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "describe_issue",
              objectiveIds: ["open_calmly"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "shared expense",
                conversationDetail: "$80",
                discourseLevel: "advanced"
              },
            },
            {
              id: "workload",
              rule: {
                type: "contains_any",
                values: ["i feel the workload is not distributed fairly.", "workload"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "describe_issue",
              objectiveIds: ["open_calmly"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "workload",
                conversationDetail: "responsibilities",
                discourseLevel: "advanced"
              },
            },
            {
              id: "misunderstanding",
              rule: {
                type: "contains_any",
                values: ["there was a misunderstanding about a message.", "misunderstanding"],
              },
              reply: "I understand your point. Explain it in more detail.",
              nextStepId: "describe_issue",
              objectiveIds: ["open_calmly"],
              evidenceTags: ["advanced_scenario_selected"],
              memoryUpdates: {
                conversationTopic: "misunderstanding",
                conversationDetail: "message tone",
                discourseLevel: "advanced"
              },
            }
          ],
        },
        {
          id: "describe_issue",
          retryPrompt: "Describe the issue without blaming.",
          responses: [
            {
              id: "describe_issue_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "Good point. Continue developing your idea.",
              nextStepId: "explain_impact",
              objectiveIds: ["describe_issue"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "explain_impact",
          retryPrompt: "Explain how the situation affected you.",
          responses: [
            {
              id: "explain_impact_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "Good point. Continue developing your idea.",
              nextStepId: "listen_response",
              objectiveIds: ["explain_impact"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "listen_response",
          retryPrompt: "Acknowledge the other person's explanation.",
          responses: [
            {
              id: "listen_response_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "Good point. Continue developing your idea.",
              nextStepId: "propose_solution",
              objectiveIds: ["listen_response"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "propose_solution",
          retryPrompt: "Propose a fair solution.",
          responses: [
            {
              id: "propose_solution_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "Good point. Continue developing your idea.",
              nextStepId: "confirm_agreement",
              objectiveIds: ["propose_solution"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone"],
            },
          ],
        },
        {
          id: "confirm_agreement",
          retryPrompt: "Confirm the agreement and next step.",
          responses: [
            {
              id: "confirm_agreement_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "from my point of view", "for example", "however", "i propose", "i agree", "to summarize"],
              },
              reply: "The advanced conversation is complete.",
              completeMission: true,
              objectiveIds: ["confirm_agreement"],
              evidenceTags: ["advanced_reasoning", "discourse_control", "calm_tone", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

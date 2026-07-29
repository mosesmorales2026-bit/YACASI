import { ScenarioDefinition } from "../../services/scenario/types";

export const mission064Scenario: ScenarioDefinition = {
  missionIdPrefix: "064",
  title: "Handle a School Problem",
  speaker: "school_counselor",
  estimatedMinutes: 10,
  xp: 640,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación escolar: Handle a School Problem",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "request_help",
          retryPrompt: "Pide hablar con el personal apropiado.",
          responseSelection: "random_match",
          responses: [
            {
              id: "bullying",
              rule: { type: "contains_any", values: ["mi hijo dice que otro estudiante lo está acosando.", "acoso escolar"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "describe_problem",
              objectiveIds: ["request_help"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "acoso escolar", studentDetail: "situación repetida", communicationStyle: "supportive" },
            },
            {
              id: "conflict",
              rule: { type: "contains_any", values: ["hubo un conflicto con otro estudiante.", "conflicto"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "describe_problem",
              objectiveIds: ["request_help"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "conflicto", studentDetail: "discusión en clase", communicationStyle: "supportive" },
            },
            {
              id: "bus",
              rule: { type: "contains_any", values: ["tenemos un problema con el autobús escolar.", "transporte escolar"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "describe_problem",
              objectiveIds: ["request_help"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "transporte escolar", studentDetail: "parada incorrecta", communicationStyle: "supportive" },
            },
            {
              id: "support",
              rule: { type: "contains_any", values: ["mi hijo está muy ansioso por la escuela.", "ansiedad escolar"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "describe_problem",
              objectiveIds: ["request_help"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "ansiedad escolar", studentDetail: "no quiere asistir", communicationStyle: "supportive" },
            },
            {
              id: "safety",
              rule: { type: "contains_any", values: ["quiero reportar una preocupación de seguridad.", "seguridad"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "describe_problem",
              objectiveIds: ["request_help"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "seguridad", studentDetail: "supervisión insuficiente", communicationStyle: "supportive" },
            }
          ],
        },
        {
          id: "describe_problem",
          retryPrompt: "Describe el problema usando hechos.",
          responses: [
            {
              id: "describe_problem_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "Bien. Continuemos.",
              nextStepId: "give_timeline",
              objectiveIds: ["describe_problem"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "give_timeline",
          retryPrompt: "Explica cuándo y con qué frecuencia ocurrió.",
          responses: [
            {
              id: "give_timeline_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "Bien. Continuemos.",
              nextStepId: "ask_action",
              objectiveIds: ["give_timeline"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "ask_action",
          retryPrompt: "Pregunta qué acción tomará la escuela.",
          responses: [
            {
              id: "ask_action_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "Bien. Continuemos.",
              nextStepId: "agree_safety_plan",
              objectiveIds: ["ask_action"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "agree_safety_plan",
          retryPrompt: "Acuerden un plan de seguridad o apoyo.",
          responses: [
            {
              id: "agree_safety_plan_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "Bien. Continuemos.",
              nextStepId: "confirm_followup",
              objectiveIds: ["agree_safety_plan"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "confirm_followup",
          retryPrompt: "Confirma la documentación y el seguimiento.",
          responses: [
            {
              id: "confirm_followup_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "La conversación escolar se completó correctamente.",
              completeMission: true,
              objectiveIds: ["confirm_followup"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a school conversation: Handle a School Problem",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "request_help",
          retryPrompt: "Ask to speak with the appropriate staff member.",
          responseSelection: "random_match",
          responses: [
            {
              id: "bullying",
              rule: { type: "contains_any", values: ["my child says another student is bullying them.", "bullying"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "describe_problem",
              objectiveIds: ["request_help"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "bullying", studentDetail: "repeated situation", communicationStyle: "supportive" },
            },
            {
              id: "conflict",
              rule: { type: "contains_any", values: ["there was a conflict with another student.", "conflict"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "describe_problem",
              objectiveIds: ["request_help"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "conflict", studentDetail: "classroom argument", communicationStyle: "supportive" },
            },
            {
              id: "bus",
              rule: { type: "contains_any", values: ["we have a problem with the school bus.", "school transportation"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "describe_problem",
              objectiveIds: ["request_help"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "school transportation", studentDetail: "wrong stop", communicationStyle: "supportive" },
            },
            {
              id: "support",
              rule: { type: "contains_any", values: ["my child is very anxious about school.", "school anxiety"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "describe_problem",
              objectiveIds: ["request_help"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "school anxiety", studentDetail: "does not want to attend", communicationStyle: "supportive" },
            },
            {
              id: "safety",
              rule: { type: "contains_any", values: ["i want to report a safety concern.", "safety"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "describe_problem",
              objectiveIds: ["request_help"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "safety", studentDetail: "insufficient supervision", communicationStyle: "supportive" },
            }
          ],
        },
        {
          id: "describe_problem",
          retryPrompt: "Describe the problem using facts.",
          responses: [
            {
              id: "describe_problem_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "Good. Let's continue.",
              nextStepId: "give_timeline",
              objectiveIds: ["describe_problem"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "give_timeline",
          retryPrompt: "Explain when and how often it happened.",
          responses: [
            {
              id: "give_timeline_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "Good. Let's continue.",
              nextStepId: "ask_action",
              objectiveIds: ["give_timeline"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "ask_action",
          retryPrompt: "Ask what action the school will take.",
          responses: [
            {
              id: "ask_action_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "Good. Let's continue.",
              nextStepId: "agree_safety_plan",
              objectiveIds: ["ask_action"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "agree_safety_plan",
          retryPrompt: "Agree on a safety or support plan.",
          responses: [
            {
              id: "agree_safety_plan_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "Good. Let's continue.",
              nextStepId: "confirm_followup",
              objectiveIds: ["agree_safety_plan"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "confirm_followup",
          retryPrompt: "Confirm documentation and follow-up.",
          responses: [
            {
              id: "confirm_followup_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "The school conversation is complete.",
              completeMission: true,
              objectiveIds: ["confirm_followup"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

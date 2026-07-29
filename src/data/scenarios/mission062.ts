import { ScenarioDefinition } from "../../services/scenario/types";

export const mission062Scenario: ScenarioDefinition = {
  missionIdPrefix: "062",
  title: "Talk to a Teacher",
  speaker: "teacher",
  estimatedMinutes: 10,
  xp: 620,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación escolar: Talk to a Teacher",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "open_conference",
          retryPrompt: "Comienza la conversación con respeto.",
          responseSelection: "random_match",
          responses: [
            {
              id: "progress",
              rule: { type: "contains_any", values: ["quiero hablar sobre el progreso académico de mi hijo.", "progreso académico"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "state_concern",
              objectiveIds: ["open_conference"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "progreso académico", studentDetail: "calificaciones", communicationStyle: "supportive" },
            },
            {
              id: "behavior",
              rule: { type: "contains_any", values: ["quiero hablar sobre su comportamiento en clase.", "comportamiento"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "state_concern",
              objectiveIds: ["open_conference"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "comportamiento", studentDetail: "interrupciones", communicationStyle: "supportive" },
            },
            {
              id: "homework",
              rule: { type: "contains_any", values: ["mi hijo está teniendo dificultad con la tarea.", "tarea"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "state_concern",
              objectiveIds: ["open_conference"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "tarea", studentDetail: "no entiende instrucciones", communicationStyle: "supportive" },
            },
            {
              id: "attendance",
              rule: { type: "contains_any", values: ["necesito hablar sobre varias ausencias.", "asistencia"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "state_concern",
              objectiveIds: ["open_conference"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "asistencia", studentDetail: "faltas recientes", communicationStyle: "supportive" },
            },
            {
              id: "strengths",
              rule: { type: "contains_any", values: ["quiero saber cuáles son sus fortalezas.", "fortalezas"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "state_concern",
              objectiveIds: ["open_conference"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "fortalezas", studentDetail: "lectura y matemáticas", communicationStyle: "supportive" },
            }
          ],
        },
        {
          id: "state_concern",
          retryPrompt: "Explica claramente la preocupación o pregunta.",
          responses: [
            {
              id: "state_concern_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "Bien. Continuemos.",
              nextStepId: "ask_examples",
              objectiveIds: ["state_concern"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "ask_examples",
          retryPrompt: "Pide ejemplos específicos de la clase.",
          responses: [
            {
              id: "ask_examples_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "Bien. Continuemos.",
              nextStepId: "share_home_context",
              objectiveIds: ["ask_examples"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "share_home_context",
          retryPrompt: "Comparte información relevante del hogar.",
          responses: [
            {
              id: "share_home_context_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "Bien. Continuemos.",
              nextStepId: "agree_plan",
              objectiveIds: ["share_home_context"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "agree_plan",
          retryPrompt: "Acuerden un plan de apoyo.",
          responses: [
            {
              id: "agree_plan_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "Bien. Continuemos.",
              nextStepId: "confirm_followup",
              objectiveIds: ["agree_plan"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "confirm_followup",
          retryPrompt: "Confirma cuándo darán seguimiento.",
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
      opening: "Practice a school conversation: Talk to a Teacher",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "open_conference",
          retryPrompt: "Open the conversation respectfully.",
          responseSelection: "random_match",
          responses: [
            {
              id: "progress",
              rule: { type: "contains_any", values: ["i want to discuss my child's academic progress.", "academic progress"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "state_concern",
              objectiveIds: ["open_conference"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "academic progress", studentDetail: "grades", communicationStyle: "supportive" },
            },
            {
              id: "behavior",
              rule: { type: "contains_any", values: ["i want to discuss classroom behavior.", "behavior"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "state_concern",
              objectiveIds: ["open_conference"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "behavior", studentDetail: "interruptions", communicationStyle: "supportive" },
            },
            {
              id: "homework",
              rule: { type: "contains_any", values: ["my child is having trouble with homework.", "homework"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "state_concern",
              objectiveIds: ["open_conference"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "homework", studentDetail: "does not understand directions", communicationStyle: "supportive" },
            },
            {
              id: "attendance",
              rule: { type: "contains_any", values: ["i need to discuss several absences.", "attendance"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "state_concern",
              objectiveIds: ["open_conference"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "attendance", studentDetail: "recent absences", communicationStyle: "supportive" },
            },
            {
              id: "strengths",
              rule: { type: "contains_any", values: ["i want to know my child's strengths.", "strengths"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "state_concern",
              objectiveIds: ["open_conference"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "strengths", studentDetail: "reading and math", communicationStyle: "supportive" },
            }
          ],
        },
        {
          id: "state_concern",
          retryPrompt: "State the concern or question clearly.",
          responses: [
            {
              id: "state_concern_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "Good. Let's continue.",
              nextStepId: "ask_examples",
              objectiveIds: ["state_concern"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "ask_examples",
          retryPrompt: "Ask for specific examples from class.",
          responses: [
            {
              id: "ask_examples_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "Good. Let's continue.",
              nextStepId: "share_home_context",
              objectiveIds: ["ask_examples"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "share_home_context",
          retryPrompt: "Share relevant information from home.",
          responses: [
            {
              id: "share_home_context_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "Good. Let's continue.",
              nextStepId: "agree_plan",
              objectiveIds: ["share_home_context"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "agree_plan",
          retryPrompt: "Agree on a support plan.",
          responses: [
            {
              id: "agree_plan_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "Good. Let's continue.",
              nextStepId: "confirm_followup",
              objectiveIds: ["agree_plan"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "confirm_followup",
          retryPrompt: "Confirm when you will follow up.",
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

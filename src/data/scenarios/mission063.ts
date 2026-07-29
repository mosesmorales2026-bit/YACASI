import { ScenarioDefinition } from "../../services/scenario/types";

export const mission063Scenario: ScenarioDefinition = {
  missionIdPrefix: "063",
  title: "Report a School Absence",
  speaker: "attendance_clerk",
  estimatedMinutes: 10,
  xp: 630,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación escolar: Report a School Absence",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "identify_student",
          retryPrompt: "Identifica al estudiante y la clase.",
          responseSelection: "random_match",
          responses: [
            {
              id: "sick",
              rule: { type: "contains_any", values: ["mi hijo está enfermo y no irá hoy.", "enfermedad"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "state_absence",
              objectiveIds: ["identify_student"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "enfermedad", studentDetail: "ausencia de un día", communicationStyle: "supportive" },
            },
            {
              id: "appointment",
              rule: { type: "contains_any", values: ["tiene una cita médica.", "cita médica"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "state_absence",
              objectiveIds: ["identify_student"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "cita médica", studentDetail: "salida temprana", communicationStyle: "supportive" },
            },
            {
              id: "family",
              rule: { type: "contains_any", values: ["tenemos una emergencia familiar.", "emergencia familiar"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "state_absence",
              objectiveIds: ["identify_student"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "emergencia familiar", studentDetail: "ausencia inesperada", communicationStyle: "supportive" },
            },
            {
              id: "late",
              rule: { type: "contains_any", values: ["llegaremos tarde esta mañana.", "tardanza"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "state_absence",
              objectiveIds: ["identify_student"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "tardanza", studentDetail: "problema de transporte", communicationStyle: "supportive" },
            },
            {
              id: "multi",
              rule: { type: "contains_any", values: ["estará fuera varios días.", "ausencia extendida"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "state_absence",
              objectiveIds: ["identify_student"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "ausencia extendida", studentDetail: "documentación necesaria", communicationStyle: "supportive" },
            }
          ],
        },
        {
          id: "state_absence",
          retryPrompt: "Informa la ausencia o tardanza.",
          responses: [
            {
              id: "state_absence_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "Bien. Continuemos.",
              nextStepId: "give_reason",
              objectiveIds: ["state_absence"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "give_reason",
          retryPrompt: "Da una razón breve y apropiada.",
          responses: [
            {
              id: "give_reason_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "Bien. Continuemos.",
              nextStepId: "ask_documentation",
              objectiveIds: ["give_reason"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "ask_documentation",
          retryPrompt: "Pregunta si se necesita documentación.",
          responses: [
            {
              id: "ask_documentation_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "Bien. Continuemos.",
              nextStepId: "ask_makeup",
              objectiveIds: ["ask_documentation"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "ask_makeup",
          retryPrompt: "Pregunta por el trabajo o tareas perdidas.",
          responses: [
            {
              id: "ask_makeup_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "Bien. Continuemos.",
              nextStepId: "confirm_record",
              objectiveIds: ["ask_makeup"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "confirm_record",
          retryPrompt: "Confirma que la escuela registró la ausencia.",
          responses: [
            {
              id: "confirm_record_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "La conversación escolar se completó correctamente.",
              completeMission: true,
              objectiveIds: ["confirm_record"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a school conversation: Report a School Absence",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "identify_student",
          retryPrompt: "Identify the student and class.",
          responseSelection: "random_match",
          responses: [
            {
              id: "sick",
              rule: { type: "contains_any", values: ["my child is sick and will not attend today.", "illness"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "state_absence",
              objectiveIds: ["identify_student"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "illness", studentDetail: "one-day absence", communicationStyle: "supportive" },
            },
            {
              id: "appointment",
              rule: { type: "contains_any", values: ["my child has a medical appointment.", "medical appointment"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "state_absence",
              objectiveIds: ["identify_student"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "medical appointment", studentDetail: "early dismissal", communicationStyle: "supportive" },
            },
            {
              id: "family",
              rule: { type: "contains_any", values: ["we have a family emergency.", "family emergency"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "state_absence",
              objectiveIds: ["identify_student"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "family emergency", studentDetail: "unexpected absence", communicationStyle: "supportive" },
            },
            {
              id: "late",
              rule: { type: "contains_any", values: ["we will arrive late this morning.", "late arrival"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "state_absence",
              objectiveIds: ["identify_student"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "late arrival", studentDetail: "transportation problem", communicationStyle: "supportive" },
            },
            {
              id: "multi",
              rule: { type: "contains_any", values: ["my child will be absent for several days.", "extended absence"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "state_absence",
              objectiveIds: ["identify_student"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "extended absence", studentDetail: "required documentation", communicationStyle: "supportive" },
            }
          ],
        },
        {
          id: "state_absence",
          retryPrompt: "State the absence or late arrival.",
          responses: [
            {
              id: "state_absence_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "Good. Let's continue.",
              nextStepId: "give_reason",
              objectiveIds: ["state_absence"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "give_reason",
          retryPrompt: "Give a brief appropriate reason.",
          responses: [
            {
              id: "give_reason_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "Good. Let's continue.",
              nextStepId: "ask_documentation",
              objectiveIds: ["give_reason"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "ask_documentation",
          retryPrompt: "Ask whether documentation is needed.",
          responses: [
            {
              id: "ask_documentation_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "Good. Let's continue.",
              nextStepId: "ask_makeup",
              objectiveIds: ["ask_documentation"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "ask_makeup",
          retryPrompt: "Ask about missed work or assignments.",
          responses: [
            {
              id: "ask_makeup_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "Good. Let's continue.",
              nextStepId: "confirm_record",
              objectiveIds: ["ask_makeup"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "confirm_record",
          retryPrompt: "Confirm the school recorded the absence.",
          responses: [
            {
              id: "confirm_record_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "The school conversation is complete.",
              completeMission: true,
              objectiveIds: ["confirm_record"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

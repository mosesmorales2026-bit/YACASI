import { ScenarioDefinition } from "../../services/scenario/types";

export const mission061Scenario: ScenarioDefinition = {
  missionIdPrefix: "061",
  title: "Enroll a Child in School",
  speaker: "school_registrar",
  estimatedMinutes: 10,
  xp: 610,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación escolar: Enroll a Child in School",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "state_enrollment",
          retryPrompt: "Explica que necesitas matricular a tu hijo.",
          responseSelection: "random_match",
          responses: [
            {
              id: "new",
              rule: { type: "contains_any", values: ["necesito matricular a mi hijo en la escuela.", "matrícula escolar"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "give_student_info",
              objectiveIds: ["state_enrollment"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "matrícula escolar", studentDetail: "estudiante nuevo", communicationStyle: "supportive" },
            },
            {
              id: "move",
              rule: { type: "contains_any", values: ["nos mudamos y necesitamos cambiar de escuela.", "transferencia escolar"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "give_student_info",
              objectiveIds: ["state_enrollment"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "transferencia escolar", studentDetail: "nueva zona", communicationStyle: "supportive" },
            },
            {
              id: "kindergarten",
              rule: { type: "contains_any", values: ["quiero matricular a mi hija en kindergarten.", "kindergarten"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "give_student_info",
              objectiveIds: ["state_enrollment"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "kindergarten", studentDetail: "primera matrícula", communicationStyle: "supportive" },
            },
            {
              id: "documents",
              rule: { type: "contains_any", values: ["no estoy seguro de tener todos los documentos.", "documentos escolares"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "give_student_info",
              objectiveIds: ["state_enrollment"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "documentos escolares", studentDetail: "récord médico", communicationStyle: "supportive" },
            },
            {
              id: "language",
              rule: { type: "contains_any", values: ["mi hijo necesita apoyo con el inglés.", "apoyo de idioma"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "give_student_info",
              objectiveIds: ["state_enrollment"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "apoyo de idioma", studentDetail: "estudiante bilingüe", communicationStyle: "supportive" },
            }
          ],
        },
        {
          id: "give_student_info",
          retryPrompt: "Proporciona la información básica del niño.",
          responses: [
            {
              id: "give_student_info_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "Bien. Continuemos.",
              nextStepId: "ask_documents",
              objectiveIds: ["give_student_info"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "ask_documents",
          retryPrompt: "Pregunta qué documentos se requieren.",
          responses: [
            {
              id: "ask_documents_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "Bien. Continuemos.",
              nextStepId: "ask_grade",
              objectiveIds: ["ask_documents"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "ask_grade",
          retryPrompt: "Confirma el grado y la ubicación escolar correctos.",
          responses: [
            {
              id: "ask_grade_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "Bien. Continuemos.",
              nextStepId: "ask_support",
              objectiveIds: ["ask_grade"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "ask_support",
          retryPrompt: "Pregunta por transporte, comidas o apoyo de idioma.",
          responses: [
            {
              id: "ask_support_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "Bien. Continuemos.",
              nextStepId: "confirm_start",
              objectiveIds: ["ask_support"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "confirm_start",
          retryPrompt: "Confirma la fecha de comienzo y los próximos pasos.",
          responses: [
            {
              id: "confirm_start_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "La conversación escolar se completó correctamente.",
              completeMission: true,
              objectiveIds: ["confirm_start"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a school conversation: Enroll a Child in School",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "state_enrollment",
          retryPrompt: "Explain that you need to enroll your child.",
          responseSelection: "random_match",
          responses: [
            {
              id: "new",
              rule: { type: "contains_any", values: ["i need to enroll my child in school.", "school enrollment"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "give_student_info",
              objectiveIds: ["state_enrollment"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "school enrollment", studentDetail: "new student", communicationStyle: "supportive" },
            },
            {
              id: "move",
              rule: { type: "contains_any", values: ["we moved and need to change schools.", "school transfer"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "give_student_info",
              objectiveIds: ["state_enrollment"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "school transfer", studentDetail: "new district", communicationStyle: "supportive" },
            },
            {
              id: "kindergarten",
              rule: { type: "contains_any", values: ["i want to enroll my daughter in kindergarten.", "kindergarten"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "give_student_info",
              objectiveIds: ["state_enrollment"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "kindergarten", studentDetail: "first enrollment", communicationStyle: "supportive" },
            },
            {
              id: "documents",
              rule: { type: "contains_any", values: ["i am not sure i have all the documents.", "school documents"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "give_student_info",
              objectiveIds: ["state_enrollment"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "school documents", studentDetail: "medical record", communicationStyle: "supportive" },
            },
            {
              id: "language",
              rule: { type: "contains_any", values: ["my child needs help with english.", "language support"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "give_student_info",
              objectiveIds: ["state_enrollment"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "language support", studentDetail: "bilingual student", communicationStyle: "supportive" },
            }
          ],
        },
        {
          id: "give_student_info",
          retryPrompt: "Provide the child's basic information.",
          responses: [
            {
              id: "give_student_info_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "Good. Let's continue.",
              nextStepId: "ask_documents",
              objectiveIds: ["give_student_info"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "ask_documents",
          retryPrompt: "Ask which documents are required.",
          responses: [
            {
              id: "ask_documents_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "Good. Let's continue.",
              nextStepId: "ask_grade",
              objectiveIds: ["ask_documents"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "ask_grade",
          retryPrompt: "Confirm the correct grade and school placement.",
          responses: [
            {
              id: "ask_grade_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "Good. Let's continue.",
              nextStepId: "ask_support",
              objectiveIds: ["ask_grade"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "ask_support",
          retryPrompt: "Ask about transportation, meals, or language support.",
          responses: [
            {
              id: "ask_support_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "Good. Let's continue.",
              nextStepId: "confirm_start",
              objectiveIds: ["ask_support"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "confirm_start",
          retryPrompt: "Confirm the start date and next steps.",
          responses: [
            {
              id: "confirm_start_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "The school conversation is complete.",
              completeMission: true,
              objectiveIds: ["confirm_start"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

import { ScenarioDefinition } from "../../services/scenario/types";

export const mission065Scenario: ScenarioDefinition = {
  missionIdPrefix: "065",
  title: "Attend a Parent-Teacher Conference",
  speaker: "teacher",
  estimatedMinutes: 10,
  xp: 650,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación escolar: Attend a Parent-Teacher Conference",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "greet_teacher",
          retryPrompt: "Saluda al maestro y comienza profesionalmente.",
          responseSelection: "random_match",
          responses: [
            {
              id: "grades",
              rule: { type: "contains_any", values: ["quiero revisar las calificaciones de mi hijo.", "calificaciones"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "review_progress",
              objectiveIds: ["greet_teacher"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "calificaciones", studentDetail: "desempeño general", communicationStyle: "supportive" },
            },
            {
              id: "reading",
              rule: { type: "contains_any", values: ["quiero hablar sobre su nivel de lectura.", "lectura"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "review_progress",
              objectiveIds: ["greet_teacher"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "lectura", studentDetail: "por debajo del nivel", communicationStyle: "supportive" },
            },
            {
              id: "math",
              rule: { type: "contains_any", values: ["quiero hablar sobre matemáticas.", "matemáticas"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "review_progress",
              objectiveIds: ["greet_teacher"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "matemáticas", studentDetail: "necesita práctica", communicationStyle: "supportive" },
            },
            {
              id: "social",
              rule: { type: "contains_any", values: ["quiero saber cómo se relaciona con otros estudiantes.", "habilidades sociales"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "review_progress",
              objectiveIds: ["greet_teacher"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "habilidades sociales", studentDetail: "participación en grupo", communicationStyle: "supportive" },
            },
            {
              id: "goals",
              rule: { type: "contains_any", values: ["quiero establecer metas para el próximo trimestre.", "metas académicas"] },
              reply: "Gracias por explicarlo. Vamos a revisarlo juntos.",
              nextStepId: "review_progress",
              objectiveIds: ["greet_teacher"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "metas académicas", studentDetail: "plan de mejora", communicationStyle: "supportive" },
            }
          ],
        },
        {
          id: "review_progress",
          retryPrompt: "Pregunta por el progreso académico y en el salón.",
          responses: [
            {
              id: "review_progress_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "Bien. Continuemos.",
              nextStepId: "ask_strengths",
              objectiveIds: ["review_progress"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "ask_strengths",
          retryPrompt: "Pregunta por fortalezas y mejoras.",
          responses: [
            {
              id: "ask_strengths_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "Bien. Continuemos.",
              nextStepId: "discuss_challenges",
              objectiveIds: ["ask_strengths"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "discuss_challenges",
          retryPrompt: "Habla de los retos con ejemplos específicos.",
          responses: [
            {
              id: "discuss_challenges_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "Bien. Continuemos.",
              nextStepId: "set_goals",
              objectiveIds: ["discuss_challenges"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "set_goals",
          retryPrompt: "Establece metas realistas para la escuela y el hogar.",
          responses: [
            {
              id: "set_goals_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "Bien. Continuemos.",
              nextStepId: "confirm_plan",
              objectiveIds: ["set_goals"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "confirm_plan",
          retryPrompt: "Confirma el plan y la próxima reunión.",
          responses: [
            {
              id: "confirm_plan_response",
              rule: { type: "contains_any", values: ["entiendo", "sí", "quiero ayudar", "de acuerdo", "gracias", "podemos hacer un plan"] },
              reply: "La conversación escolar se completó correctamente.",
              completeMission: true,
              objectiveIds: ["confirm_plan"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a school conversation: Attend a Parent-Teacher Conference",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "greet_teacher",
          retryPrompt: "Greet the teacher and begin professionally.",
          responseSelection: "random_match",
          responses: [
            {
              id: "grades",
              rule: { type: "contains_any", values: ["i want to review my child's grades.", "grades"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "review_progress",
              objectiveIds: ["greet_teacher"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "grades", studentDetail: "overall performance", communicationStyle: "supportive" },
            },
            {
              id: "reading",
              rule: { type: "contains_any", values: ["i want to discuss reading level.", "reading"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "review_progress",
              objectiveIds: ["greet_teacher"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "reading", studentDetail: "below grade level", communicationStyle: "supportive" },
            },
            {
              id: "math",
              rule: { type: "contains_any", values: ["i want to discuss math.", "math"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "review_progress",
              objectiveIds: ["greet_teacher"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "math", studentDetail: "needs practice", communicationStyle: "supportive" },
            },
            {
              id: "social",
              rule: { type: "contains_any", values: ["i want to know how my child interacts with other students.", "social skills"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "review_progress",
              objectiveIds: ["greet_teacher"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "social skills", studentDetail: "group participation", communicationStyle: "supportive" },
            },
            {
              id: "goals",
              rule: { type: "contains_any", values: ["i want to set goals for the next term.", "academic goals"] },
              reply: "Thank you for explaining. Let's review it together.",
              nextStepId: "review_progress",
              objectiveIds: ["greet_teacher"],
              evidenceTags: ["school_scenario_selected"],
              memoryUpdates: { schoolTopic: "academic goals", studentDetail: "improvement plan", communicationStyle: "supportive" },
            }
          ],
        },
        {
          id: "review_progress",
          retryPrompt: "Ask about academic and classroom progress.",
          responses: [
            {
              id: "review_progress_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "Good. Let's continue.",
              nextStepId: "ask_strengths",
              objectiveIds: ["review_progress"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "ask_strengths",
          retryPrompt: "Ask about strengths and improvements.",
          responses: [
            {
              id: "ask_strengths_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "Good. Let's continue.",
              nextStepId: "discuss_challenges",
              objectiveIds: ["ask_strengths"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "discuss_challenges",
          retryPrompt: "Discuss challenges with specific examples.",
          responses: [
            {
              id: "discuss_challenges_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "Good. Let's continue.",
              nextStepId: "set_goals",
              objectiveIds: ["discuss_challenges"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "set_goals",
          retryPrompt: "Set realistic goals for school and home.",
          responses: [
            {
              id: "set_goals_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "Good. Let's continue.",
              nextStepId: "confirm_plan",
              objectiveIds: ["set_goals"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup"],
            },
          ],
        },
        {
          id: "confirm_plan",
          retryPrompt: "Confirm the plan and next conference.",
          responses: [
            {
              id: "confirm_plan_response",
              rule: { type: "contains_any", values: ["i understand", "yes", "i want to help", "okay", "thank you", "we can make a plan"] },
              reply: "The school conversation is complete.",
              completeMission: true,
              objectiveIds: ["confirm_plan"],
              evidenceTags: ["respectful_parent_language", "student_support", "clear_followup", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

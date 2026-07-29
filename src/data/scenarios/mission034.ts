import { ScenarioDefinition } from "../../services/scenario/types";

export const mission034Scenario: ScenarioDefinition = {
  missionIdPrefix: "034",
  title: "Ask a Coworker for Help",
  speaker: "coworker",
  estimatedMinutes: 9,
  xp: 340,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación de trabajo: Ask a Coworker for Help.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "ask_help",
          retryPrompt: "Pide ayuda de manera cortés.",
          responseSelection: "random_match",
          responses: [
            {
              id: "machine",
              rule: {
                type: "contains_any",
                values: ["necesito ayuda con una máquina que no está funcionando bien.", "máquina"],
              },
              reply: "Gracias por avisar. Explica el problema con claridad.",
              nextStepId: "explain_problem",
              objectiveIds: ["ask_help"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "máquina",
                followupDetail: "revisar el panel"
              },
            },
            {
              id: "computer",
              rule: {
                type: "contains_any",
                values: ["necesito ayuda con un problema en la computadora.", "computadora"],
              },
              reply: "Gracias por avisar. Explica el problema con claridad.",
              nextStepId: "explain_problem",
              objectiveIds: ["ask_help"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "computadora",
                followupDetail: "reiniciar el programa"
              },
            },
            {
              id: "customer",
              rule: {
                type: "contains_any",
                values: ["necesito ayuda para responder una pregunta de un cliente.", "cliente"],
              },
              reply: "Gracias por avisar. Explica el problema con claridad.",
              nextStepId: "explain_problem",
              objectiveIds: ["ask_help"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "cliente",
                followupDetail: "explicar la política"
              },
            },
            {
              id: "translation",
              rule: {
                type: "contains_any",
                values: ["necesito ayuda para traducir una instrucción.", "traducción"],
              },
              reply: "Gracias por avisar. Explica el problema con claridad.",
              nextStepId: "explain_problem",
              objectiveIds: ["ask_help"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "traducción",
                followupDetail: "explicar el mensaje"
              },
            },
            {
              id: "lifting",
              rule: {
                type: "contains_any",
                values: ["necesito ayuda para mover algo pesado.", "carga pesada"],
              },
              reply: "Gracias por avisar. Explica el problema con claridad.",
              nextStepId: "explain_problem",
              objectiveIds: ["ask_help"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "carga pesada",
                followupDetail: "moverlo entre dos personas"
              },
            }
          ],
        },
        {
          id: "explain_problem",
          retryPrompt: "Explica el problema con claridad.",
          responses: [
            {
              id: "explain_problem_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias. Continuemos con el próximo paso.",
              nextStepId: "clarify_task",
              objectiveIds: ["explain_problem"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "clarify_task",
          retryPrompt: "Pregunta qué paso se debe hacer primero.",
          responses: [
            {
              id: "clarify_task_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias. Continuemos con el próximo paso.",
              nextStepId: "confirm_understanding",
              objectiveIds: ["clarify_task"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "confirm_understanding",
          retryPrompt: "Repite la instrucción para confirmar que entendiste.",
          responses: [
            {
              id: "confirm_understanding_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias. Continuemos con el próximo paso.",
              nextStepId: "complete_task",
              objectiveIds: ["confirm_understanding"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "complete_task",
          retryPrompt: "Confirma que la tarea está completa.",
          responses: [
            {
              id: "complete_task_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias. Continuemos con el próximo paso.",
              nextStepId: "thank_coworker",
              objectiveIds: ["complete_task"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "thank_coworker",
          retryPrompt: "Agradece al compañero de trabajo.",
          responses: [
            {
              id: "thank_coworker_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias por comunicarte de manera profesional.",
              completeMission: true,
              objectiveIds: ["thank_coworker"],
              evidenceTags: ["professional_tone", "workplace_etiquette", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a workplace conversation: Ask a Coworker for Help.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "ask_help",
          retryPrompt: "Politely ask for help.",
          responseSelection: "random_match",
          responses: [
            {
              id: "machine",
              rule: {
                type: "contains_any",
                values: ["i need help with a machine that is not working correctly.", "machine"],
              },
              reply: "Thank you for letting me know. Explain the problem clearly.",
              nextStepId: "explain_problem",
              objectiveIds: ["ask_help"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "machine",
                followupDetail: "check the control panel"
              },
            },
            {
              id: "computer",
              rule: {
                type: "contains_any",
                values: ["i need help with a computer problem.", "computer"],
              },
              reply: "Thank you for letting me know. Explain the problem clearly.",
              nextStepId: "explain_problem",
              objectiveIds: ["ask_help"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "computer",
                followupDetail: "restart the program"
              },
            },
            {
              id: "customer",
              rule: {
                type: "contains_any",
                values: ["i need help answering a customer question.", "customer"],
              },
              reply: "Thank you for letting me know. Explain the problem clearly.",
              nextStepId: "explain_problem",
              objectiveIds: ["ask_help"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "customer",
                followupDetail: "explain the policy"
              },
            },
            {
              id: "translation",
              rule: {
                type: "contains_any",
                values: ["i need help translating an instruction.", "translation"],
              },
              reply: "Thank you for letting me know. Explain the problem clearly.",
              nextStepId: "explain_problem",
              objectiveIds: ["ask_help"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "translation",
                followupDetail: "explain the message"
              },
            },
            {
              id: "lifting",
              rule: {
                type: "contains_any",
                values: ["i need help moving something heavy.", "heavy item"],
              },
              reply: "Thank you for letting me know. Explain the problem clearly.",
              nextStepId: "explain_problem",
              objectiveIds: ["ask_help"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "heavy item",
                followupDetail: "move it with two people"
              },
            }
          ],
        },
        {
          id: "explain_problem",
          retryPrompt: "Explain the problem clearly.",
          responses: [
            {
              id: "explain_problem_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you. Let's continue with the next step.",
              nextStepId: "clarify_task",
              objectiveIds: ["explain_problem"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "clarify_task",
          retryPrompt: "Ask what step should be done first.",
          responses: [
            {
              id: "clarify_task_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you. Let's continue with the next step.",
              nextStepId: "confirm_understanding",
              objectiveIds: ["clarify_task"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "confirm_understanding",
          retryPrompt: "Repeat the instruction to confirm understanding.",
          responses: [
            {
              id: "confirm_understanding_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you. Let's continue with the next step.",
              nextStepId: "complete_task",
              objectiveIds: ["confirm_understanding"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "complete_task",
          retryPrompt: "Confirm that the task is complete.",
          responses: [
            {
              id: "complete_task_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you. Let's continue with the next step.",
              nextStepId: "thank_coworker",
              objectiveIds: ["complete_task"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "thank_coworker",
          retryPrompt: "Thank the coworker.",
          responses: [
            {
              id: "thank_coworker_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you for communicating professionally.",
              completeMission: true,
              objectiveIds: ["thank_coworker"],
              evidenceTags: ["professional_tone", "workplace_etiquette", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

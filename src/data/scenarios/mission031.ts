import { ScenarioDefinition } from "../../services/scenario/types";

export const mission031Scenario: ScenarioDefinition = {
  missionIdPrefix: "031",
  title: "Call in Sick to Work",
  speaker: "manager",
  estimatedMinutes: 9,
  xp: 310,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación de trabajo: Call in Sick to Work.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "report_absence",
          retryPrompt: "Explica por qué no puedes trabajar hoy.",
          responseSelection: "random_match",
          responses: [
            {
              id: "fever",
              rule: {
                type: "contains_any",
                values: ["tengo fiebre y no podré ir a trabajar hoy.", "fiebre"],
              },
              reply: "Gracias por avisar. Indica qué turno u horario se verá afectado.",
              nextStepId: "give_notice",
              objectiveIds: ["report_absence"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "fiebre",
                followupDetail: "mañana"
              },
            },
            {
              id: "stomach",
              rule: {
                type: "contains_any",
                values: ["tengo un problema estomacal y no podré ir a trabajar hoy.", "problema estomacal"],
              },
              reply: "Gracias por avisar. Indica qué turno u horario se verá afectado.",
              nextStepId: "give_notice",
              objectiveIds: ["report_absence"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "problema estomacal",
                followupDetail: "mañana"
              },
            },
            {
              id: "migraine",
              rule: {
                type: "contains_any",
                values: ["tengo una migraña fuerte y no podré ir a trabajar hoy.", "migraña"],
              },
              reply: "Gracias por avisar. Indica qué turno u horario se verá afectado.",
              nextStepId: "give_notice",
              objectiveIds: ["report_absence"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "migraña",
                followupDetail: "esta tarde"
              },
            },
            {
              id: "child",
              rule: {
                type: "contains_any",
                values: ["mi hijo está enfermo y necesito quedarme en casa.", "hijo enfermo"],
              },
              reply: "Gracias por avisar. Indica qué turno u horario se verá afectado.",
              nextStepId: "give_notice",
              objectiveIds: ["report_absence"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "hijo enfermo",
                followupDetail: "mañana"
              },
            },
            {
              id: "appointment",
              rule: {
                type: "contains_any",
                values: ["tengo una cita médica urgente y no podré llegar al trabajo.", "cita médica urgente"],
              },
              reply: "Gracias por avisar. Indica qué turno u horario se verá afectado.",
              nextStepId: "give_notice",
              objectiveIds: ["report_absence"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "cita médica urgente",
                followupDetail: "después de la cita"
              },
            }
          ],
        },
        {
          id: "give_notice",
          retryPrompt: "Indica qué turno u horario se verá afectado.",
          responses: [
            {
              id: "give_notice_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias. Continuemos con el próximo paso.",
              nextStepId: "ask_policy",
              objectiveIds: ["give_notice"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "ask_policy",
          retryPrompt: "Pregunta si debes usar tiempo por enfermedad o PTO.",
          responses: [
            {
              id: "ask_policy_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias. Continuemos con el próximo paso.",
              nextStepId: "estimate_return",
              objectiveIds: ["ask_policy"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "estimate_return",
          retryPrompt: "Di cuándo esperas regresar.",
          responses: [
            {
              id: "estimate_return_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias. Continuemos con el próximo paso.",
              nextStepId: "offer_update",
              objectiveIds: ["estimate_return"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "offer_update",
          retryPrompt: "Ofrece dar una actualización si algo cambia.",
          responses: [
            {
              id: "offer_update_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias. Continuemos con el próximo paso.",
              nextStepId: "close_professionally",
              objectiveIds: ["offer_update"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "close_professionally",
          retryPrompt: "Agradece al gerente y termina profesionalmente.",
          responses: [
            {
              id: "close_professionally_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias por comunicarte de manera profesional.",
              completeMission: true,
              objectiveIds: ["close_professionally"],
              evidenceTags: ["professional_tone", "workplace_etiquette", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a workplace conversation: Call in Sick to Work.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "report_absence",
          retryPrompt: "Explain why you cannot work today.",
          responseSelection: "random_match",
          responses: [
            {
              id: "fever",
              rule: {
                type: "contains_any",
                values: ["i have a fever and i will not be able to come to work today.", "a fever"],
              },
              reply: "Thank you for letting me know. State which shift or time is affected.",
              nextStepId: "give_notice",
              objectiveIds: ["report_absence"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "a fever",
                followupDetail: "tomorrow"
              },
            },
            {
              id: "stomach",
              rule: {
                type: "contains_any",
                values: ["i have a stomach illness and i will not be able to come to work today.", "a stomach illness"],
              },
              reply: "Thank you for letting me know. State which shift or time is affected.",
              nextStepId: "give_notice",
              objectiveIds: ["report_absence"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "a stomach illness",
                followupDetail: "tomorrow"
              },
            },
            {
              id: "migraine",
              rule: {
                type: "contains_any",
                values: ["i have a severe migraine and i will not be able to come to work today.", "a migraine"],
              },
              reply: "Thank you for letting me know. State which shift or time is affected.",
              nextStepId: "give_notice",
              objectiveIds: ["report_absence"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "a migraine",
                followupDetail: "this afternoon"
              },
            },
            {
              id: "child",
              rule: {
                type: "contains_any",
                values: ["my child is sick and i need to stay home.", "a sick child"],
              },
              reply: "Thank you for letting me know. State which shift or time is affected.",
              nextStepId: "give_notice",
              objectiveIds: ["report_absence"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "a sick child",
                followupDetail: "tomorrow"
              },
            },
            {
              id: "appointment",
              rule: {
                type: "contains_any",
                values: ["i have an urgent medical appointment and i cannot make it to work.", "an urgent appointment"],
              },
              reply: "Thank you for letting me know. State which shift or time is affected.",
              nextStepId: "give_notice",
              objectiveIds: ["report_absence"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "an urgent appointment",
                followupDetail: "after the appointment"
              },
            }
          ],
        },
        {
          id: "give_notice",
          retryPrompt: "State which shift or time is affected.",
          responses: [
            {
              id: "give_notice_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you. Let's continue with the next step.",
              nextStepId: "ask_policy",
              objectiveIds: ["give_notice"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "ask_policy",
          retryPrompt: "Ask whether you need to use sick time or PTO.",
          responses: [
            {
              id: "ask_policy_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you. Let's continue with the next step.",
              nextStepId: "estimate_return",
              objectiveIds: ["ask_policy"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "estimate_return",
          retryPrompt: "Say when you expect to return.",
          responses: [
            {
              id: "estimate_return_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you. Let's continue with the next step.",
              nextStepId: "offer_update",
              objectiveIds: ["estimate_return"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "offer_update",
          retryPrompt: "Offer to provide an update if anything changes.",
          responses: [
            {
              id: "offer_update_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you. Let's continue with the next step.",
              nextStepId: "close_professionally",
              objectiveIds: ["offer_update"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "close_professionally",
          retryPrompt: "Thank the manager and close professionally.",
          responses: [
            {
              id: "close_professionally_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you for communicating professionally.",
              completeMission: true,
              objectiveIds: ["close_professionally"],
              evidenceTags: ["professional_tone", "workplace_etiquette", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

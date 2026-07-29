import { ScenarioDefinition } from "../../services/scenario/types";

export const mission033Scenario: ScenarioDefinition = {
  missionIdPrefix: "033",
  title: "Explain Why You're Late",
  speaker: "supervisor",
  estimatedMinutes: 9,
  xp: 330,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación de trabajo: Explain Why You're Late.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "apologize",
          retryPrompt: "Discúlpate por llegar tarde.",
          responseSelection: "random_match",
          responses: [
            {
              id: "traffic",
              rule: {
                type: "contains_any",
                values: ["voy tarde por tráfico pesado.", "tráfico pesado"],
              },
              reply: "Gracias por avisar. Explica brevemente la razón.",
              nextStepId: "explain_reason",
              objectiveIds: ["apologize"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "tráfico pesado",
                followupDetail: "20 minutos"
              },
            },
            {
              id: "flat_tire",
              rule: {
                type: "contains_any",
                values: ["voy tarde porque tuve una llanta ponchada.", "una llanta ponchada"],
              },
              reply: "Gracias por avisar. Explica brevemente la razón.",
              nextStepId: "explain_reason",
              objectiveIds: ["apologize"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "una llanta ponchada",
                followupDetail: "30 minutos"
              },
            },
            {
              id: "bus",
              rule: {
                type: "contains_any",
                values: ["perdí el autobús y llegaré tarde.", "haber perdido el autobús"],
              },
              reply: "Gracias por avisar. Explica brevemente la razón.",
              nextStepId: "explain_reason",
              objectiveIds: ["apologize"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "haber perdido el autobús",
                followupDetail: "25 minutos"
              },
            },
            {
              id: "childcare",
              rule: {
                type: "contains_any",
                values: ["tuve un problema con el cuidado de mi hijo.", "un problema de cuidado infantil"],
              },
              reply: "Gracias por avisar. Explica brevemente la razón.",
              nextStepId: "explain_reason",
              objectiveIds: ["apologize"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "un problema de cuidado infantil",
                followupDetail: "15 minutos"
              },
            },
            {
              id: "weather",
              rule: {
                type: "contains_any",
                values: ["el clima está causando retrasos en la carretera.", "mal clima"],
              },
              reply: "Gracias por avisar. Explica brevemente la razón.",
              nextStepId: "explain_reason",
              objectiveIds: ["apologize"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "mal clima",
                followupDetail: "35 minutos"
              },
            }
          ],
        },
        {
          id: "explain_reason",
          retryPrompt: "Explica brevemente la razón.",
          responses: [
            {
              id: "explain_reason_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias. Continuemos con el próximo paso.",
              nextStepId: "give_eta",
              objectiveIds: ["explain_reason"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "give_eta",
          retryPrompt: "Da una hora estimada de llegada.",
          responses: [
            {
              id: "give_eta_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias. Continuemos con el próximo paso.",
              nextStepId: "confirm_contact",
              objectiveIds: ["give_eta"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "confirm_contact",
          retryPrompt: "Confirma que notificaste a la persona correcta.",
          responses: [
            {
              id: "confirm_contact_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias. Continuemos con el próximo paso.",
              nextStepId: "state_plan",
              objectiveIds: ["confirm_contact"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "state_plan",
          retryPrompt: "Di cómo reducirás el impacto.",
          responses: [
            {
              id: "state_plan_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "de acuerdo", "gracias", "puedo hacerlo", "confirmo", "sí"],
              },
              reply: "Gracias. Continuemos con el próximo paso.",
              nextStepId: "close_professionally",
              objectiveIds: ["state_plan"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "close_professionally",
          retryPrompt: "Agradece al supervisor y termina profesionalmente.",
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
      opening: "Practice a workplace conversation: Explain Why You're Late.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "apologize",
          retryPrompt: "Apologize for being late.",
          responseSelection: "random_match",
          responses: [
            {
              id: "traffic",
              rule: {
                type: "contains_any",
                values: ["i am running late because of heavy traffic.", "heavy traffic"],
              },
              reply: "Thank you for letting me know. Explain the reason briefly.",
              nextStepId: "explain_reason",
              objectiveIds: ["apologize"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "heavy traffic",
                followupDetail: "20 minutes"
              },
            },
            {
              id: "flat_tire",
              rule: {
                type: "contains_any",
                values: ["i am late because i had a flat tire.", "a flat tire"],
              },
              reply: "Thank you for letting me know. Explain the reason briefly.",
              nextStepId: "explain_reason",
              objectiveIds: ["apologize"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "a flat tire",
                followupDetail: "30 minutes"
              },
            },
            {
              id: "bus",
              rule: {
                type: "contains_any",
                values: ["i missed the bus and i will be late.", "a missed bus"],
              },
              reply: "Thank you for letting me know. Explain the reason briefly.",
              nextStepId: "explain_reason",
              objectiveIds: ["apologize"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "a missed bus",
                followupDetail: "25 minutes"
              },
            },
            {
              id: "childcare",
              rule: {
                type: "contains_any",
                values: ["i had an unexpected childcare problem.", "a childcare problem"],
              },
              reply: "Thank you for letting me know. Explain the reason briefly.",
              nextStepId: "explain_reason",
              objectiveIds: ["apologize"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "a childcare problem",
                followupDetail: "15 minutes"
              },
            },
            {
              id: "weather",
              rule: {
                type: "contains_any",
                values: ["bad weather is causing road delays.", "bad weather"],
              },
              reply: "Thank you for letting me know. Explain the reason briefly.",
              nextStepId: "explain_reason",
              objectiveIds: ["apologize"],
              evidenceTags: ["workplace_scenario_selected"],
              memoryUpdates: {
                situation: "bad weather",
                followupDetail: "35 minutes"
              },
            }
          ],
        },
        {
          id: "explain_reason",
          retryPrompt: "Explain the reason briefly.",
          responses: [
            {
              id: "explain_reason_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you. Let's continue with the next step.",
              nextStepId: "give_eta",
              objectiveIds: ["explain_reason"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "give_eta",
          retryPrompt: "Give an estimated arrival time.",
          responses: [
            {
              id: "give_eta_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you. Let's continue with the next step.",
              nextStepId: "confirm_contact",
              objectiveIds: ["give_eta"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "confirm_contact",
          retryPrompt: "Confirm that you notified the correct person.",
          responses: [
            {
              id: "confirm_contact_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you. Let's continue with the next step.",
              nextStepId: "state_plan",
              objectiveIds: ["confirm_contact"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "state_plan",
          retryPrompt: "Say how you will reduce the impact.",
          responses: [
            {
              id: "state_plan_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "okay", "thank you", "i can do that", "i confirm", "yes"],
              },
              reply: "Thank you. Let's continue with the next step.",
              nextStepId: "close_professionally",
              objectiveIds: ["state_plan"],
              evidenceTags: ["professional_tone", "workplace_etiquette"],
            },
          ],
        },
        {
          id: "close_professionally",
          retryPrompt: "Thank the supervisor and close professionally.",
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

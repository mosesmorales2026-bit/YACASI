import { ScenarioDefinition } from "../../services/scenario/types";

export const mission054Scenario: ScenarioDefinition = {
  missionIdPrefix: "054",
  title: "Report a Crime or Dangerous Situation",
  speaker: "police_dispatcher",
  estimatedMinutes: 10,
  xp: 540,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación de emergencia: Report a Crime or Dangerous Situation.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "report_situation",
          retryPrompt: "Reporta la situación peligrosa.",
          responseSelection: "random_match",
          responses: [
            {
              id: "breakin",
              rule: {
                type: "contains_any",
                values: ["alguien entró a mi casa.", "entrada ilegal"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "give_location",
              objectiveIds: ["report_situation"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "entrada ilegal",
                emergencyDetail: "ventana rota",
                urgencyLevel: "high"
              },
            },
            {
              id: "threat",
              rule: {
                type: "contains_any",
                values: ["una persona me está amenazando.", "amenaza"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "give_location",
              objectiveIds: ["report_situation"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "amenaza",
                emergencyDetail: "estacionamiento",
                urgencyLevel: "high"
              },
            },
            {
              id: "weapon",
              rule: {
                type: "contains_any",
                values: ["veo a una persona con un arma.", "arma visible"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "give_location",
              objectiveIds: ["report_situation"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "arma visible",
                emergencyDetail: "calle principal",
                urgencyLevel: "high"
              },
            },
            {
              id: "fight",
              rule: {
                type: "contains_any",
                values: ["hay una pelea y alguien está herido.", "pelea"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "give_location",
              objectiveIds: ["report_situation"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "pelea",
                emergencyDetail: "afuera de un negocio",
                urgencyLevel: "high"
              },
            },
            {
              id: "theft",
              rule: {
                type: "contains_any",
                values: ["acabo de ver un robo.", "robo"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "give_location",
              objectiveIds: ["report_situation"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "robo",
                emergencyDetail: "persona huyendo",
                urgencyLevel: "high"
              },
            }
          ],
        },
        {
          id: "give_location",
          retryPrompt: "Da tu ubicación y posición segura.",
          responses: [
            {
              id: "give_location_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "Bien. Continúa con calma.",
              nextStepId: "describe_person",
              objectiveIds: ["give_location"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "describe_person",
          retryPrompt: "Describe a la persona o personas involucradas.",
          responses: [
            {
              id: "describe_person_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "Bien. Continúa con calma.",
              nextStepId: "describe_direction",
              objectiveIds: ["describe_person"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "describe_direction",
          retryPrompt: "Da la dirección si alguien se fue.",
          responses: [
            {
              id: "describe_direction_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "Bien. Continúa con calma.",
              nextStepId: "avoid_contact",
              objectiveIds: ["describe_direction"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "avoid_contact",
          retryPrompt: "Confirma que evitarás la confrontación.",
          responses: [
            {
              id: "avoid_contact_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "Bien. Continúa con calma.",
              nextStepId: "confirm_response",
              objectiveIds: ["avoid_contact"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "confirm_response",
          retryPrompt: "Confirma que los oficiales están en camino.",
          responses: [
            {
              id: "confirm_response_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "La llamada de emergencia se completó correctamente.",
              completeMission: true,
              objectiveIds: ["confirm_response"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice an emergency conversation: Report a Crime or Dangerous Situation.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "report_situation",
          retryPrompt: "Report the dangerous situation.",
          responseSelection: "random_match",
          responses: [
            {
              id: "breakin",
              rule: {
                type: "contains_any",
                values: ["someone broke into my home.", "break-in"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "give_location",
              objectiveIds: ["report_situation"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "break-in",
                emergencyDetail: "broken window",
                urgencyLevel: "high"
              },
            },
            {
              id: "threat",
              rule: {
                type: "contains_any",
                values: ["a person is threatening me.", "threat"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "give_location",
              objectiveIds: ["report_situation"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "threat",
                emergencyDetail: "parking lot",
                urgencyLevel: "high"
              },
            },
            {
              id: "weapon",
              rule: {
                type: "contains_any",
                values: ["i see a person with a weapon.", "visible weapon"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "give_location",
              objectiveIds: ["report_situation"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "visible weapon",
                emergencyDetail: "main street",
                urgencyLevel: "high"
              },
            },
            {
              id: "fight",
              rule: {
                type: "contains_any",
                values: ["there is a fight and someone is injured.", "fight"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "give_location",
              objectiveIds: ["report_situation"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "fight",
                emergencyDetail: "outside a business",
                urgencyLevel: "high"
              },
            },
            {
              id: "theft",
              rule: {
                type: "contains_any",
                values: ["i just witnessed a theft.", "theft"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "give_location",
              objectiveIds: ["report_situation"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "theft",
                emergencyDetail: "person running away",
                urgencyLevel: "high"
              },
            }
          ],
        },
        {
          id: "give_location",
          retryPrompt: "Give your location and safe position.",
          responses: [
            {
              id: "give_location_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "Good. Continue calmly.",
              nextStepId: "describe_person",
              objectiveIds: ["give_location"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "describe_person",
          retryPrompt: "Describe the person or people involved.",
          responses: [
            {
              id: "describe_person_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "Good. Continue calmly.",
              nextStepId: "describe_direction",
              objectiveIds: ["describe_person"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "describe_direction",
          retryPrompt: "Give direction of travel if someone left.",
          responses: [
            {
              id: "describe_direction_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "Good. Continue calmly.",
              nextStepId: "avoid_contact",
              objectiveIds: ["describe_direction"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "avoid_contact",
          retryPrompt: "Confirm that you will avoid confrontation.",
          responses: [
            {
              id: "avoid_contact_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "Good. Continue calmly.",
              nextStepId: "confirm_response",
              objectiveIds: ["avoid_contact"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "confirm_response",
          retryPrompt: "Confirm that officers are responding.",
          responses: [
            {
              id: "confirm_response_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "The emergency call is complete.",
              completeMission: true,
              objectiveIds: ["confirm_response"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

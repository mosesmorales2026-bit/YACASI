import { ScenarioDefinition } from "../../services/scenario/types";

export const mission051Scenario: ScenarioDefinition = {
  missionIdPrefix: "051",
  title: "Call Emergency Services",
  speaker: "emergency_dispatcher",
  estimatedMinutes: 10,
  xp: 510,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación de emergencia: Call Emergency Services.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "state_emergency",
          retryPrompt: "Indica claramente la emergencia.",
          responseSelection: "random_match",
          responses: [
            {
              id: "medical",
              rule: {
                type: "contains_any",
                values: ["necesito una ambulancia. una persona se desmayó.", "emergencia médica"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "give_location",
              objectiveIds: ["state_emergency"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "emergencia médica",
                emergencyDetail: "persona inconsciente",
                urgencyLevel: "high"
              },
            },
            {
              id: "fire",
              rule: {
                type: "contains_any",
                values: ["hay un incendio en la cocina.", "incendio"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "give_location",
              objectiveIds: ["state_emergency"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "incendio",
                emergencyDetail: "humo visible",
                urgencyLevel: "high"
              },
            },
            {
              id: "crime",
              rule: {
                type: "contains_any",
                values: ["alguien está tratando de entrar a mi casa.", "intruso"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "give_location",
              objectiveIds: ["state_emergency"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "intruso",
                emergencyDetail: "puerta trasera",
                urgencyLevel: "high"
              },
            },
            {
              id: "crash",
              rule: {
                type: "contains_any",
                values: ["hubo un accidente de carro.", "accidente de carro"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "give_location",
              objectiveIds: ["state_emergency"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "accidente de carro",
                emergencyDetail: "dos vehículos",
                urgencyLevel: "high"
              },
            },
            {
              id: "unknown",
              rule: {
                type: "contains_any",
                values: ["escucho gritos y no sé qué está pasando.", "situación desconocida"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "give_location",
              objectiveIds: ["state_emergency"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "situación desconocida",
                emergencyDetail: "apartamento vecino",
                urgencyLevel: "high"
              },
            }
          ],
        },
        {
          id: "give_location",
          retryPrompt: "Da la ubicación exacta.",
          responses: [
            {
              id: "give_location_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "Bien. Continúa con calma.",
              nextStepId: "describe_people",
              objectiveIds: ["give_location"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "describe_people",
          retryPrompt: "Describe quién está involucrado y su condición.",
          responses: [
            {
              id: "describe_people_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "Bien. Continúa con calma.",
              nextStepId: "describe_danger",
              objectiveIds: ["describe_people"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "describe_danger",
          retryPrompt: "Explica cualquier peligro inmediato.",
          responses: [
            {
              id: "describe_danger_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "Bien. Continúa con calma.",
              nextStepId: "follow_instructions",
              objectiveIds: ["describe_danger"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "follow_instructions",
          retryPrompt: "Confirma que seguirás las instrucciones del operador.",
          responses: [
            {
              id: "follow_instructions_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "Bien. Continúa con calma.",
              nextStepId: "stay_connected",
              objectiveIds: ["follow_instructions"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "stay_connected",
          retryPrompt: "Permanece en la línea y confirma que la ayuda viene.",
          responses: [
            {
              id: "stay_connected_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "La llamada de emergencia se completó correctamente.",
              completeMission: true,
              objectiveIds: ["stay_connected"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice an emergency conversation: Call Emergency Services.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "state_emergency",
          retryPrompt: "State the emergency clearly.",
          responseSelection: "random_match",
          responses: [
            {
              id: "medical",
              rule: {
                type: "contains_any",
                values: ["i need an ambulance. someone passed out.", "medical emergency"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "give_location",
              objectiveIds: ["state_emergency"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "medical emergency",
                emergencyDetail: "unconscious person",
                urgencyLevel: "high"
              },
            },
            {
              id: "fire",
              rule: {
                type: "contains_any",
                values: ["there is a fire in the kitchen.", "fire"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "give_location",
              objectiveIds: ["state_emergency"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "fire",
                emergencyDetail: "visible smoke",
                urgencyLevel: "high"
              },
            },
            {
              id: "crime",
              rule: {
                type: "contains_any",
                values: ["someone is trying to enter my home.", "intruder"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "give_location",
              objectiveIds: ["state_emergency"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "intruder",
                emergencyDetail: "back door",
                urgencyLevel: "high"
              },
            },
            {
              id: "crash",
              rule: {
                type: "contains_any",
                values: ["there was a car accident.", "car accident"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "give_location",
              objectiveIds: ["state_emergency"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "car accident",
                emergencyDetail: "two vehicles",
                urgencyLevel: "high"
              },
            },
            {
              id: "unknown",
              rule: {
                type: "contains_any",
                values: ["i hear screaming and do not know what is happening.", "unknown emergency"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "give_location",
              objectiveIds: ["state_emergency"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "unknown emergency",
                emergencyDetail: "neighboring apartment",
                urgencyLevel: "high"
              },
            }
          ],
        },
        {
          id: "give_location",
          retryPrompt: "Give the exact location.",
          responses: [
            {
              id: "give_location_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "Good. Continue calmly.",
              nextStepId: "describe_people",
              objectiveIds: ["give_location"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "describe_people",
          retryPrompt: "Describe who is involved and their condition.",
          responses: [
            {
              id: "describe_people_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "Good. Continue calmly.",
              nextStepId: "describe_danger",
              objectiveIds: ["describe_people"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "describe_danger",
          retryPrompt: "Explain any immediate danger.",
          responses: [
            {
              id: "describe_danger_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "Good. Continue calmly.",
              nextStepId: "follow_instructions",
              objectiveIds: ["describe_danger"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "follow_instructions",
          retryPrompt: "Confirm that you will follow dispatcher instructions.",
          responses: [
            {
              id: "follow_instructions_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "Good. Continue calmly.",
              nextStepId: "stay_connected",
              objectiveIds: ["follow_instructions"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "stay_connected",
          retryPrompt: "Stay on the line and confirm help is coming.",
          responses: [
            {
              id: "stay_connected_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "The emergency call is complete.",
              completeMission: true,
              objectiveIds: ["stay_connected"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

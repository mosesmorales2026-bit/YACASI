import { ScenarioDefinition } from "../../services/scenario/types";

export const mission055Scenario: ScenarioDefinition = {
  missionIdPrefix: "055",
  title: "Ask for Help After an Accident",
  speaker: "emergency_responder",
  estimatedMinutes: 10,
  xp: 550,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación de emergencia: Ask for Help After an Accident.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "ask_for_help",
          retryPrompt: "Pide ayuda claramente.",
          responseSelection: "random_match",
          responses: [
            {
              id: "car",
              rule: {
                type: "contains_any",
                values: ["tuve un accidente de carro y necesito ayuda.", "accidente de carro"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "describe_accident",
              objectiveIds: ["ask_for_help"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "accidente de carro",
                emergencyDetail: "intersección",
                urgencyLevel: "high"
              },
            },
            {
              id: "fall",
              rule: {
                type: "contains_any",
                values: ["me caí y no puedo levantarme.", "caída"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "describe_accident",
              objectiveIds: ["ask_for_help"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "caída",
                emergencyDetail: "escaleras",
                urgencyLevel: "high"
              },
            },
            {
              id: "bike",
              rule: {
                type: "contains_any",
                values: ["me chocaron mientras iba en bicicleta.", "accidente de bicicleta"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "describe_accident",
              objectiveIds: ["ask_for_help"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "accidente de bicicleta",
                emergencyDetail: "carril derecho",
                urgencyLevel: "high"
              },
            },
            {
              id: "work",
              rule: {
                type: "contains_any",
                values: ["hubo un accidente en el trabajo.", "accidente laboral"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "describe_accident",
              objectiveIds: ["ask_for_help"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "accidente laboral",
                emergencyDetail: "área de producción",
                urgencyLevel: "high"
              },
            },
            {
              id: "public",
              rule: {
                type: "contains_any",
                values: ["vi a alguien caer en un lugar público.", "accidente público"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "describe_accident",
              objectiveIds: ["ask_for_help"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "accidente público",
                emergencyDetail: "entrada del edificio",
                urgencyLevel: "high"
              },
            }
          ],
        },
        {
          id: "describe_accident",
          retryPrompt: "Describe lo que pasó.",
          responses: [
            {
              id: "describe_accident_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "Bien. Continúa con calma.",
              nextStepId: "give_location",
              objectiveIds: ["describe_accident"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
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
              nextStepId: "describe_injuries",
              objectiveIds: ["give_location"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "describe_injuries",
          retryPrompt: "Describe lesiones o peligros inmediatos.",
          responses: [
            {
              id: "describe_injuries_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "Bien. Continúa con calma.",
              nextStepId: "protect_scene",
              objectiveIds: ["describe_injuries"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "protect_scene",
          retryPrompt: "Explica cómo te mantendrás seguro y protegerás el área.",
          responses: [
            {
              id: "protect_scene_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "Bien. Continúa con calma.",
              nextStepId: "confirm_arrival",
              objectiveIds: ["protect_scene"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "confirm_arrival",
          retryPrompt: "Confirma dónde deben encontrarte los rescatistas.",
          responses: [
            {
              id: "confirm_arrival_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "La llamada de emergencia se completó correctamente.",
              completeMission: true,
              objectiveIds: ["confirm_arrival"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice an emergency conversation: Ask for Help After an Accident.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "ask_for_help",
          retryPrompt: "Ask for help clearly.",
          responseSelection: "random_match",
          responses: [
            {
              id: "car",
              rule: {
                type: "contains_any",
                values: ["i was in a car accident and need help.", "car accident"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "describe_accident",
              objectiveIds: ["ask_for_help"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "car accident",
                emergencyDetail: "intersection",
                urgencyLevel: "high"
              },
            },
            {
              id: "fall",
              rule: {
                type: "contains_any",
                values: ["i fell and cannot get up.", "fall"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "describe_accident",
              objectiveIds: ["ask_for_help"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "fall",
                emergencyDetail: "stairs",
                urgencyLevel: "high"
              },
            },
            {
              id: "bike",
              rule: {
                type: "contains_any",
                values: ["i was hit while riding a bicycle.", "bicycle accident"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "describe_accident",
              objectiveIds: ["ask_for_help"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "bicycle accident",
                emergencyDetail: "right lane",
                urgencyLevel: "high"
              },
            },
            {
              id: "work",
              rule: {
                type: "contains_any",
                values: ["there was an accident at work.", "workplace accident"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "describe_accident",
              objectiveIds: ["ask_for_help"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "workplace accident",
                emergencyDetail: "production area",
                urgencyLevel: "high"
              },
            },
            {
              id: "public",
              rule: {
                type: "contains_any",
                values: ["i saw someone fall in a public place.", "public accident"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "describe_accident",
              objectiveIds: ["ask_for_help"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "public accident",
                emergencyDetail: "building entrance",
                urgencyLevel: "high"
              },
            }
          ],
        },
        {
          id: "describe_accident",
          retryPrompt: "Describe what happened.",
          responses: [
            {
              id: "describe_accident_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "Good. Continue calmly.",
              nextStepId: "give_location",
              objectiveIds: ["describe_accident"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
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
              nextStepId: "describe_injuries",
              objectiveIds: ["give_location"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "describe_injuries",
          retryPrompt: "Describe injuries or immediate hazards.",
          responses: [
            {
              id: "describe_injuries_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "Good. Continue calmly.",
              nextStepId: "protect_scene",
              objectiveIds: ["describe_injuries"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "protect_scene",
          retryPrompt: "Explain how you will stay safe and protect the area.",
          responses: [
            {
              id: "protect_scene_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "Good. Continue calmly.",
              nextStepId: "confirm_arrival",
              objectiveIds: ["protect_scene"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "confirm_arrival",
          retryPrompt: "Confirm where responders should meet you.",
          responses: [
            {
              id: "confirm_arrival_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "The emergency call is complete.",
              completeMission: true,
              objectiveIds: ["confirm_arrival"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

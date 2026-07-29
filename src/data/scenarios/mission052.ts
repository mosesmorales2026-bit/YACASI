import { ScenarioDefinition } from "../../services/scenario/types";

export const mission052Scenario: ScenarioDefinition = {
  missionIdPrefix: "052",
  title: "Report a Fire",
  speaker: "fire_dispatcher",
  estimatedMinutes: 10,
  xp: 520,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación de emergencia: Report a Fire.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "report_fire",
          retryPrompt: "Reporta el fuego o humo.",
          responseSelection: "random_match",
          responses: [
            {
              id: "kitchen",
              rule: {
                type: "contains_any",
                values: ["hay fuego en la estufa.", "fuego en la cocina"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "give_address",
              objectiveIds: ["report_fire"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "fuego en la cocina",
                emergencyDetail: "aceite encendido",
                urgencyLevel: "high"
              },
            },
            {
              id: "electrical",
              rule: {
                type: "contains_any",
                values: ["sale humo de un enchufe.", "fuego eléctrico"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "give_address",
              objectiveIds: ["report_fire"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "fuego eléctrico",
                emergencyDetail: "pared caliente",
                urgencyLevel: "high"
              },
            },
            {
              id: "apartment",
              rule: {
                type: "contains_any",
                values: ["hay humo en el pasillo del edificio.", "humo en edificio"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "give_address",
              objectiveIds: ["report_fire"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "humo en edificio",
                emergencyDetail: "segundo piso",
                urgencyLevel: "high"
              },
            },
            {
              id: "vehicle",
              rule: {
                type: "contains_any",
                values: ["un carro está en llamas.", "vehículo en llamas"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "give_address",
              objectiveIds: ["report_fire"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "vehículo en llamas",
                emergencyDetail: "estacionamiento",
                urgencyLevel: "high"
              },
            },
            {
              id: "alarm",
              rule: {
                type: "contains_any",
                values: ["la alarma de humo está sonando y huelo humo.", "alarma de humo"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "give_address",
              objectiveIds: ["report_fire"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "alarma de humo",
                emergencyDetail: "origen desconocido",
                urgencyLevel: "high"
              },
            }
          ],
        },
        {
          id: "give_address",
          retryPrompt: "Da la dirección y detalles del edificio.",
          responses: [
            {
              id: "give_address_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "Bien. Continúa con calma.",
              nextStepId: "describe_source",
              objectiveIds: ["give_address"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "describe_source",
          retryPrompt: "Describe dónde comenzó el fuego o humo.",
          responses: [
            {
              id: "describe_source_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "Bien. Continúa con calma.",
              nextStepId: "confirm_evacuation",
              objectiveIds: ["describe_source"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "confirm_evacuation",
          retryPrompt: "Confirma si las personas están evacuando.",
          responses: [
            {
              id: "confirm_evacuation_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "Bien. Continúa con calma.",
              nextStepId: "warn_hazards",
              objectiveIds: ["confirm_evacuation"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "warn_hazards",
          retryPrompt: "Menciona combustible, gas, químicos o personas atrapadas.",
          responses: [
            {
              id: "warn_hazards_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "Bien. Continúa con calma.",
              nextStepId: "confirm_safety",
              objectiveIds: ["warn_hazards"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "confirm_safety",
          retryPrompt: "Confirma que te estás moviendo a un lugar seguro.",
          responses: [
            {
              id: "confirm_safety_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "La llamada de emergencia se completó correctamente.",
              completeMission: true,
              objectiveIds: ["confirm_safety"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice an emergency conversation: Report a Fire.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "report_fire",
          retryPrompt: "Report the fire or smoke.",
          responseSelection: "random_match",
          responses: [
            {
              id: "kitchen",
              rule: {
                type: "contains_any",
                values: ["there is a fire on the stove.", "kitchen fire"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "give_address",
              objectiveIds: ["report_fire"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "kitchen fire",
                emergencyDetail: "burning oil",
                urgencyLevel: "high"
              },
            },
            {
              id: "electrical",
              rule: {
                type: "contains_any",
                values: ["smoke is coming from an outlet.", "electrical fire"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "give_address",
              objectiveIds: ["report_fire"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "electrical fire",
                emergencyDetail: "hot wall",
                urgencyLevel: "high"
              },
            },
            {
              id: "apartment",
              rule: {
                type: "contains_any",
                values: ["there is smoke in the building hallway.", "building smoke"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "give_address",
              objectiveIds: ["report_fire"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "building smoke",
                emergencyDetail: "second floor",
                urgencyLevel: "high"
              },
            },
            {
              id: "vehicle",
              rule: {
                type: "contains_any",
                values: ["a car is on fire.", "vehicle fire"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "give_address",
              objectiveIds: ["report_fire"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "vehicle fire",
                emergencyDetail: "parking lot",
                urgencyLevel: "high"
              },
            },
            {
              id: "alarm",
              rule: {
                type: "contains_any",
                values: ["the smoke alarm is going off and i smell smoke.", "smoke alarm"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "give_address",
              objectiveIds: ["report_fire"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "smoke alarm",
                emergencyDetail: "unknown source",
                urgencyLevel: "high"
              },
            }
          ],
        },
        {
          id: "give_address",
          retryPrompt: "Give the address and building details.",
          responses: [
            {
              id: "give_address_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "Good. Continue calmly.",
              nextStepId: "describe_source",
              objectiveIds: ["give_address"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "describe_source",
          retryPrompt: "Describe where the fire or smoke started.",
          responses: [
            {
              id: "describe_source_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "Good. Continue calmly.",
              nextStepId: "confirm_evacuation",
              objectiveIds: ["describe_source"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "confirm_evacuation",
          retryPrompt: "Confirm whether people are evacuating.",
          responses: [
            {
              id: "confirm_evacuation_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "Good. Continue calmly.",
              nextStepId: "warn_hazards",
              objectiveIds: ["confirm_evacuation"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "warn_hazards",
          retryPrompt: "Mention fuel, gas, chemicals, or trapped people.",
          responses: [
            {
              id: "warn_hazards_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "Good. Continue calmly.",
              nextStepId: "confirm_safety",
              objectiveIds: ["warn_hazards"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "confirm_safety",
          retryPrompt: "Confirm you are moving to a safe location.",
          responses: [
            {
              id: "confirm_safety_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "The emergency call is complete.",
              completeMission: true,
              objectiveIds: ["confirm_safety"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

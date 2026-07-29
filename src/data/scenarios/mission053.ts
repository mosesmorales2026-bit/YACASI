import { ScenarioDefinition } from "../../services/scenario/types";

export const mission053Scenario: ScenarioDefinition = {
  missionIdPrefix: "053",
  title: "Handle a Medical Emergency",
  speaker: "medical_dispatcher",
  estimatedMinutes: 10,
  xp: 530,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación de emergencia: Handle a Medical Emergency.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "describe_condition",
          retryPrompt: "Describe la condición de la persona.",
          responseSelection: "random_match",
          responses: [
            {
              id: "fainting",
              rule: {
                type: "contains_any",
                values: ["una persona se desmayó y no responde.", "desmayo"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "give_age_status",
              objectiveIds: ["describe_condition"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "desmayo",
                emergencyDetail: "no responde",
                urgencyLevel: "high"
              },
            },
            {
              id: "seizure",
              rule: {
                type: "contains_any",
                values: ["una persona está teniendo convulsiones.", "convulsiones"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "give_age_status",
              objectiveIds: ["describe_condition"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "convulsiones",
                emergencyDetail: "movimientos fuertes",
                urgencyLevel: "high"
              },
            },
            {
              id: "breathing",
              rule: {
                type: "contains_any",
                values: ["una persona tiene dificultad para respirar.", "problema respiratorio"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "give_age_status",
              objectiveIds: ["describe_condition"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "problema respiratorio",
                emergencyDetail: "respira muy lento",
                urgencyLevel: "high"
              },
            },
            {
              id: "bleeding",
              rule: {
                type: "contains_any",
                values: ["una persona está sangrando mucho.", "sangrado severo"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "give_age_status",
              objectiveIds: ["describe_condition"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "sangrado severo",
                emergencyDetail: "brazo cortado",
                urgencyLevel: "high"
              },
            },
            {
              id: "chest",
              rule: {
                type: "contains_any",
                values: ["una persona tiene dolor fuerte en el pecho.", "dolor de pecho"],
              },
              reply: "Entiendo. Mantén la calma y dame los detalles.",
              nextStepId: "give_age_status",
              objectiveIds: ["describe_condition"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "dolor de pecho",
                emergencyDetail: "sudoración",
                urgencyLevel: "high"
              },
            }
          ],
        },
        {
          id: "give_age_status",
          retryPrompt: "Da la edad aproximada y si responde.",
          responses: [
            {
              id: "give_age_status_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "Bien. Continúa con calma.",
              nextStepId: "confirm_breathing",
              objectiveIds: ["give_age_status"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "confirm_breathing",
          retryPrompt: "Confirma si la persona está respirando.",
          responses: [
            {
              id: "confirm_breathing_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "Bien. Continúa con calma.",
              nextStepId: "describe_changes",
              objectiveIds: ["confirm_breathing"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "describe_changes",
          retryPrompt: "Describe cualquier cambio o síntoma.",
          responses: [
            {
              id: "describe_changes_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "Bien. Continúa con calma.",
              nextStepId: "follow_first_aid",
              objectiveIds: ["describe_changes"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "follow_first_aid",
          retryPrompt: "Confirma que seguirás las instrucciones de primeros auxilios.",
          responses: [
            {
              id: "follow_first_aid_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "Bien. Continúa con calma.",
              nextStepId: "meet_responders",
              objectiveIds: ["follow_first_aid"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "meet_responders",
          retryPrompt: "Confirma que alguien recibirá a los rescatistas.",
          responses: [
            {
              id: "meet_responders_response",
              rule: {
                type: "contains_any",
                values: ["entiendo", "sí", "confirmo", "estoy seguro", "seguiré las instrucciones", "la ayuda viene"],
              },
              reply: "La llamada de emergencia se completó correctamente.",
              completeMission: true,
              objectiveIds: ["meet_responders"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice an emergency conversation: Handle a Medical Emergency.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "describe_condition",
          retryPrompt: "Describe the person's condition.",
          responseSelection: "random_match",
          responses: [
            {
              id: "fainting",
              rule: {
                type: "contains_any",
                values: ["a person passed out and is not responding.", "fainting"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "give_age_status",
              objectiveIds: ["describe_condition"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "fainting",
                emergencyDetail: "unresponsive",
                urgencyLevel: "high"
              },
            },
            {
              id: "seizure",
              rule: {
                type: "contains_any",
                values: ["a person is having a seizure.", "seizure"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "give_age_status",
              objectiveIds: ["describe_condition"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "seizure",
                emergencyDetail: "strong movements",
                urgencyLevel: "high"
              },
            },
            {
              id: "breathing",
              rule: {
                type: "contains_any",
                values: ["a person is having trouble breathing.", "breathing problem"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "give_age_status",
              objectiveIds: ["describe_condition"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "breathing problem",
                emergencyDetail: "very slow breathing",
                urgencyLevel: "high"
              },
            },
            {
              id: "bleeding",
              rule: {
                type: "contains_any",
                values: ["a person is bleeding heavily.", "severe bleeding"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "give_age_status",
              objectiveIds: ["describe_condition"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "severe bleeding",
                emergencyDetail: "cut arm",
                urgencyLevel: "high"
              },
            },
            {
              id: "chest",
              rule: {
                type: "contains_any",
                values: ["a person has severe chest pain.", "chest pain"],
              },
              reply: "I understand. Stay calm and give me the details.",
              nextStepId: "give_age_status",
              objectiveIds: ["describe_condition"],
              evidenceTags: ["emergency_scenario_selected"],
              memoryUpdates: {
                emergencyType: "chest pain",
                emergencyDetail: "sweating",
                urgencyLevel: "high"
              },
            }
          ],
        },
        {
          id: "give_age_status",
          retryPrompt: "Give approximate age and responsiveness.",
          responses: [
            {
              id: "give_age_status_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "Good. Continue calmly.",
              nextStepId: "confirm_breathing",
              objectiveIds: ["give_age_status"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "confirm_breathing",
          retryPrompt: "Confirm whether the person is breathing.",
          responses: [
            {
              id: "confirm_breathing_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "Good. Continue calmly.",
              nextStepId: "describe_changes",
              objectiveIds: ["confirm_breathing"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "describe_changes",
          retryPrompt: "Describe any changes or symptoms.",
          responses: [
            {
              id: "describe_changes_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "Good. Continue calmly.",
              nextStepId: "follow_first_aid",
              objectiveIds: ["describe_changes"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "follow_first_aid",
          retryPrompt: "Confirm that you will follow first-aid instructions.",
          responses: [
            {
              id: "follow_first_aid_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "Good. Continue calmly.",
              nextStepId: "meet_responders",
              objectiveIds: ["follow_first_aid"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness"],
            },
          ],
        },
        {
          id: "meet_responders",
          retryPrompt: "Confirm someone will meet emergency responders.",
          responses: [
            {
              id: "meet_responders_response",
              rule: {
                type: "contains_any",
                values: ["i understand", "yes", "i confirm", "i am safe", "i will follow instructions", "help is coming"],
              },
              reply: "The emergency call is complete.",
              completeMission: true,
              objectiveIds: ["meet_responders"],
              evidenceTags: ["clear_emergency_language", "calm_response", "safety_awareness", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

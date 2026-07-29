import { ScenarioDefinition } from "../../services/scenario/types";

export const mission029Scenario: ScenarioDefinition = {
  missionIdPrefix: "029",
  title: "Ask About Medicine Instructions",
  speaker: "pharmacist",
  estimatedMinutes: 9,
  xp: 290,
  objectiveCount: 6,
  variants: {
    es: {
      opening:
        "Tienes un medicamento nuevo. Haz preguntas al farmacéutico para entender cómo tomarlo correctamente.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "ask_dosage",
          retryPrompt:
            "Pregunta cuánto medicamento debes tomar.",
          responseSelection: "random_match",
          responses: [
            {
              id: "amoxicillin_profile",
              rule: {
                type: "contains_any",
                values: [
                  "cuánto debo tomar",
                  "cuanto debo tomar",
                  "cuál es la dosis",
                  "cual es la dosis",
                  "cuántas cápsulas debo tomar",
                  "cuantas capsulas debo tomar"
                ],
              },
              reply:
                "Tome una cápsula de amoxicilina de 500 mg cada ocho horas.",
              nextStepId: "ask_timing",
              objectiveIds: ["ask_dosage"],
              evidenceTags: ["dosage_question"],
              memoryUpdates: {
                medicationName: "amoxicilina",
                dose: "una cápsula de 500 mg",
                frequency: "cada ocho horas",
                foodInstruction: "con o sin comida",
                missedDoseInstruction: "tómela cuando lo recuerde, salvo que falte poco para la próxima dosis",
                storageInstruction: "a temperatura ambiente y lejos de la humedad"
              },
            },
            {
              id: "ibuprofen_profile",
              rule: {
                type: "contains_any",
                values: [
                  "cómo tomo el ibuprofeno",
                  "como tomo el ibuprofeno",
                  "cuál es la dosis del ibuprofeno",
                  "cual es la dosis del ibuprofeno"
                ],
              },
              reply:
                "Tome una tableta de ibuprofeno de 600 mg cada seis a ocho horas, según sea necesario.",
              nextStepId: "ask_timing",
              objectiveIds: ["ask_dosage"],
              evidenceTags: ["dosage_question"],
              memoryUpdates: {
                medicationName: "ibuprofeno",
                dose: "una tableta de 600 mg",
                frequency: "cada seis a ocho horas, según sea necesario",
                foodInstruction: "con comida para reducir la irritación estomacal",
                missedDoseInstruction: "sáltela si ya no necesita el medicamento; no duplique la dosis",
                storageInstruction: "a temperatura ambiente y en un lugar seco"
              },
            },
            {
              id: "loratadine_profile",
              rule: {
                type: "contains_any",
                values: [
                  "cómo tomo la loratadina",
                  "como tomo la loratadina",
                  "cuál es la dosis de loratadina",
                  "cual es la dosis de loratadina"
                ],
              },
              reply:
                "Tome una tableta de loratadina de 10 mg una vez al día.",
              nextStepId: "ask_timing",
              objectiveIds: ["ask_dosage"],
              evidenceTags: ["dosage_question"],
              memoryUpdates: {
                medicationName: "loratadina",
                dose: "una tableta de 10 mg",
                frequency: "una vez al día",
                foodInstruction: "con o sin comida",
                missedDoseInstruction: "tómela cuando lo recuerde, pero no tome dos dosis juntas",
                storageInstruction: "a temperatura ambiente y lejos del calor"
              },
            },
          ],
        },
        {
          id: "ask_timing",
          retryPrompt:
            "Pregunta cuándo debes tomar el medicamento.",
          responses: [
            {
              id: "timing_question",
              rule: {
                type: "contains_any",
                values: [
                  "cuándo debo tomarlo",
                  "cuando debo tomarlo",
                  "a qué hora debo tomarlo",
                  "a que hora debo tomarlo",
                  "cada cuánto debo tomarlo",
                  "cada cuanto debo tomarlo"
                ],
              },
              reply:
                "Debe tomar {{dose}} {{frequency}}. Trate de tomarlo a la misma hora cada día cuando corresponda.",
              nextStepId: "ask_food",
              objectiveIds: ["ask_timing"],
              evidenceTags: ["timing_question", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "ask_food",
          retryPrompt:
            "Pregunta si debes tomarlo con comida.",
          responses: [
            {
              id: "food_question",
              rule: {
                type: "contains_any",
                values: [
                  "debo tomarlo con comida",
                  "puedo tomarlo sin comer",
                  "lo tomo antes o después de comer",
                  "lo tomo antes o despues de comer"
                ],
              },
              reply:
                "Debe tomar {{medicationName}} {{foodInstruction}}.",
              nextStepId: "ask_missed_dose",
              objectiveIds: ["ask_food"],
              evidenceTags: ["food_instruction_question", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "ask_missed_dose",
          retryPrompt:
            "Pregunta qué hacer si olvidas una dosis.",
          responses: [
            {
              id: "missed_dose_question",
              rule: {
                type: "contains_any",
                values: [
                  "qué hago si olvido una dosis",
                  "que hago si olvido una dosis",
                  "qué pasa si se me olvida",
                  "que pasa si se me olvida",
                  "debo tomar dos dosis"
                ],
              },
              reply:
                "Si olvida una dosis, {{missedDoseInstruction}}.",
              nextStepId: "ask_side_effects",
              objectiveIds: ["ask_missed_dose"],
              evidenceTags: ["missed_dose_question", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "ask_side_effects",
          retryPrompt:
            "Pregunta sobre efectos secundarios comunes.",
          responses: [
            {
              id: "side_effect_question",
              rule: {
                type: "contains_any",
                values: [
                  "cuáles son los efectos secundarios",
                  "cuales son los efectos secundarios",
                  "qué efectos puede causar",
                  "que efectos puede causar",
                  "qué debo vigilar",
                  "que debo vigilar"
                ],
              },
              reply:
                "Le explicaré los efectos secundarios comunes y las señales de alarma que aparecen en la hoja informativa.",
              nextStepId: "ask_storage",
              objectiveIds: ["ask_side_effects"],
              evidenceTags: ["side_effect_question"],
            },
          ],
        },
        {
          id: "ask_storage",
          retryPrompt:
            "Pregunta cómo guardar el medicamento.",
          responses: [
            {
              id: "storage_question",
              rule: {
                type: "contains_any",
                values: [
                  "cómo debo guardarlo",
                  "como debo guardarlo",
                  "necesita refrigeración",
                  "necesita refrigeracion",
                  "dónde lo guardo",
                  "donde lo guardo"
                ],
              },
              reply:
                "Guarde {{medicationName}} {{storageInstruction}}.",
              nextStepId: "confirm_understanding",
              objectiveIds: ["ask_storage"],
              evidenceTags: ["storage_question", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "confirm_understanding",
          retryPrompt:
            "Resume las instrucciones y confirma que entendiste.",
          responses: [
            {
              id: "complete_instruction_review",
              rule: {
                type: "contains_any",
                values: [
                  "entiendo las instrucciones",
                  "tomaré la dosis indicada",
                  "tomare la dosis indicada",
                  "seguiré las instrucciones",
                  "seguire las instrucciones",
                  "gracias por explicarlo"
                ],
              },
              reply:
                "Perfecto. Recuerde: {{dose}}, {{frequency}}. Siga la etiqueta y llame a la farmacia si tiene preguntas.",
              completeMission: true,
              objectiveIds: ["confirm_understanding"],
              evidenceTags: ["instructions_understood", "polite_closing", "conversation_memory_used"],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "You have a new medicine. Ask the pharmacist questions so you understand how to take it correctly.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "ask_dosage",
          retryPrompt:
            "Ask how much medicine you should take.",
          responseSelection: "random_match",
          responses: [
            {
              id: "amoxicillin_profile",
              rule: {
                type: "contains_any",
                values: [
                  "how much should i take",
                  "what is the dose",
                  "how many capsules should i take"
                ],
              },
              reply:
                "Take one 500 mg amoxicillin capsule every eight hours.",
              nextStepId: "ask_timing",
              objectiveIds: ["ask_dosage"],
              evidenceTags: ["dosage_question"],
              memoryUpdates: {
                medicationName: "amoxicillin",
                dose: "one 500 mg capsule",
                frequency: "every eight hours",
                foodInstruction: "with or without food",
                missedDoseInstruction: "take it when you remember unless it is almost time for the next dose",
                storageInstruction: "at room temperature and away from moisture"
              },
            },
            {
              id: "ibuprofen_profile",
              rule: {
                type: "contains_any",
                values: [
                  "how do i take the ibuprofen",
                  "what is the ibuprofen dose"
                ],
              },
              reply:
                "Take one 600 mg ibuprofen tablet every six to eight hours as needed.",
              nextStepId: "ask_timing",
              objectiveIds: ["ask_dosage"],
              evidenceTags: ["dosage_question"],
              memoryUpdates: {
                medicationName: "ibuprofen",
                dose: "one 600 mg tablet",
                frequency: "every six to eight hours as needed",
                foodInstruction: "with food to reduce stomach irritation",
                missedDoseInstruction: "skip it if you no longer need the medicine; do not double the dose",
                storageInstruction: "at room temperature in a dry place"
              },
            },
            {
              id: "loratadine_profile",
              rule: {
                type: "contains_any",
                values: [
                  "how do i take loratadine",
                  "what is the loratadine dose"
                ],
              },
              reply:
                "Take one 10 mg loratadine tablet once a day.",
              nextStepId: "ask_timing",
              objectiveIds: ["ask_dosage"],
              evidenceTags: ["dosage_question"],
              memoryUpdates: {
                medicationName: "loratadine",
                dose: "one 10 mg tablet",
                frequency: "once a day",
                foodInstruction: "with or without food",
                missedDoseInstruction: "take it when you remember, but do not take two doses together",
                storageInstruction: "at room temperature and away from heat"
              },
            },
          ],
        },
        {
          id: "ask_timing",
          retryPrompt:
            "Ask when you should take the medicine.",
          responses: [
            {
              id: "timing_question",
              rule: {
                type: "contains_any",
                values: [
                  "when should i take it",
                  "what time should i take it",
                  "how often should i take it"
                ],
              },
              reply:
                "Take {{dose}} {{frequency}}. Try to take it at the same time each day when applicable.",
              nextStepId: "ask_food",
              objectiveIds: ["ask_timing"],
              evidenceTags: ["timing_question", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "ask_food",
          retryPrompt:
            "Ask whether you should take it with food.",
          responses: [
            {
              id: "food_question",
              rule: {
                type: "contains_any",
                values: [
                  "should i take it with food",
                  "can i take it without eating",
                  "do i take it before or after food"
                ],
              },
              reply:
                "Take {{medicationName}} {{foodInstruction}}.",
              nextStepId: "ask_missed_dose",
              objectiveIds: ["ask_food"],
              evidenceTags: ["food_instruction_question", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "ask_missed_dose",
          retryPrompt:
            "Ask what to do if you miss a dose.",
          responses: [
            {
              id: "missed_dose_question",
              rule: {
                type: "contains_any",
                values: [
                  "what should i do if i miss a dose",
                  "what if i forget a dose",
                  "should i take two doses"
                ],
              },
              reply:
                "If you miss a dose, {{missedDoseInstruction}}.",
              nextStepId: "ask_side_effects",
              objectiveIds: ["ask_missed_dose"],
              evidenceTags: ["missed_dose_question", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "ask_side_effects",
          retryPrompt:
            "Ask about common side effects.",
          responses: [
            {
              id: "side_effect_question",
              rule: {
                type: "contains_any",
                values: [
                  "what are the side effects",
                  "what side effects can it cause",
                  "what should i watch for"
                ],
              },
              reply:
                "I'll explain the common side effects and warning signs listed on the information sheet.",
              nextStepId: "ask_storage",
              objectiveIds: ["ask_side_effects"],
              evidenceTags: ["side_effect_question"],
            },
          ],
        },
        {
          id: "ask_storage",
          retryPrompt:
            "Ask how to store the medicine.",
          responses: [
            {
              id: "storage_question",
              rule: {
                type: "contains_any",
                values: [
                  "how should i store it",
                  "does it need refrigeration",
                  "where should i keep it"
                ],
              },
              reply:
                "Store {{medicationName}} {{storageInstruction}}.",
              nextStepId: "confirm_understanding",
              objectiveIds: ["ask_storage"],
              evidenceTags: ["storage_question", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "confirm_understanding",
          retryPrompt:
            "Summarize the instructions and confirm that you understand.",
          responses: [
            {
              id: "complete_instruction_review",
              rule: {
                type: "contains_any",
                values: [
                  "i understand the instructions",
                  "i'll take the prescribed dose",
                  "ill take the prescribed dose",
                  "i'll follow the instructions",
                  "ill follow the instructions",
                  "thank you for explaining"
                ],
              },
              reply:
                "Perfect. Remember: {{dose}}, {{frequency}}. Follow the label and call the pharmacy if you have questions.",
              completeMission: true,
              objectiveIds: ["confirm_understanding"],
              evidenceTags: ["instructions_understood", "polite_closing", "conversation_memory_used"],
            },
          ],
        },
      ],
    },
  },
};

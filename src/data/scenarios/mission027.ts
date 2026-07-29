import { ScenarioDefinition } from "../../services/scenario/types";

export const mission027Scenario: ScenarioDefinition = {
  missionIdPrefix: "027",
  title: "Describe Your Symptoms",
  speaker: "doctor",
  estimatedMinutes: 9,
  xp: 270,
  objectiveCount: 6,
  variants: {
    es: {
      opening:
        "Estás en una consulta médica. Describe tus síntomas, cuánto tiempo los has tenido y qué tan fuertes son.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "describe_main_symptom",
          retryPrompt:
            "Describe tu síntoma principal.",
          responseSelection: "random_match",
          responses: [
            {
              id: "headache",
              rule: {
                type: "contains_any",
                values: [
                  "tengo dolor de cabeza",
                  "me duele la cabeza",
                  "tengo una migraña",
                  "tengo dolor fuerte en la cabeza"
                ],
              },
              reply:
                "Entiendo. ¿Desde cuándo tiene el dolor de cabeza?",
              nextStepId: "state_duration",
              objectiveIds: ["describe_main_symptom"],
              evidenceTags: ["main_symptom", "headache"],
              memoryUpdates: {
                mainSymptom: "dolor de cabeza",
                associatedQuestion: "¿Tiene sensibilidad a la luz o náuseas?"
              },
            },
            {
              id: "stomach_pain",
              rule: {
                type: "contains_any",
                values: [
                  "tengo dolor de estómago",
                  "tengo dolor de estomago",
                  "me duele el abdomen",
                  "tengo dolor abdominal"
                ],
              },
              reply:
                "Entiendo. ¿Desde cuándo tiene el dolor de estómago?",
              nextStepId: "state_duration",
              objectiveIds: ["describe_main_symptom"],
              evidenceTags: ["main_symptom", "stomach_pain"],
              memoryUpdates: {
                mainSymptom: "dolor de estómago",
                associatedQuestion: "¿Tiene náuseas, vómitos o diarrea?"
              },
            },
            {
              id: "sore_throat",
              rule: {
                type: "contains_any",
                values: [
                  "me duele la garganta",
                  "tengo dolor de garganta",
                  "me arde la garganta",
                  "tengo la garganta irritada"
                ],
              },
              reply:
                "Entiendo. ¿Desde cuándo le duele la garganta?",
              nextStepId: "state_duration",
              objectiveIds: ["describe_main_symptom"],
              evidenceTags: ["main_symptom", "sore_throat"],
              memoryUpdates: {
                mainSymptom: "dolor de garganta",
                associatedQuestion: "¿Tiene fiebre, tos o dificultad para tragar?"
              },
            },
          ],
        },
        {
          id: "state_duration",
          retryPrompt:
            "Explica cuánto tiempo has tenido el síntoma.",
          responses: [
            {
              id: "one_day",
              rule: {
                type: "contains_any",
                values: [
                  "desde ayer",
                  "desde hace un día",
                  "desde hace un dia",
                  "empezó ayer",
                  "empezo ayer"
                ],
              },
              reply:
                "Gracias. Entonces empezó hace un día. En una escala del 1 al 10, ¿qué tan fuerte es?",
              nextStepId: "state_severity",
              objectiveIds: ["state_duration"],
              evidenceTags: ["symptom_duration"],
              memoryUpdates: { duration: "un día" },
            },
            {
              id: "three_days",
              rule: {
                type: "contains_any",
                values: [
                  "desde hace tres días",
                  "desde hace tres dias",
                  "por tres días",
                  "por tres dias",
                  "empezó hace tres días",
                  "empezo hace tres dias"
                ],
              },
              reply:
                "Gracias. Entonces lo ha tenido por tres días. En una escala del 1 al 10, ¿qué tan fuerte es?",
              nextStepId: "state_severity",
              objectiveIds: ["state_duration"],
              evidenceTags: ["symptom_duration"],
              memoryUpdates: { duration: "tres días" },
            },
            {
              id: "one_week",
              rule: {
                type: "contains_any",
                values: [
                  "desde hace una semana",
                  "por una semana",
                  "empezó hace una semana",
                  "empezo hace una semana"
                ],
              },
              reply:
                "Gracias. Entonces lo ha tenido por una semana. En una escala del 1 al 10, ¿qué tan fuerte es?",
              nextStepId: "state_severity",
              objectiveIds: ["state_duration"],
              evidenceTags: ["symptom_duration"],
              memoryUpdates: { duration: "una semana" },
            },
          ],
        },
        {
          id: "state_severity",
          retryPrompt:
            "Indica la intensidad del 1 al 10.",
          responses: [
            {
              id: "mild",
              rule: {
                type: "contains_any",
                values: [
                  "es un tres",
                  "diría tres",
                  "diria tres",
                  "tres de diez",
                  "es leve"
                ],
              },
              reply:
                "Entiendo. Lo describiré como leve. {{associatedQuestion}}",
              nextStepId: "associated_symptoms",
              objectiveIds: ["state_severity"],
              evidenceTags: ["severity_reported", "mild"],
              memoryUpdates: { severity: "3 de 10" },
            },
            {
              id: "moderate",
              rule: {
                type: "contains_any",
                values: [
                  "es un seis",
                  "diría seis",
                  "diria seis",
                  "seis de diez",
                  "es moderado"
                ],
              },
              reply:
                "Entiendo. Lo describiré como moderado. {{associatedQuestion}}",
              nextStepId: "associated_symptoms",
              objectiveIds: ["state_severity"],
              evidenceTags: ["severity_reported", "moderate"],
              memoryUpdates: { severity: "6 de 10" },
            },
            {
              id: "severe",
              rule: {
                type: "contains_any",
                values: [
                  "es un nueve",
                  "diría nueve",
                  "diria nueve",
                  "nueve de diez",
                  "es muy fuerte"
                ],
              },
              reply:
                "Entiendo. Lo describiré como fuerte. {{associatedQuestion}}",
              nextStepId: "associated_symptoms",
              objectiveIds: ["state_severity"],
              evidenceTags: ["severity_reported", "severe"],
              memoryUpdates: { severity: "9 de 10" },
            },
          ],
        },
        {
          id: "associated_symptoms",
          retryPrompt:
            "Indica si tienes otros síntomas.",
          responses: [
            {
              id: "has_associated_symptoms",
              rule: {
                type: "contains_any",
                values: [
                  "sí, también tengo náuseas",
                  "si, tambien tengo nauseas",
                  "también tengo fiebre",
                  "tambien tengo fiebre",
                  "también tengo tos",
                  "tambien tengo tos",
                  "también tengo diarrea",
                  "tambien tengo diarrea",
                  "me molesta la luz"
                ],
              },
              reply:
                "Gracias. Anotaré ese síntoma adicional. ¿Ha tomado algún medicamento para esto?",
              nextStepId: "medication_history",
              objectiveIds: ["associated_symptoms"],
              evidenceTags: ["associated_symptom_present"],
              memoryUpdates: { associatedSymptoms: "sí" },
            },
            {
              id: "no_associated_symptoms",
              rule: {
                type: "contains_any",
                values: [
                  "no, no tengo otros síntomas",
                  "no, no tengo otros sintomas",
                  "no tengo nada más",
                  "no tengo nada mas",
                  "solo tengo ese síntoma",
                  "solo tengo ese sintoma"
                ],
              },
              reply:
                "Entendido. ¿Ha tomado algún medicamento para esto?",
              nextStepId: "medication_history",
              objectiveIds: ["associated_symptoms"],
              evidenceTags: ["no_associated_symptoms"],
              memoryUpdates: { associatedSymptoms: "no" },
            },
          ],
        },
        {
          id: "medication_history",
          retryPrompt:
            "Di si has tomado algún medicamento.",
          responses: [
            {
              id: "took_medication",
              rule: {
                type: "contains_any",
                values: [
                  "sí, tomé ibuprofeno",
                  "si, tome ibuprofeno",
                  "tomé acetaminofén",
                  "tome acetaminofen",
                  "tomé medicina",
                  "tome medicina"
                ],
              },
              reply:
                "Gracias. ¿Le ayudó el medicamento?",
              nextStepId: "medication_effect",
              objectiveIds: ["medication_history"],
              evidenceTags: ["medication_taken"],
              memoryUpdates: { medicationTaken: "sí" },
            },
            {
              id: "no_medication",
              rule: {
                type: "contains_any",
                values: [
                  "no he tomado nada",
                  "no tomé medicina",
                  "no tome medicina",
                  "todavía no he tomado nada",
                  "todavia no he tomado nada"
                ],
              },
              reply:
                "Entendido. Gracias por la información.",
              nextStepId: "care_plan",
              objectiveIds: ["medication_history"],
              evidenceTags: ["no_medication_taken"],
              memoryUpdates: { medicationTaken: "no" },
            },
          ],
        },
        {
          id: "medication_effect",
          retryPrompt:
            "Explica si el medicamento ayudó.",
          responses: [
            {
              id: "helped",
              rule: {
                type: "contains_any",
                values: [
                  "sí, ayudó un poco",
                  "si, ayudo un poco",
                  "me sentí mejor",
                  "me senti mejor",
                  "redujo el dolor"
                ],
              },
              reply:
                "Bien. Anotaré que ayudó parcialmente.",
              nextStepId: "care_plan",
              objectiveIds: ["medication_effect"],
              evidenceTags: ["medication_helped"],
            },
            {
              id: "did_not_help",
              rule: {
                type: "contains_any",
                values: [
                  "no ayudó",
                  "no ayudo",
                  "no me hizo efecto",
                  "sigo igual",
                  "el dolor continúa",
                  "el dolor continua"
                ],
              },
              reply:
                "Entiendo. Anotaré que el medicamento no alivió el síntoma.",
              nextStepId: "care_plan",
              objectiveIds: ["medication_effect"],
              evidenceTags: ["medication_not_effective"],
            },
          ],
        },
        {
          id: "care_plan",
          retryPrompt:
            "Confirma que entendiste el siguiente paso.",
          responses: [
            {
              id: "complete_symptom_report",
              rule: {
                type: "contains_any",
                values: [
                  "entiendo",
                  "de acuerdo",
                  "seguiré las instrucciones",
                  "seguire las instrucciones",
                  "gracias, doctor",
                  "gracias, doctora"
                ],
              },
              reply:
                "Gracias. Registré {{mainSymptom}} por {{duration}}, con intensidad de {{severity}}. El médico continuará con la evaluación.",
              completeMission: true,
              objectiveIds: ["care_plan"],
              evidenceTags: ["symptom_summary", "conversation_memory_used", "symptom_report_complete"],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "You are at a medical visit. Describe your symptoms, how long you have had them, and how severe they are.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "describe_main_symptom",
          retryPrompt:
            "Describe your main symptom.",
          responseSelection: "random_match",
          responses: [
            {
              id: "headache",
              rule: {
                type: "contains_any",
                values: [
                  "i have a headache",
                  "my head hurts",
                  "i have a migraine",
                  "i have severe head pain"
                ],
              },
              reply:
                "I understand. How long have you had the headache?",
              nextStepId: "state_duration",
              objectiveIds: ["describe_main_symptom"],
              evidenceTags: ["main_symptom", "headache"],
              memoryUpdates: {
                mainSymptom: "headache",
                associatedQuestion: "Do you have sensitivity to light or nausea?"
              },
            },
            {
              id: "stomach_pain",
              rule: {
                type: "contains_any",
                values: [
                  "i have a stomachache",
                  "my stomach hurts",
                  "i have abdominal pain",
                  "i have stomach pain"
                ],
              },
              reply:
                "I understand. How long have you had the stomach pain?",
              nextStepId: "state_duration",
              objectiveIds: ["describe_main_symptom"],
              evidenceTags: ["main_symptom", "stomach_pain"],
              memoryUpdates: {
                mainSymptom: "stomach pain",
                associatedQuestion: "Do you have nausea, vomiting, or diarrhea?"
              },
            },
            {
              id: "sore_throat",
              rule: {
                type: "contains_any",
                values: [
                  "i have a sore throat",
                  "my throat hurts",
                  "my throat is burning",
                  "my throat feels irritated"
                ],
              },
              reply:
                "I understand. How long has your throat been sore?",
              nextStepId: "state_duration",
              objectiveIds: ["describe_main_symptom"],
              evidenceTags: ["main_symptom", "sore_throat"],
              memoryUpdates: {
                mainSymptom: "sore throat",
                associatedQuestion: "Do you have a fever, cough, or trouble swallowing?"
              },
            },
          ],
        },
        {
          id: "state_duration",
          retryPrompt:
            "Explain how long you have had the symptom.",
          responses: [
            {
              id: "one_day",
              rule: {
                type: "contains_any",
                values: [
                  "since yesterday",
                  "for one day",
                  "it started yesterday"
                ],
              },
              reply:
                "Thank you. So it started one day ago. On a scale from 1 to 10, how severe is it?",
              nextStepId: "state_severity",
              objectiveIds: ["state_duration"],
              evidenceTags: ["symptom_duration"],
              memoryUpdates: { duration: "one day" },
            },
            {
              id: "three_days",
              rule: {
                type: "contains_any",
                values: [
                  "for three days",
                  "it started three days ago",
                  "since three days ago"
                ],
              },
              reply:
                "Thank you. So you have had it for three days. On a scale from 1 to 10, how severe is it?",
              nextStepId: "state_severity",
              objectiveIds: ["state_duration"],
              evidenceTags: ["symptom_duration"],
              memoryUpdates: { duration: "three days" },
            },
            {
              id: "one_week",
              rule: {
                type: "contains_any",
                values: [
                  "for one week",
                  "for a week",
                  "it started a week ago"
                ],
              },
              reply:
                "Thank you. So you have had it for one week. On a scale from 1 to 10, how severe is it?",
              nextStepId: "state_severity",
              objectiveIds: ["state_duration"],
              evidenceTags: ["symptom_duration"],
              memoryUpdates: { duration: "one week" },
            },
          ],
        },
        {
          id: "state_severity",
          retryPrompt:
            "Rate the severity from 1 to 10.",
          responses: [
            {
              id: "mild",
              rule: {
                type: "contains_any",
                values: [
                  "it is a three",
                  "i'd say three",
                  "id say three",
                  "three out of ten",
                  "it is mild"
                ],
              },
              reply:
                "I understand. I'll describe it as mild. {{associatedQuestion}}",
              nextStepId: "associated_symptoms",
              objectiveIds: ["state_severity"],
              evidenceTags: ["severity_reported", "mild"],
              memoryUpdates: { severity: "3 out of 10" },
            },
            {
              id: "moderate",
              rule: {
                type: "contains_any",
                values: [
                  "it is a six",
                  "i'd say six",
                  "id say six",
                  "six out of ten",
                  "it is moderate"
                ],
              },
              reply:
                "I understand. I'll describe it as moderate. {{associatedQuestion}}",
              nextStepId: "associated_symptoms",
              objectiveIds: ["state_severity"],
              evidenceTags: ["severity_reported", "moderate"],
              memoryUpdates: { severity: "6 out of 10" },
            },
            {
              id: "severe",
              rule: {
                type: "contains_any",
                values: [
                  "it is a nine",
                  "i'd say nine",
                  "id say nine",
                  "nine out of ten",
                  "it is very severe"
                ],
              },
              reply:
                "I understand. I'll describe it as severe. {{associatedQuestion}}",
              nextStepId: "associated_symptoms",
              objectiveIds: ["state_severity"],
              evidenceTags: ["severity_reported", "severe"],
              memoryUpdates: { severity: "9 out of 10" },
            },
          ],
        },
        {
          id: "associated_symptoms",
          retryPrompt:
            "Say whether you have any other symptoms.",
          responses: [
            {
              id: "has_associated_symptoms",
              rule: {
                type: "contains_any",
                values: [
                  "yes, i also have nausea",
                  "i also have a fever",
                  "i also have a cough",
                  "i also have diarrhea",
                  "light bothers me"
                ],
              },
              reply:
                "Thank you. I'll note that additional symptom. Have you taken any medicine for this?",
              nextStepId: "medication_history",
              objectiveIds: ["associated_symptoms"],
              evidenceTags: ["associated_symptom_present"],
              memoryUpdates: { associatedSymptoms: "yes" },
            },
            {
              id: "no_associated_symptoms",
              rule: {
                type: "contains_any",
                values: [
                  "no, i don't have other symptoms",
                  "no, i dont have other symptoms",
                  "nothing else",
                  "that is my only symptom",
                  "that's my only symptom",
                  "thats my only symptom"
                ],
              },
              reply:
                "Understood. Have you taken any medicine for this?",
              nextStepId: "medication_history",
              objectiveIds: ["associated_symptoms"],
              evidenceTags: ["no_associated_symptoms"],
              memoryUpdates: { associatedSymptoms: "no" },
            },
          ],
        },
        {
          id: "medication_history",
          retryPrompt:
            "Say whether you have taken any medicine.",
          responses: [
            {
              id: "took_medication",
              rule: {
                type: "contains_any",
                values: [
                  "yes, i took ibuprofen",
                  "i took acetaminophen",
                  "i took some medicine",
                  "yes, i took medication"
                ],
              },
              reply:
                "Thank you. Did the medicine help?",
              nextStepId: "medication_effect",
              objectiveIds: ["medication_history"],
              evidenceTags: ["medication_taken"],
              memoryUpdates: { medicationTaken: "yes" },
            },
            {
              id: "no_medication",
              rule: {
                type: "contains_any",
                values: [
                  "i haven't taken anything",
                  "i havent taken anything",
                  "i did not take medicine",
                  "i haven't taken medicine yet",
                  "i havent taken medicine yet"
                ],
              },
              reply:
                "Understood. Thank you for the information.",
              nextStepId: "care_plan",
              objectiveIds: ["medication_history"],
              evidenceTags: ["no_medication_taken"],
              memoryUpdates: { medicationTaken: "no" },
            },
          ],
        },
        {
          id: "medication_effect",
          retryPrompt:
            "Explain whether the medicine helped.",
          responses: [
            {
              id: "helped",
              rule: {
                type: "contains_any",
                values: [
                  "yes, it helped a little",
                  "i felt better",
                  "it reduced the pain"
                ],
              },
              reply:
                "Good. I'll note that it helped partially.",
              nextStepId: "care_plan",
              objectiveIds: ["medication_effect"],
              evidenceTags: ["medication_helped"],
            },
            {
              id: "did_not_help",
              rule: {
                type: "contains_any",
                values: [
                  "no, it didn't help",
                  "no, it didnt help",
                  "it had no effect",
                  "i feel the same",
                  "the pain continues"
                ],
              },
              reply:
                "I understand. I'll note that the medicine did not relieve the symptom.",
              nextStepId: "care_plan",
              objectiveIds: ["medication_effect"],
              evidenceTags: ["medication_not_effective"],
            },
          ],
        },
        {
          id: "care_plan",
          retryPrompt:
            "Confirm that you understand the next step.",
          responses: [
            {
              id: "complete_symptom_report",
              rule: {
                type: "contains_any",
                values: [
                  "i understand",
                  "okay",
                  "i'll follow the instructions",
                  "ill follow the instructions",
                  "thank you, doctor"
                ],
              },
              reply:
                "Thank you. I recorded {{mainSymptom}} for {{duration}}, with a severity of {{severity}}. The doctor will continue the evaluation.",
              completeMission: true,
              objectiveIds: ["care_plan"],
              evidenceTags: ["symptom_summary", "conversation_memory_used", "symptom_report_complete"],
            },
          ],
        },
      ],
    },
  },
};

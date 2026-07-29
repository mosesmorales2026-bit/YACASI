import { ScenarioDefinition } from "../../services/scenario/types";

export const mission026Scenario: ScenarioDefinition = {
  missionIdPrefix: "026",
  title: "Make a Doctor Appointment",
  speaker: "clinic_receptionist",
  estimatedMinutes: 9,
  xp: 260,
  objectiveCount: 6,
  variants: {
    es: {
      opening:
        "Necesitas hacer una cita médica. Llama a la clínica, explica el motivo y elige una fecha y hora.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "request_appointment",
          retryPrompt:
            "Di que quieres hacer una cita médica.",
          responses: [
            {
              id: "start_request",
              rule: {
                type: "contains_any",
                values: [
                  "quiero hacer una cita",
                  "necesito una cita médica",
                  "necesito una cita medica",
                  "quisiera programar una cita",
                  "quiero ver a un médico",
                  "quiero ver a un medico"
                ],
              },
              reply:
                "Claro. ¿Cuál es el motivo de la cita?",
              nextStepId: "give_reason",
              objectiveIds: ["request_appointment"],
              evidenceTags: ["appointment_request"],
            },
          ],
        },
        {
          id: "give_reason",
          retryPrompt:
            "Explica brevemente el motivo de la cita.",
          responseSelection: "random_match",
          responses: [
            {
              id: "annual_checkup",
              rule: {
                type: "contains_any",
                values: [
                  "necesito un chequeo anual",
                  "quiero un examen físico",
                  "quiero un examen fisico",
                  "es para un chequeo",
                  "cita de rutina"
                ],
              },
              reply:
                "Perfecto. Tenemos citas de rutina esta semana. ¿Prefiere la mañana o la tarde?",
              nextStepId: "choose_time_of_day",
              objectiveIds: ["give_reason"],
              evidenceTags: ["reason_for_visit", "routine_visit"],
              memoryUpdates: {
                visitReason: "chequeo anual",
                appointmentType: "rutina",
                provider: "Dra. López"
              },
            },
            {
              id: "persistent_cough",
              rule: {
                type: "contains_any",
                values: [
                  "tengo tos desde hace varios días",
                  "tengo tos desde hace dias",
                  "necesito revisar una tos",
                  "tengo una tos persistente",
                  "la cita es por tos"
                ],
              },
              reply:
                "Entiendo. Podemos ofrecerle una cita de evaluación. ¿Prefiere la mañana o la tarde?",
              nextStepId: "choose_time_of_day",
              objectiveIds: ["give_reason"],
              evidenceTags: ["reason_for_visit", "symptom_visit"],
              memoryUpdates: {
                visitReason: "tos persistente",
                appointmentType: "evaluación",
                provider: "Dr. Martínez"
              },
            },
            {
              id: "follow_up",
              rule: {
                type: "contains_any",
                values: [
                  "necesito una cita de seguimiento",
                  "es una cita de seguimiento",
                  "quiero hablar de mis resultados",
                  "necesito revisar mis resultados"
                ],
              },
              reply:
                "Claro. Tenemos citas de seguimiento disponibles. ¿Prefiere la mañana o la tarde?",
              nextStepId: "choose_time_of_day",
              objectiveIds: ["give_reason"],
              evidenceTags: ["reason_for_visit", "follow_up_visit"],
              memoryUpdates: {
                visitReason: "seguimiento",
                appointmentType: "seguimiento",
                provider: "Dra. Rivera"
              },
            },
          ],
        },
        {
          id: "choose_time_of_day",
          retryPrompt:
            "Elige una cita por la mañana o por la tarde.",
          responses: [
            {
              id: "morning_choice",
              rule: {
                type: "contains_any",
                values: [
                  "prefiero la mañana",
                  "por la mañana",
                  "una cita en la mañana",
                  "temprano, por favor"
                ],
              },
              reply:
                "Tenemos disponibilidad el martes a las 9:30 a. m. o el jueves a las 11:00 a. m.",
              nextStepId: "choose_slot",
              objectiveIds: ["choose_time_of_day"],
              evidenceTags: ["morning_preference"],
              memoryUpdates: {
                availableSlotOne: "martes a las 9:30 a. m.",
                availableSlotTwo: "jueves a las 11:00 a. m."
              },
            },
            {
              id: "afternoon_choice",
              rule: {
                type: "contains_any",
                values: [
                  "prefiero la tarde",
                  "por la tarde",
                  "una cita en la tarde",
                  "después del mediodía",
                  "despues del mediodia"
                ],
              },
              reply:
                "Tenemos disponibilidad el miércoles a las 2:15 p. m. o el viernes a las 4:00 p. m.",
              nextStepId: "choose_slot",
              objectiveIds: ["choose_time_of_day"],
              evidenceTags: ["afternoon_preference"],
              memoryUpdates: {
                availableSlotOne: "miércoles a las 2:15 p. m.",
                availableSlotTwo: "viernes a las 4:00 p. m."
              },
            },
          ],
        },
        {
          id: "choose_slot",
          retryPrompt:
            "Elige una de las fechas y horas disponibles.",
          responses: [
            {
              id: "first_slot",
              rule: {
                type: "contains_any",
                values: [
                  "la primera opción",
                  "la primera opcion",
                  "el martes a las 9:30",
                  "el miércoles a las 2:15",
                  "el miercoles a las 2:15"
                ],
              },
              reply:
                "Perfecto. He seleccionado {{availableSlotOne}} con {{provider}}. ¿Tiene seguro médico?",
              nextStepId: "insurance",
              objectiveIds: ["choose_slot"],
              evidenceTags: ["appointment_slot_selected", "conversation_memory_used"],
              memoryUpdates: {
                selectedSlot: "{{availableSlotOne}}"
              },
            },
            {
              id: "second_slot",
              rule: {
                type: "contains_any",
                values: [
                  "la segunda opción",
                  "la segunda opcion",
                  "el jueves a las 11",
                  "el viernes a las 4"
                ],
              },
              reply:
                "Perfecto. He seleccionado {{availableSlotTwo}} con {{provider}}. ¿Tiene seguro médico?",
              nextStepId: "insurance",
              objectiveIds: ["choose_slot"],
              evidenceTags: ["appointment_slot_selected", "conversation_memory_used"],
              memoryUpdates: {
                selectedSlot: "{{availableSlotTwo}}"
              },
            },
          ],
        },
        {
          id: "insurance",
          retryPrompt:
            "Indica si tienes seguro médico o si pagarás por tu cuenta.",
          responses: [
            {
              id: "has_insurance",
              rule: {
                type: "contains_any",
                values: [
                  "sí, tengo seguro",
                  "si, tengo seguro",
                  "tengo seguro médico",
                  "tengo seguro medico",
                  "usaré mi seguro",
                  "usare mi seguro"
                ],
              },
              reply:
                "Muy bien. Traiga su tarjeta del seguro y una identificación con foto.",
              nextStepId: "confirm_details",
              objectiveIds: ["insurance"],
              evidenceTags: ["insurance_confirmed"],
              memoryUpdates: {
                paymentMethod: "seguro médico",
                arrivalInstruction: "15 minutos antes"
              },
            },
            {
              id: "self_pay",
              rule: {
                type: "contains_any",
                values: [
                  "no tengo seguro",
                  "pagaré por mi cuenta",
                  "pagare por mi cuenta",
                  "pagaré en efectivo",
                  "pagare en efectivo",
                  "soy paciente particular"
                ],
              },
              reply:
                "Entendido. La tarifa estimada para la visita es de $95.00. Puede pagar con tarjeta o efectivo.",
              nextStepId: "confirm_details",
              objectiveIds: ["insurance"],
              evidenceTags: ["self_pay", "estimated_visit_cost"],
              memoryUpdates: {
                paymentMethod: "pago particular",
                arrivalInstruction: "20 minutos antes",
                estimatedCost: "$95.00"
              },
            },
          ],
        },
        {
          id: "confirm_details",
          retryPrompt:
            "Repite la cita y confirma que llegarás temprano.",
          responses: [
            {
              id: "complete_booking",
              rule: {
                type: "contains_any",
                values: [
                  "entendido",
                  "confirmo la cita",
                  "llegaré temprano",
                  "llegare temprano",
                  "estaré allí",
                  "estare alli",
                  "perfecto, gracias"
                ],
              },
              reply:
                "Su cita para {{visitReason}} está confirmada con {{provider}}. Llegue {{arrivalInstruction}}. Recibirá un recordatorio.",
              completeMission: true,
              objectiveIds: ["confirm_details"],
              evidenceTags: ["appointment_confirmed", "polite_closing", "conversation_memory_used"],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "You need to make a medical appointment. Call the clinic, explain the reason, and choose a date and time.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "request_appointment",
          retryPrompt:
            "Say that you would like to make a medical appointment.",
          responses: [
            {
              id: "start_request",
              rule: {
                type: "contains_any",
                values: [
                  "i'd like to make an appointment",
                  "id like to make an appointment",
                  "i need a doctor's appointment",
                  "i need a doctors appointment",
                  "i want to schedule an appointment",
                  "i need to see a doctor"
                ],
              },
              reply:
                "Of course. What is the reason for the appointment?",
              nextStepId: "give_reason",
              objectiveIds: ["request_appointment"],
              evidenceTags: ["appointment_request"],
            },
          ],
        },
        {
          id: "give_reason",
          retryPrompt:
            "Briefly explain the reason for the appointment.",
          responseSelection: "random_match",
          responses: [
            {
              id: "annual_checkup",
              rule: {
                type: "contains_any",
                values: [
                  "i need an annual checkup",
                  "i'd like a physical",
                  "id like a physical",
                  "it is for a checkup",
                  "a routine appointment"
                ],
              },
              reply:
                "Perfect. We have routine appointments this week. Do you prefer morning or afternoon?",
              nextStepId: "choose_time_of_day",
              objectiveIds: ["give_reason"],
              evidenceTags: ["reason_for_visit", "routine_visit"],
              memoryUpdates: {
                visitReason: "annual checkup",
                appointmentType: "routine",
                provider: "Dr. Lopez"
              },
            },
            {
              id: "persistent_cough",
              rule: {
                type: "contains_any",
                values: [
                  "i've had a cough for several days",
                  "ive had a cough for several days",
                  "i need to have a cough checked",
                  "i have a persistent cough",
                  "the appointment is for a cough"
                ],
              },
              reply:
                "I understand. We can offer an evaluation appointment. Do you prefer morning or afternoon?",
              nextStepId: "choose_time_of_day",
              objectiveIds: ["give_reason"],
              evidenceTags: ["reason_for_visit", "symptom_visit"],
              memoryUpdates: {
                visitReason: "persistent cough",
                appointmentType: "evaluation",
                provider: "Dr. Martinez"
              },
            },
            {
              id: "follow_up",
              rule: {
                type: "contains_any",
                values: [
                  "i need a follow-up appointment",
                  "i need a follow up appointment",
                  "it is a follow-up",
                  "it is a follow up",
                  "i want to discuss my results",
                  "i need to review my results"
                ],
              },
              reply:
                "Of course. We have follow-up appointments available. Do you prefer morning or afternoon?",
              nextStepId: "choose_time_of_day",
              objectiveIds: ["give_reason"],
              evidenceTags: ["reason_for_visit", "follow_up_visit"],
              memoryUpdates: {
                visitReason: "follow-up",
                appointmentType: "follow-up",
                provider: "Dr. Rivera"
              },
            },
          ],
        },
        {
          id: "choose_time_of_day",
          retryPrompt:
            "Choose a morning or afternoon appointment.",
          responses: [
            {
              id: "morning_choice",
              rule: {
                type: "contains_any",
                values: [
                  "i prefer the morning",
                  "in the morning",
                  "a morning appointment",
                  "early, please"
                ],
              },
              reply:
                "We have Tuesday at 9:30 a.m. or Thursday at 11:00 a.m.",
              nextStepId: "choose_slot",
              objectiveIds: ["choose_time_of_day"],
              evidenceTags: ["morning_preference"],
              memoryUpdates: {
                availableSlotOne: "Tuesday at 9:30 a.m.",
                availableSlotTwo: "Thursday at 11:00 a.m."
              },
            },
            {
              id: "afternoon_choice",
              rule: {
                type: "contains_any",
                values: [
                  "i prefer the afternoon",
                  "in the afternoon",
                  "an afternoon appointment",
                  "after noon"
                ],
              },
              reply:
                "We have Wednesday at 2:15 p.m. or Friday at 4:00 p.m.",
              nextStepId: "choose_slot",
              objectiveIds: ["choose_time_of_day"],
              evidenceTags: ["afternoon_preference"],
              memoryUpdates: {
                availableSlotOne: "Wednesday at 2:15 p.m.",
                availableSlotTwo: "Friday at 4:00 p.m."
              },
            },
          ],
        },
        {
          id: "choose_slot",
          retryPrompt:
            "Choose one of the available dates and times.",
          responses: [
            {
              id: "first_slot",
              rule: {
                type: "contains_any",
                values: [
                  "the first option",
                  "tuesday at 9:30",
                  "wednesday at 2:15"
                ],
              },
              reply:
                "Perfect. I selected {{availableSlotOne}} with {{provider}}. Do you have health insurance?",
              nextStepId: "insurance",
              objectiveIds: ["choose_slot"],
              evidenceTags: ["appointment_slot_selected", "conversation_memory_used"],
              memoryUpdates: {
                selectedSlot: "{{availableSlotOne}}"
              },
            },
            {
              id: "second_slot",
              rule: {
                type: "contains_any",
                values: [
                  "the second option",
                  "thursday at 11",
                  "friday at 4"
                ],
              },
              reply:
                "Perfect. I selected {{availableSlotTwo}} with {{provider}}. Do you have health insurance?",
              nextStepId: "insurance",
              objectiveIds: ["choose_slot"],
              evidenceTags: ["appointment_slot_selected", "conversation_memory_used"],
              memoryUpdates: {
                selectedSlot: "{{availableSlotTwo}}"
              },
            },
          ],
        },
        {
          id: "insurance",
          retryPrompt:
            "Say whether you have health insurance or will self-pay.",
          responses: [
            {
              id: "has_insurance",
              rule: {
                type: "contains_any",
                values: [
                  "yes, i have insurance",
                  "i have health insurance",
                  "i'll use my insurance",
                  "ill use my insurance"
                ],
              },
              reply:
                "Great. Please bring your insurance card and a photo ID.",
              nextStepId: "confirm_details",
              objectiveIds: ["insurance"],
              evidenceTags: ["insurance_confirmed"],
              memoryUpdates: {
                paymentMethod: "health insurance",
                arrivalInstruction: "15 minutes early"
              },
            },
            {
              id: "self_pay",
              rule: {
                type: "contains_any",
                values: [
                  "i don't have insurance",
                  "i dont have insurance",
                  "i'll pay myself",
                  "ill pay myself",
                  "i'll pay out of pocket",
                  "ill pay out of pocket",
                  "i am self-pay",
                  "i am self pay"
                ],
              },
              reply:
                "Understood. The estimated fee for the visit is $95.00. You can pay by card or cash.",
              nextStepId: "confirm_details",
              objectiveIds: ["insurance"],
              evidenceTags: ["self_pay", "estimated_visit_cost"],
              memoryUpdates: {
                paymentMethod: "self-pay",
                arrivalInstruction: "20 minutes early",
                estimatedCost: "$95.00"
              },
            },
          ],
        },
        {
          id: "confirm_details",
          retryPrompt:
            "Repeat the appointment details and confirm that you will arrive early.",
          responses: [
            {
              id: "complete_booking",
              rule: {
                type: "contains_any",
                values: [
                  "got it",
                  "i confirm the appointment",
                  "i'll arrive early",
                  "ill arrive early",
                  "i'll be there",
                  "ill be there",
                  "perfect, thank you"
                ],
              },
              reply:
                "Your appointment for {{visitReason}} is confirmed with {{provider}}. Please arrive {{arrivalInstruction}}. You will receive a reminder.",
              completeMission: true,
              objectiveIds: ["confirm_details"],
              evidenceTags: ["appointment_confirmed", "polite_closing", "conversation_memory_used"],
            },
          ],
        },
      ],
    },
  },
};

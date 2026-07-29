import { ScenarioDefinition } from "../../services/scenario/types";

export const mission024Scenario: ScenarioDefinition = {
  missionIdPrefix: "024",
  title: "Report a Room Problem",
  speaker: "front_desk",
  estimatedMinutes: 8,
  xp: 240,
  objectiveCount: 6,
  variants: {
    es: {
      opening:
        "Hay un problema en tu habitación. Llama a recepción, explica el problema y pide una solución.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "report_problem",
          retryPrompt:
            "Explica claramente el problema de la habitación.",
          responseSelection: "random_match",
          responses: [
            {
              id: "ac_problem",
              rule: {
                type: "contains_any",
                values: [
                  "el aire acondicionado no funciona",
                  "el aire no funciona",
                  "la habitación está muy caliente",
                  "la habitacion esta muy caliente"
                ],
              },
              reply:
                "Lamento eso. ¿En qué habitación está?",
              nextStepId: "give_room",
              objectiveIds: ["report_problem"],
              evidenceTags: ["room_problem", "air_conditioning_issue"],
              memoryUpdates: {
                problem: "el aire acondicionado no funciona",
                solutionType: "mantenimiento",
                estimatedWait: "20 minutos"
              },
            },
            {
              id: "water_problem",
              rule: {
                type: "contains_any",
                values: [
                  "no hay agua caliente",
                  "la ducha no tiene agua caliente",
                  "el agua está fría",
                  "el agua esta fria"
                ],
              },
              reply:
                "Lamento eso. ¿En qué habitación está?",
              nextStepId: "give_room",
              objectiveIds: ["report_problem"],
              evidenceTags: ["room_problem", "hot_water_issue"],
              memoryUpdates: {
                problem: "no hay agua caliente",
                solutionType: "mantenimiento",
                estimatedWait: "15 minutos"
              },
            },
            {
              id: "noise_problem",
              rule: {
                type: "contains_any",
                values: [
                  "hay mucho ruido",
                  "la habitación de al lado hace mucho ruido",
                  "la habitacion de al lado hace mucho ruido",
                  "no puedo dormir por el ruido"
                ],
              },
              reply:
                "Lamento eso. ¿En qué habitación está?",
              nextStepId: "give_room",
              objectiveIds: ["report_problem"],
              evidenceTags: ["room_problem", "noise_complaint"],
              memoryUpdates: {
                problem: "hay demasiado ruido",
                solutionType: "seguridad o cambio de habitación",
                estimatedWait: "10 minutos"
              },
            },
          ],
        },
        {
          id: "give_room",
          retryPrompt:
            "Da tu número de habitación.",
          responses: [
            {
              id: "room_412",
              rule: {
                type: "contains_any",
                values: [
                  "habitación 412",
                  "habitacion 412",
                  "estoy en la 412",
                  "la 412"
                ],
              },
              reply:
                "Gracias. Tengo registrada la habitación 412. ¿Es urgente o puede esperar unos minutos?",
              nextStepId: "state_urgency",
              objectiveIds: ["give_room"],
              evidenceTags: ["room_number_provided"],
              memoryUpdates: { roomNumber: "412" },
            },
            {
              id: "room_608",
              rule: {
                type: "contains_any",
                values: [
                  "habitación 608",
                  "habitacion 608",
                  "estoy en la 608",
                  "la 608"
                ],
              },
              reply:
                "Gracias. Tengo registrada la habitación 608. ¿Es urgente o puede esperar unos minutos?",
              nextStepId: "state_urgency",
              objectiveIds: ["give_room"],
              evidenceTags: ["room_number_provided"],
              memoryUpdates: { roomNumber: "608" },
            },
            {
              id: "room_715",
              rule: {
                type: "contains_any",
                values: [
                  "habitación 715",
                  "habitacion 715",
                  "estoy en la 715",
                  "la 715"
                ],
              },
              reply:
                "Gracias. Tengo registrada la habitación 715. ¿Es urgente o puede esperar unos minutos?",
              nextStepId: "state_urgency",
              objectiveIds: ["give_room"],
              evidenceTags: ["room_number_provided"],
              memoryUpdates: { roomNumber: "715" },
            },
          ],
        },
        {
          id: "state_urgency",
          retryPrompt:
            "Explica si el problema es urgente o si puedes esperar.",
          responses: [
            {
              id: "urgent_problem",
              rule: {
                type: "contains_any",
                values: [
                  "es urgente",
                  "necesito ayuda ahora",
                  "no puedo esperar",
                  "por favor, envíen a alguien ahora",
                  "por favor envien a alguien ahora"
                ],
              },
              reply:
                "Entiendo. Enviaré a alguien de inmediato. El tiempo estimado es {{estimatedWait}}.",
              nextStepId: "choose_resolution",
              objectiveIds: ["state_urgency"],
              evidenceTags: ["urgent_request", "conversation_memory_used"],
            },
            {
              id: "can_wait",
              rule: {
                type: "contains_any",
                values: [
                  "puedo esperar",
                  "no es urgente",
                  "está bien esperar",
                  "esta bien esperar",
                  "pueden venir en unos minutos"
                ],
              },
              reply:
                "Gracias por avisarnos. Mantenimiento puede llegar en aproximadamente {{estimatedWait}}.",
              nextStepId: "choose_resolution",
              objectiveIds: ["state_urgency"],
              evidenceTags: ["nonurgent_request", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "choose_resolution",
          retryPrompt:
            "Acepta mantenimiento o pide un cambio de habitación.",
          responses: [
            {
              id: "accept_maintenance",
              rule: {
                type: "contains_any",
                values: [
                  "mantenimiento está bien",
                  "mantenimiento esta bien",
                  "pueden enviar mantenimiento",
                  "que venga mantenimiento",
                  "esperaré al técnico",
                  "esperare al tecnico"
                ],
              },
              reply:
                "Perfecto. El técnico irá a la habitación {{roomNumber}}. ¿Puede entrar si usted no está?",
              nextStepId: "authorize_entry",
              objectiveIds: ["choose_resolution"],
              evidenceTags: ["maintenance_accepted", "conversation_memory_used"],
              memoryUpdates: { selectedResolution: "mantenimiento" },
            },
            {
              id: "request_room_change",
              rule: {
                type: "contains_any",
                values: [
                  "quiero cambiar de habitación",
                  "quiero cambiar de habitacion",
                  "pueden darme otra habitación",
                  "pueden darme otra habitacion",
                  "prefiero otra habitación",
                  "prefiero otra habitacion"
                ],
              },
              reply:
                "Podemos ofrecerle la habitación 620. ¿Desea cambiarse ahora?",
              nextStepId: "confirm_room_change",
              objectiveIds: ["choose_resolution"],
              evidenceTags: ["room_change_requested"],
              memoryUpdates: {
                selectedResolution: "cambio de habitación",
                newRoomNumber: "620"
              },
            },
          ],
        },
        {
          id: "authorize_entry",
          retryPrompt:
            "Indica si el técnico puede entrar cuando no estés.",
          responses: [
            {
              id: "allow_entry",
              rule: {
                type: "contains_any",
                values: [
                  "sí, puede entrar",
                  "si, puede entrar",
                  "puede entrar si no estoy",
                  "tienen permiso",
                  "está autorizado",
                  "esta autorizado"
                ],
              },
              reply:
                "Gracias. Dejaremos una nota cuando el problema esté resuelto.",
              nextStepId: "close_case",
              objectiveIds: ["authorize_entry"],
              evidenceTags: ["entry_authorized"],
            },
            {
              id: "require_presence",
              rule: {
                type: "contains_any",
                values: [
                  "prefiero estar presente",
                  "no entre si no estoy",
                  "quiero estar en la habitación",
                  "quiero estar en la habitacion",
                  "llámeme primero",
                  "llameme primero"
                ],
              },
              reply:
                "Entendido. El técnico llamará antes de entrar.",
              nextStepId: "close_case",
              objectiveIds: ["authorize_entry"],
              evidenceTags: ["presence_required"],
            },
          ],
        },
        {
          id: "confirm_room_change",
          retryPrompt:
            "Acepta o rechaza el cambio de habitación.",
          responses: [
            {
              id: "accept_room_change",
              rule: {
                type: "contains_any",
                values: [
                  "sí, quiero cambiarme",
                  "si, quiero cambiarme",
                  "acepto la habitación 620",
                  "acepto la habitacion 620",
                  "me cambiaré",
                  "me cambiare"
                ],
              },
              reply:
                "Perfecto. Pase por recepción para recoger la llave de la habitación {{newRoomNumber}}.",
              nextStepId: "close_case",
              objectiveIds: ["confirm_room_change"],
              evidenceTags: ["room_change_confirmed", "conversation_memory_used"],
            },
            {
              id: "decline_room_change",
              rule: {
                type: "contains_any",
                values: [
                  "prefiero esperar mantenimiento",
                  "no quiero cambiarme",
                  "me quedo en esta habitación",
                  "me quedo en esta habitacion"
                ],
              },
              reply:
                "Entendido. Enviaremos mantenimiento a la habitación {{roomNumber}}.",
              nextStepId: "close_case",
              objectiveIds: ["confirm_room_change"],
              evidenceTags: ["room_change_declined", "maintenance_selected"],
            },
          ],
        },
        {
          id: "close_case",
          retryPrompt:
            "Confirma la solución y agradece.",
          responses: [
            {
              id: "complete_problem_report",
              rule: {
                type: "contains_any",
                values: [
                  "perfecto, gracias",
                  "muchas gracias",
                  "gracias por la ayuda",
                  "entendido, gracias",
                  "está bien, gracias",
                  "esta bien, gracias"
                ],
              },
              reply:
                "Con gusto. Nos encargaremos del problema de inmediato.",
              completeMission: true,
              objectiveIds: ["close_case"],
              evidenceTags: ["resolution_confirmed", "polite_closing", "room_problem_complete"],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "There is a problem in your hotel room. Call the front desk, explain the issue, and request a solution.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "report_problem",
          retryPrompt:
            "Clearly explain the problem in your room.",
          responseSelection: "random_match",
          responses: [
            {
              id: "ac_problem",
              rule: {
                type: "contains_any",
                values: [
                  "the air conditioner isn't working",
                  "the air conditioner is not working",
                  "the ac isn't working",
                  "the room is too hot"
                ],
              },
              reply:
                "I'm sorry about that. What room are you in?",
              nextStepId: "give_room",
              objectiveIds: ["report_problem"],
              evidenceTags: ["room_problem", "air_conditioning_issue"],
              memoryUpdates: {
                problem: "the air conditioner is not working",
                solutionType: "maintenance",
                estimatedWait: "20 minutes"
              },
            },
            {
              id: "water_problem",
              rule: {
                type: "contains_any",
                values: [
                  "there is no hot water",
                  "the shower has no hot water",
                  "the water is cold",
                  "i don't have hot water",
                  "i dont have hot water"
                ],
              },
              reply:
                "I'm sorry about that. What room are you in?",
              nextStepId: "give_room",
              objectiveIds: ["report_problem"],
              evidenceTags: ["room_problem", "hot_water_issue"],
              memoryUpdates: {
                problem: "there is no hot water",
                solutionType: "maintenance",
                estimatedWait: "15 minutes"
              },
            },
            {
              id: "noise_problem",
              rule: {
                type: "contains_any",
                values: [
                  "it is very noisy",
                  "the room next door is very loud",
                  "there is too much noise",
                  "i can't sleep because of the noise",
                  "i cant sleep because of the noise"
                ],
              },
              reply:
                "I'm sorry about that. What room are you in?",
              nextStepId: "give_room",
              objectiveIds: ["report_problem"],
              evidenceTags: ["room_problem", "noise_complaint"],
              memoryUpdates: {
                problem: "there is too much noise",
                solutionType: "security or a room change",
                estimatedWait: "10 minutes"
              },
            },
          ],
        },
        {
          id: "give_room",
          retryPrompt:
            "Give your room number.",
          responses: [
            {
              id: "room_412",
              rule: {
                type: "contains_any",
                values: [
                  "room 412",
                  "i'm in room 412",
                  "im in room 412",
                  "412"
                ],
              },
              reply:
                "Thank you. I have room 412. Is this urgent, or can it wait a few minutes?",
              nextStepId: "state_urgency",
              objectiveIds: ["give_room"],
              evidenceTags: ["room_number_provided"],
              memoryUpdates: { roomNumber: "412" },
            },
            {
              id: "room_608",
              rule: {
                type: "contains_any",
                values: [
                  "room 608",
                  "i'm in room 608",
                  "im in room 608",
                  "608"
                ],
              },
              reply:
                "Thank you. I have room 608. Is this urgent, or can it wait a few minutes?",
              nextStepId: "state_urgency",
              objectiveIds: ["give_room"],
              evidenceTags: ["room_number_provided"],
              memoryUpdates: { roomNumber: "608" },
            },
            {
              id: "room_715",
              rule: {
                type: "contains_any",
                values: [
                  "room 715",
                  "i'm in room 715",
                  "im in room 715",
                  "715"
                ],
              },
              reply:
                "Thank you. I have room 715. Is this urgent, or can it wait a few minutes?",
              nextStepId: "state_urgency",
              objectiveIds: ["give_room"],
              evidenceTags: ["room_number_provided"],
              memoryUpdates: { roomNumber: "715" },
            },
          ],
        },
        {
          id: "state_urgency",
          retryPrompt:
            "Explain whether the issue is urgent or whether you can wait.",
          responses: [
            {
              id: "urgent_problem",
              rule: {
                type: "contains_any",
                values: [
                  "it is urgent",
                  "i need help now",
                  "i can't wait",
                  "i cant wait",
                  "please send someone now"
                ],
              },
              reply:
                "I understand. I'll send someone immediately. The estimated wait is {{estimatedWait}}.",
              nextStepId: "choose_resolution",
              objectiveIds: ["state_urgency"],
              evidenceTags: ["urgent_request", "conversation_memory_used"],
            },
            {
              id: "can_wait",
              rule: {
                type: "contains_any",
                values: [
                  "i can wait",
                  "it isn't urgent",
                  "it isnt urgent",
                  "it's okay to wait",
                  "its okay to wait",
                  "they can come in a few minutes"
                ],
              },
              reply:
                "Thank you for letting us know. Maintenance can arrive in about {{estimatedWait}}.",
              nextStepId: "choose_resolution",
              objectiveIds: ["state_urgency"],
              evidenceTags: ["nonurgent_request", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "choose_resolution",
          retryPrompt:
            "Accept maintenance or request a different room.",
          responses: [
            {
              id: "accept_maintenance",
              rule: {
                type: "contains_any",
                values: [
                  "maintenance is fine",
                  "please send maintenance",
                  "a technician is fine",
                  "i'll wait for maintenance",
                  "ill wait for maintenance"
                ],
              },
              reply:
                "Perfect. The technician will go to room {{roomNumber}}. May they enter if you are not there?",
              nextStepId: "authorize_entry",
              objectiveIds: ["choose_resolution"],
              evidenceTags: ["maintenance_accepted", "conversation_memory_used"],
              memoryUpdates: { selectedResolution: "maintenance" },
            },
            {
              id: "request_room_change",
              rule: {
                type: "contains_any",
                values: [
                  "i want to change rooms",
                  "can i have another room",
                  "i'd prefer another room",
                  "id prefer another room",
                  "please move me to another room"
                ],
              },
              reply:
                "We can offer room 620. Would you like to move now?",
              nextStepId: "confirm_room_change",
              objectiveIds: ["choose_resolution"],
              evidenceTags: ["room_change_requested"],
              memoryUpdates: {
                selectedResolution: "room change",
                newRoomNumber: "620"
              },
            },
          ],
        },
        {
          id: "authorize_entry",
          retryPrompt:
            "Say whether the technician may enter while you are away.",
          responses: [
            {
              id: "allow_entry",
              rule: {
                type: "contains_any",
                values: [
                  "yes, they can enter",
                  "they can enter if i'm not there",
                  "they can enter if im not there",
                  "you have permission",
                  "entry is authorized"
                ],
              },
              reply:
                "Thank you. We'll leave a note when the problem has been resolved.",
              nextStepId: "close_case",
              objectiveIds: ["authorize_entry"],
              evidenceTags: ["entry_authorized"],
            },
            {
              id: "require_presence",
              rule: {
                type: "contains_any",
                values: [
                  "i'd rather be there",
                  "id rather be there",
                  "do not enter if i'm not there",
                  "do not enter if im not there",
                  "please call me first"
                ],
              },
              reply:
                "Understood. The technician will call before entering.",
              nextStepId: "close_case",
              objectiveIds: ["authorize_entry"],
              evidenceTags: ["presence_required"],
            },
          ],
        },
        {
          id: "confirm_room_change",
          retryPrompt:
            "Accept or decline the room change.",
          responses: [
            {
              id: "accept_room_change",
              rule: {
                type: "contains_any",
                values: [
                  "yes, i'd like to move",
                  "yes, id like to move",
                  "i accept room 620",
                  "i'll change rooms",
                  "ill change rooms"
                ],
              },
              reply:
                "Perfect. Please come to the front desk to pick up the key for room {{newRoomNumber}}.",
              nextStepId: "close_case",
              objectiveIds: ["confirm_room_change"],
              evidenceTags: ["room_change_confirmed", "conversation_memory_used"],
            },
            {
              id: "decline_room_change",
              rule: {
                type: "contains_any",
                values: [
                  "i'd rather wait for maintenance",
                  "id rather wait for maintenance",
                  "i don't want to move",
                  "i dont want to move",
                  "i'll stay in this room",
                  "ill stay in this room"
                ],
              },
              reply:
                "Understood. We'll send maintenance to room {{roomNumber}}.",
              nextStepId: "close_case",
              objectiveIds: ["confirm_room_change"],
              evidenceTags: ["room_change_declined", "maintenance_selected"],
            },
          ],
        },
        {
          id: "close_case",
          retryPrompt:
            "Confirm the solution and thank the agent.",
          responses: [
            {
              id: "complete_problem_report",
              rule: {
                type: "contains_any",
                values: [
                  "perfect, thank you",
                  "thank you very much",
                  "thanks for your help",
                  "got it, thanks",
                  "that's fine, thank you",
                  "thats fine, thank you"
                ],
              },
              reply:
                "You're welcome. We'll take care of the problem right away.",
              completeMission: true,
              objectiveIds: ["close_case"],
              evidenceTags: ["resolution_confirmed", "polite_closing", "room_problem_complete"],
            },
          ],
        },
      ],
    },
  },
};

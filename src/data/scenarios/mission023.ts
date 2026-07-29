import { ScenarioDefinition } from "../../services/scenario/types";

export const mission023Scenario: ScenarioDefinition = {
  missionIdPrefix: "023",
  title: "Check Into a Hotel",
  speaker: "front_desk",
  estimatedMinutes: 8,
  xp: 240,
  objectiveCount: 6,
  variants: {
    es: {
      opening:
        "Llegaste a un hotel y necesitas registrarte. Saluda al recepcionista y explica que tienes una reservación.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "start_checkin",
          retryPrompt:
            "Di que tienes una reservación y quieres registrarte.",
          responses: [
            {
              id: "reservation_request",
              rule: {
                type: "contains_any",
                values: [
                  "tengo una reservación",
                  "tengo una reservacion",
                  "quiero registrarme",
                  "vengo a registrarme",
                  "tengo una reserva"
                ],
              },
              reply:
                "Bienvenido. ¿A nombre de quién está la reservación?",
              nextStepId: "give_name",
              objectiveIds: ["start_checkin"],
              evidenceTags: ["hotel_checkin_request"],
            },
          ],
        },
        {
          id: "give_name",
          retryPrompt:
            "Da el nombre de la reservación.",
          responseSelection: "random_match",
          responses: [
            {
              id: "standard_room",
              rule: {
                type: "contains_any",
                values: [
                  "a nombre de Morales",
                  "Morales",
                  "está a nombre de Morales",
                  "esta a nombre de Morales"
                ],
              },
              reply:
                "Gracias, señor Morales. Tengo una habitación estándar por dos noches. ¿Puedo ver una identificación?",
              nextStepId: "provide_id",
              objectiveIds: ["give_name"],
              evidenceTags: ["reservation_found", "standard_room"],
              memoryUpdates: {
                guestName: "Morales",
                roomType: "habitación estándar",
                stayLength: "dos noches",
                deposit: "$75.00",
                roomNumber: "412",
                breakfastTime: "de 6:30 a. m. a 10:00 a. m."
              },
            },
            {
              id: "king_room",
              rule: {
                type: "contains_any",
                values: [
                  "a nombre de Rivera",
                  "Rivera",
                  "está a nombre de Rivera",
                  "esta a nombre de Rivera"
                ],
              },
              reply:
                "Gracias, señor Rivera. Tengo una habitación king por tres noches. ¿Puedo ver una identificación?",
              nextStepId: "provide_id",
              objectiveIds: ["give_name"],
              evidenceTags: ["reservation_found", "king_room"],
              memoryUpdates: {
                guestName: "Rivera",
                roomType: "habitación king",
                stayLength: "tres noches",
                deposit: "$100.00",
                roomNumber: "608",
                breakfastTime: "de 7:00 a. m. a 10:30 a. m."
              },
            },
            {
              id: "suite_room",
              rule: {
                type: "contains_any",
                values: [
                  "a nombre de Santiago",
                  "Santiago",
                  "está a nombre de Santiago",
                  "esta a nombre de Santiago"
                ],
              },
              reply:
                "Gracias, señor Santiago. Tengo una suite por una noche. ¿Puedo ver una identificación?",
              nextStepId: "provide_id",
              objectiveIds: ["give_name"],
              evidenceTags: ["reservation_found", "suite_room"],
              memoryUpdates: {
                guestName: "Santiago",
                roomType: "suite",
                stayLength: "una noche",
                deposit: "$150.00",
                roomNumber: "715",
                breakfastTime: "de 6:00 a. m. a 11:00 a. m."
              },
            },
          ],
        },
        {
          id: "provide_id",
          retryPrompt:
            "Entrega o menciona tu identificación.",
          responses: [
            {
              id: "give_id",
              rule: {
                type: "contains_any",
                values: [
                  "aquí tiene mi identificación",
                  "aqui tiene mi identificacion",
                  "aquí está mi pasaporte",
                  "aqui esta mi pasaporte",
                  "claro, aquí está",
                  "claro, aqui esta"
                ],
              },
              reply:
                "Gracias. También necesito una tarjeta para el depósito reembolsable de {{deposit}}.",
              nextStepId: "handle_deposit",
              objectiveIds: ["provide_id"],
              evidenceTags: ["id_provided", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "handle_deposit",
          retryPrompt:
            "Confirma el depósito o pregunta por qué se necesita.",
          responses: [
            {
              id: "confirm_deposit",
              rule: {
                type: "contains_any",
                values: [
                  "está bien",
                  "esta bien",
                  "puedo pagar el depósito",
                  "puedo pagar el deposito",
                  "usaré mi tarjeta",
                  "usare mi tarjeta"
                ],
              },
              reply:
                "Perfecto. El depósito de {{deposit}} será reembolsado después de la salida si no hay cargos adicionales.",
              nextStepId: "ask_hotel_info",
              objectiveIds: ["handle_deposit"],
              evidenceTags: ["deposit_confirmed", "conversation_memory_used"],
            },
            {
              id: "ask_deposit_reason",
              rule: {
                type: "contains_any",
                values: [
                  "por qué necesito un depósito",
                  "por que necesito un deposito",
                  "para qué es el depósito",
                  "para que es el deposito",
                  "es reembolsable"
                ],
              },
              reply:
                "Sí, es reembolsable. Cubre posibles cargos adicionales durante la estadía.",
              nextStepId: "ask_hotel_info",
              objectiveIds: ["handle_deposit"],
              evidenceTags: ["deposit_question", "deposit_explained"],
            },
          ],
        },
        {
          id: "ask_hotel_info",
          retryPrompt:
            "Pregunta sobre el desayuno, el Wi-Fi o la hora de salida.",
          responses: [
            {
              id: "ask_breakfast",
              rule: {
                type: "contains_any",
                values: [
                  "a qué hora es el desayuno",
                  "a que hora es el desayuno",
                  "cuándo sirven el desayuno",
                  "cuando sirven el desayuno"
                ],
              },
              reply:
                "El desayuno se sirve {{breakfastTime}}. El Wi-Fi está incluido.",
              nextStepId: "receive_room",
              objectiveIds: ["ask_hotel_info"],
              evidenceTags: ["breakfast_question", "conversation_memory_used"],
            },
            {
              id: "ask_wifi",
              rule: {
                type: "contains_any",
                values: [
                  "el wifi está incluido",
                  "el wifi esta incluido",
                  "cuál es la contraseña del wifi",
                  "cual es la contrasena del wifi",
                  "hay wifi"
                ],
              },
              reply:
                "Sí, el Wi-Fi está incluido. La contraseña está en la tarjeta de la habitación.",
              nextStepId: "receive_room",
              objectiveIds: ["ask_hotel_info"],
              evidenceTags: ["wifi_question"],
            },
            {
              id: "ask_checkout",
              rule: {
                type: "contains_any",
                values: [
                  "a qué hora es la salida",
                  "a que hora es la salida",
                  "cuál es la hora de salida",
                  "cual es la hora de salida",
                  "a qué hora tengo que salir",
                  "a que hora tengo que salir"
                ],
              },
              reply:
                "La hora de salida es a las 11:00 a. m.",
              nextStepId: "receive_room",
              objectiveIds: ["ask_hotel_info"],
              evidenceTags: ["checkout_time_question"],
            },
          ],
        },
        {
          id: "receive_room",
          retryPrompt:
            "Confirma el número de habitación y agradece.",
          responses: [
            {
              id: "complete_checkin",
              rule: {
                type: "contains_any",
                values: [
                  "habitación",
                  "habitacion",
                  "perfecto, gracias",
                  "muchas gracias",
                  "entendido, gracias"
                ],
              },
              reply:
                "Su habitación es la {{roomNumber}}. Aquí tiene la llave. Disfrute su estadía.",
              completeMission: true,
              objectiveIds: ["receive_room"],
              evidenceTags: ["room_received", "polite_closing", "hotel_checkin_complete"],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "You've arrived at a hotel and need to check in. Greet the front-desk agent and explain that you have a reservation.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "start_checkin",
          retryPrompt:
            "Say that you have a reservation and would like to check in.",
          responses: [
            {
              id: "reservation_request",
              rule: {
                type: "contains_any",
                values: [
                  "i have a reservation",
                  "i'd like to check in",
                  "id like to check in",
                  "i'm here to check in",
                  "im here to check in"
                ],
              },
              reply:
                "Welcome. What name is the reservation under?",
              nextStepId: "give_name",
              objectiveIds: ["start_checkin"],
              evidenceTags: ["hotel_checkin_request"],
            },
          ],
        },
        {
          id: "give_name",
          retryPrompt:
            "Give the name on the reservation.",
          responseSelection: "random_match",
          responses: [
            {
              id: "standard_room",
              rule: {
                type: "contains_any",
                values: [
                  "under Morales",
                  "Morales",
                  "the reservation is under Morales"
                ],
              },
              reply:
                "Thank you, Mr. Morales. I have a standard room for two nights. May I see your ID?",
              nextStepId: "provide_id",
              objectiveIds: ["give_name"],
              evidenceTags: ["reservation_found", "standard_room"],
              memoryUpdates: {
                guestName: "Morales",
                roomType: "standard room",
                stayLength: "two nights",
                deposit: "$75.00",
                roomNumber: "412",
                breakfastTime: "6:30 a.m. to 10:00 a.m."
              },
            },
            {
              id: "king_room",
              rule: {
                type: "contains_any",
                values: [
                  "under Rivera",
                  "Rivera",
                  "the reservation is under Rivera"
                ],
              },
              reply:
                "Thank you, Mr. Rivera. I have a king room for three nights. May I see your ID?",
              nextStepId: "provide_id",
              objectiveIds: ["give_name"],
              evidenceTags: ["reservation_found", "king_room"],
              memoryUpdates: {
                guestName: "Rivera",
                roomType: "king room",
                stayLength: "three nights",
                deposit: "$100.00",
                roomNumber: "608",
                breakfastTime: "7:00 a.m. to 10:30 a.m."
              },
            },
            {
              id: "suite_room",
              rule: {
                type: "contains_any",
                values: [
                  "under Santiago",
                  "Santiago",
                  "the reservation is under Santiago"
                ],
              },
              reply:
                "Thank you, Mr. Santiago. I have a suite for one night. May I see your ID?",
              nextStepId: "provide_id",
              objectiveIds: ["give_name"],
              evidenceTags: ["reservation_found", "suite_room"],
              memoryUpdates: {
                guestName: "Santiago",
                roomType: "suite",
                stayLength: "one night",
                deposit: "$150.00",
                roomNumber: "715",
                breakfastTime: "6:00 a.m. to 11:00 a.m."
              },
            },
          ],
        },
        {
          id: "provide_id",
          retryPrompt:
            "Provide or mention your identification.",
          responses: [
            {
              id: "give_id",
              rule: {
                type: "contains_any",
                values: [
                  "here is my id",
                  "here's my id",
                  "heres my id",
                  "here is my passport",
                  "of course, here it is"
                ],
              },
              reply:
                "Thank you. I also need a card for the refundable {{deposit}} deposit.",
              nextStepId: "handle_deposit",
              objectiveIds: ["provide_id"],
              evidenceTags: ["id_provided", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "handle_deposit",
          retryPrompt:
            "Confirm the deposit or ask why it is needed.",
          responses: [
            {
              id: "confirm_deposit",
              rule: {
                type: "contains_any",
                values: [
                  "that's fine",
                  "thats fine",
                  "i can pay the deposit",
                  "i'll use my card",
                  "ill use my card"
                ],
              },
              reply:
                "Perfect. The {{deposit}} deposit will be refunded after checkout if there are no additional charges.",
              nextStepId: "ask_hotel_info",
              objectiveIds: ["handle_deposit"],
              evidenceTags: ["deposit_confirmed", "conversation_memory_used"],
            },
            {
              id: "ask_deposit_reason",
              rule: {
                type: "contains_any",
                values: [
                  "why do you need a deposit",
                  "what is the deposit for",
                  "is it refundable",
                  "why is there a deposit"
                ],
              },
              reply:
                "Yes, it is refundable. It covers possible additional charges during your stay.",
              nextStepId: "ask_hotel_info",
              objectiveIds: ["handle_deposit"],
              evidenceTags: ["deposit_question", "deposit_explained"],
            },
          ],
        },
        {
          id: "ask_hotel_info",
          retryPrompt:
            "Ask about breakfast, Wi-Fi, or checkout time.",
          responses: [
            {
              id: "ask_breakfast",
              rule: {
                type: "contains_any",
                values: [
                  "what time is breakfast",
                  "when is breakfast",
                  "when do you serve breakfast"
                ],
              },
              reply:
                "Breakfast is served from {{breakfastTime}}. Wi-Fi is included.",
              nextStepId: "receive_room",
              objectiveIds: ["ask_hotel_info"],
              evidenceTags: ["breakfast_question", "conversation_memory_used"],
            },
            {
              id: "ask_wifi",
              rule: {
                type: "contains_any",
                values: [
                  "is wifi included",
                  "is the wifi included",
                  "what is the wifi password",
                  "do you have wifi"
                ],
              },
              reply:
                "Yes, Wi-Fi is included. The password is on your room-key card.",
              nextStepId: "receive_room",
              objectiveIds: ["ask_hotel_info"],
              evidenceTags: ["wifi_question"],
            },
            {
              id: "ask_checkout",
              rule: {
                type: "contains_any",
                values: [
                  "what time is checkout",
                  "when is checkout",
                  "what is the checkout time",
                  "when do i need to leave"
                ],
              },
              reply:
                "Checkout is at 11:00 a.m.",
              nextStepId: "receive_room",
              objectiveIds: ["ask_hotel_info"],
              evidenceTags: ["checkout_time_question"],
            },
          ],
        },
        {
          id: "receive_room",
          retryPrompt:
            "Confirm the room number and thank the agent.",
          responses: [
            {
              id: "complete_checkin",
              rule: {
                type: "contains_any",
                values: [
                  "room",
                  "perfect, thank you",
                  "thank you very much",
                  "got it, thanks",
                  "understood, thank you"
                ],
              },
              reply:
                "Your room is {{roomNumber}}. Here is your key. Enjoy your stay.",
              completeMission: true,
              objectiveIds: ["receive_room"],
              evidenceTags: ["room_received", "polite_closing", "hotel_checkin_complete"],
            },
          ],
        },
      ],
    },
  },
};

import { ScenarioDefinition } from "../../services/scenario/types";

export const mission022Scenario: ScenarioDefinition = {
  missionIdPrefix: "022",
  title: "Ask for a Ride",
  speaker: "driver",
  estimatedMinutes: 7,
  xp: 230,
  objectiveCount: 5,
  variants: {
    es: {
      opening:
        "Necesitas pedir un viaje. Explica dónde estás y adónde quieres ir.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "request_ride",
          retryPrompt:
            "Pide un viaje e indica tu destino.",
          responseSelection: "random_match",
          responses: [
            {
              id: "airport_trip",
              rule: {
                type: "contains_any",
                values: [
                  "necesito un viaje al aeropuerto",
                  "quiero ir al aeropuerto",
                  "puede llevarme al aeropuerto",
                  "un viaje al aeropuerto"
                ],
              },
              reply:
                "Claro. ¿Dónde debo recogerte?",
              nextStepId: "give_pickup",
              objectiveIds: ["request_ride"],
              evidenceTags: ["ride_request", "airport_destination"],
              memoryUpdates: {
                destination: "aeropuerto",
                estimatedFare: "$28.00",
                estimatedTime: "25 minutos"
              },
            },
            {
              id: "hotel_trip",
              rule: {
                type: "contains_any",
                values: [
                  "necesito un viaje al hotel",
                  "quiero ir al hotel",
                  "puede llevarme al hotel",
                  "un viaje al hotel"
                ],
              },
              reply:
                "Claro. ¿Dónde debo recogerte?",
              nextStepId: "give_pickup",
              objectiveIds: ["request_ride"],
              evidenceTags: ["ride_request", "hotel_destination"],
              memoryUpdates: {
                destination: "hotel",
                estimatedFare: "$16.50",
                estimatedTime: "14 minutos"
              },
            },
            {
              id: "restaurant_trip",
              rule: {
                type: "contains_any",
                values: [
                  "necesito un viaje al restaurante",
                  "quiero ir al restaurante",
                  "puede llevarme al restaurante",
                  "un viaje al restaurante"
                ],
              },
              reply:
                "Claro. ¿Dónde debo recogerte?",
              nextStepId: "give_pickup",
              objectiveIds: ["request_ride"],
              evidenceTags: ["ride_request", "restaurant_destination"],
              memoryUpdates: {
                destination: "restaurante",
                estimatedFare: "$12.75",
                estimatedTime: "10 minutos"
              },
            },
          ],
        },
        {
          id: "give_pickup",
          retryPrompt:
            "Indica tu punto de recogida.",
          responses: [
            {
              id: "hotel_lobby_pickup",
              rule: {
                type: "contains_any",
                values: [
                  "en la entrada del hotel",
                  "en el vestíbulo del hotel",
                  "en el vestibulo del hotel",
                  "frente al hotel"
                ],
              },
              reply:
                "Perfecto. Te recogeré en la entrada del hotel. ¿A qué hora necesitas salir?",
              nextStepId: "give_time",
              objectiveIds: ["give_pickup"],
              evidenceTags: ["pickup_location"],
              memoryUpdates: { pickupPoint: "entrada del hotel" },
            },
            {
              id: "station_pickup",
              rule: {
                type: "contains_any",
                values: [
                  "en la estación central",
                  "en la estacion central",
                  "frente a la estación",
                  "frente a la estacion"
                ],
              },
              reply:
                "Perfecto. Te recogeré en la estación central. ¿A qué hora necesitas salir?",
              nextStepId: "give_time",
              objectiveIds: ["give_pickup"],
              evidenceTags: ["pickup_location"],
              memoryUpdates: { pickupPoint: "estación central" },
            },
            {
              id: "corner_pickup",
              rule: {
                type: "contains_any",
                values: [
                  "en la esquina de Pine y First",
                  "en Pine y First",
                  "frente a la cafetería",
                  "frente a la cafeteria"
                ],
              },
              reply:
                "Perfecto. Te recogeré en esa esquina. ¿A qué hora necesitas salir?",
              nextStepId: "give_time",
              objectiveIds: ["give_pickup"],
              evidenceTags: ["pickup_location"],
              memoryUpdates: { pickupPoint: "esquina de Pine y First" },
            },
          ],
        },
        {
          id: "give_time",
          retryPrompt:
            "Indica la hora de recogida.",
          responses: [
            {
              id: "leave_now",
              rule: {
                type: "contains_any",
                values: [
                  "ahora",
                  "lo antes posible",
                  "puede venir ahora",
                  "en este momento"
                ],
              },
              reply:
                "Puedo llegar en 6 minutos. El viaje a {{destination}} tomará aproximadamente {{estimatedTime}}.",
              nextStepId: "confirm_fare",
              objectiveIds: ["give_time"],
              evidenceTags: ["immediate_pickup", "conversation_memory_used"],
              memoryUpdates: { pickupTime: "ahora", driverEta: "6 minutos" },
            },
            {
              id: "scheduled_pickup",
              rule: {
                type: "contains_any",
                values: [
                  "a las ocho",
                  "a las 8",
                  "en veinte minutos",
                  "en 20 minutos",
                  "a las nueve"
                ],
              },
              reply:
                "Perfecto. Programaré la recogida para esa hora. El viaje tomará aproximadamente {{estimatedTime}}.",
              nextStepId: "confirm_fare",
              objectiveIds: ["give_time"],
              evidenceTags: ["scheduled_pickup", "conversation_memory_used"],
              memoryUpdates: { pickupTime: "programada" },
            },
          ],
        },
        {
          id: "confirm_fare",
          retryPrompt:
            "Pregunta cuánto costará el viaje o confirma el precio.",
          responses: [
            {
              id: "ask_price",
              rule: {
                type: "contains_any",
                values: [
                  "cuánto costará",
                  "cuanto costara",
                  "cuánto cuesta",
                  "cuanto cuesta",
                  "cuál es el precio",
                  "cual es el precio"
                ],
              },
              reply:
                "La tarifa estimada es {{estimatedFare}}. Puedes pagar con tarjeta o efectivo.",
              nextStepId: "choose_payment",
              objectiveIds: ["confirm_fare"],
              evidenceTags: ["fare_question", "conversation_memory_used"],
            },
            {
              id: "confirm_price",
              rule: {
                type: "contains_any",
                values: [
                  "la tarifa es",
                  "el precio es",
                  "entonces cuesta",
                  "son"
                ],
              },
              reply:
                "Correcto. La tarifa estimada es {{estimatedFare}}. ¿Cómo quieres pagar?",
              nextStepId: "choose_payment",
              objectiveIds: ["confirm_fare"],
              evidenceTags: ["fare_confirmation", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "choose_payment",
          retryPrompt:
            "Elige tarjeta o efectivo y confirma el viaje.",
          responses: [
            {
              id: "card_payment",
              rule: {
                type: "contains_any",
                values: [
                  "pagaré con tarjeta",
                  "pagare con tarjeta",
                  "con tarjeta",
                  "tarjeta"
                ],
              },
              reply:
                "Perfecto. Te recogeré en {{pickupPoint}} para ir al {{destination}}.",
              completeMission: true,
              objectiveIds: ["choose_payment"],
              evidenceTags: ["card_payment", "ride_confirmed", "conversation_memory_used"],
            },
            {
              id: "cash_payment",
              rule: {
                type: "contains_any",
                values: [
                  "pagaré en efectivo",
                  "pagare en efectivo",
                  "en efectivo",
                  "efectivo"
                ],
              },
              reply:
                "Perfecto. Te recogeré en {{pickupPoint}} para ir al {{destination}}.",
              completeMission: true,
              objectiveIds: ["choose_payment"],
              evidenceTags: ["cash_payment", "ride_confirmed", "conversation_memory_used"],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "You need to request a ride. Explain where you are and where you want to go.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "request_ride",
          retryPrompt:
            "Request a ride and state your destination.",
          responseSelection: "random_match",
          responses: [
            {
              id: "airport_trip",
              rule: {
                type: "contains_any",
                values: [
                  "i need a ride to the airport",
                  "i want to go to the airport",
                  "can you take me to the airport",
                  "a ride to the airport"
                ],
              },
              reply:
                "Of course. Where should I pick you up?",
              nextStepId: "give_pickup",
              objectiveIds: ["request_ride"],
              evidenceTags: ["ride_request", "airport_destination"],
              memoryUpdates: {
                destination: "airport",
                estimatedFare: "$28.00",
                estimatedTime: "25 minutes"
              },
            },
            {
              id: "hotel_trip",
              rule: {
                type: "contains_any",
                values: [
                  "i need a ride to the hotel",
                  "i want to go to the hotel",
                  "can you take me to the hotel",
                  "a ride to the hotel"
                ],
              },
              reply:
                "Of course. Where should I pick you up?",
              nextStepId: "give_pickup",
              objectiveIds: ["request_ride"],
              evidenceTags: ["ride_request", "hotel_destination"],
              memoryUpdates: {
                destination: "hotel",
                estimatedFare: "$16.50",
                estimatedTime: "14 minutes"
              },
            },
            {
              id: "restaurant_trip",
              rule: {
                type: "contains_any",
                values: [
                  "i need a ride to the restaurant",
                  "i want to go to the restaurant",
                  "can you take me to the restaurant",
                  "a ride to the restaurant"
                ],
              },
              reply:
                "Of course. Where should I pick you up?",
              nextStepId: "give_pickup",
              objectiveIds: ["request_ride"],
              evidenceTags: ["ride_request", "restaurant_destination"],
              memoryUpdates: {
                destination: "restaurant",
                estimatedFare: "$12.75",
                estimatedTime: "10 minutes"
              },
            },
          ],
        },
        {
          id: "give_pickup",
          retryPrompt:
            "State your pickup point.",
          responses: [
            {
              id: "hotel_lobby_pickup",
              rule: {
                type: "contains_any",
                values: [
                  "at the hotel entrance",
                  "in the hotel lobby",
                  "in front of the hotel",
                  "outside the hotel"
                ],
              },
              reply:
                "Perfect. I'll pick you up at the hotel entrance. What time do you need to leave?",
              nextStepId: "give_time",
              objectiveIds: ["give_pickup"],
              evidenceTags: ["pickup_location"],
              memoryUpdates: { pickupPoint: "hotel entrance" },
            },
            {
              id: "station_pickup",
              rule: {
                type: "contains_any",
                values: [
                  "at central station",
                  "in front of central station",
                  "outside the station",
                  "at the train station"
                ],
              },
              reply:
                "Perfect. I'll pick you up at Central Station. What time do you need to leave?",
              nextStepId: "give_time",
              objectiveIds: ["give_pickup"],
              evidenceTags: ["pickup_location"],
              memoryUpdates: { pickupPoint: "Central Station" },
            },
            {
              id: "corner_pickup",
              rule: {
                type: "contains_any",
                values: [
                  "at Pine and First",
                  "at the corner of Pine and First",
                  "in front of the coffee shop",
                  "outside the coffee shop"
                ],
              },
              reply:
                "Perfect. I'll pick you up at that corner. What time do you need to leave?",
              nextStepId: "give_time",
              objectiveIds: ["give_pickup"],
              evidenceTags: ["pickup_location"],
              memoryUpdates: { pickupPoint: "Pine and First" },
            },
          ],
        },
        {
          id: "give_time",
          retryPrompt:
            "State the pickup time.",
          responses: [
            {
              id: "leave_now",
              rule: {
                type: "contains_any",
                values: [
                  "now",
                  "as soon as possible",
                  "can you come now",
                  "right now"
                ],
              },
              reply:
                "I can arrive in 6 minutes. The trip to the {{destination}} will take about {{estimatedTime}}.",
              nextStepId: "confirm_fare",
              objectiveIds: ["give_time"],
              evidenceTags: ["immediate_pickup", "conversation_memory_used"],
              memoryUpdates: { pickupTime: "now", driverEta: "6 minutes" },
            },
            {
              id: "scheduled_pickup",
              rule: {
                type: "contains_any",
                values: [
                  "at eight",
                  "at 8",
                  "in twenty minutes",
                  "in 20 minutes",
                  "at nine"
                ],
              },
              reply:
                "Perfect. I'll schedule the pickup for that time. The trip will take about {{estimatedTime}}.",
              nextStepId: "confirm_fare",
              objectiveIds: ["give_time"],
              evidenceTags: ["scheduled_pickup", "conversation_memory_used"],
              memoryUpdates: { pickupTime: "scheduled" },
            },
          ],
        },
        {
          id: "confirm_fare",
          retryPrompt:
            "Ask how much the ride will cost or confirm the price.",
          responses: [
            {
              id: "ask_price",
              rule: {
                type: "contains_any",
                values: [
                  "how much will it cost",
                  "how much is the ride",
                  "what is the price",
                  "what will the fare be"
                ],
              },
              reply:
                "The estimated fare is {{estimatedFare}}. You can pay by card or cash.",
              nextStepId: "choose_payment",
              objectiveIds: ["confirm_fare"],
              evidenceTags: ["fare_question", "conversation_memory_used"],
            },
            {
              id: "confirm_price",
              rule: {
                type: "contains_any",
                values: [
                  "the fare is",
                  "the price is",
                  "so it costs",
                  "that will be"
                ],
              },
              reply:
                "That's correct. The estimated fare is {{estimatedFare}}. How would you like to pay?",
              nextStepId: "choose_payment",
              objectiveIds: ["confirm_fare"],
              evidenceTags: ["fare_confirmation", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "choose_payment",
          retryPrompt:
            "Choose card or cash and confirm the ride.",
          responses: [
            {
              id: "card_payment",
              rule: {
                type: "contains_any",
                values: [
                  "i'll pay by card",
                  "ill pay by card",
                  "by card",
                  "with a card"
                ],
              },
              reply:
                "Perfect. I'll pick you up at {{pickupPoint}} and take you to the {{destination}}.",
              completeMission: true,
              objectiveIds: ["choose_payment"],
              evidenceTags: ["card_payment", "ride_confirmed", "conversation_memory_used"],
            },
            {
              id: "cash_payment",
              rule: {
                type: "contains_any",
                values: [
                  "i'll pay cash",
                  "ill pay cash",
                  "in cash",
                  "cash"
                ],
              },
              reply:
                "Perfect. I'll pick you up at {{pickupPoint}} and take you to the {{destination}}.",
              completeMission: true,
              objectiveIds: ["choose_payment"],
              evidenceTags: ["cash_payment", "ride_confirmed", "conversation_memory_used"],
            },
          ],
        },
      ],
    },
  },
};

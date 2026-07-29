import { ScenarioDefinition } from "../../services/scenario/types";

export const mission021Scenario: ScenarioDefinition = {
  missionIdPrefix: "021",
  title: "Use Public Transportation",
  speaker: "transit_staff",
  estimatedMinutes: 7,
  xp: 230,
  objectiveCount: 5,
  variants: {
    es: {
      opening:
        "Necesitas usar transporte público para llegar al centro. Pregunta qué ruta debes tomar.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "ask_route",
          retryPrompt:
            "Pregunta qué autobús o tren debes tomar.",
          responseSelection: "random_match",
          responses: [
            {
              id: "bus_route",
              rule: {
                type: "contains_any",
                values: [
                  "qué autobús",
                  "que autobus",
                  "qué bus",
                  "que bus",
                  "cómo llego al centro",
                  "como llego al centro"
                ],
              },
              reply:
                "Toma el autobús 12 hacia el centro. Sale de la parada de enfrente.",
              nextStepId: "ask_ticket",
              objectiveIds: ["ask_route"],
              evidenceTags: ["bus_route", "route_number"],
              memoryUpdates: {
                transitType: "autobús",
                routeNumber: "12",
                direction: "hacia el centro",
                boardingPoint: "la parada de enfrente",
                destinationStop: "Central Station",
                transferRequired: "no"
              },
            },
            {
              id: "train_route",
              rule: {
                type: "contains_any",
                values: [
                  "qué tren",
                  "que tren",
                  "qué línea",
                  "que linea",
                  "cómo llego al centro",
                  "como llego al centro"
                ],
              },
              reply:
                "Toma la línea azul hacia Downtown. El andén está abajo.",
              nextStepId: "ask_ticket",
              objectiveIds: ["ask_route"],
              evidenceTags: ["train_route", "line_color"],
              memoryUpdates: {
                transitType: "tren",
                routeNumber: "línea azul",
                direction: "hacia Downtown",
                boardingPoint: "el andén de abajo",
                destinationStop: "Central Station",
                transferRequired: "no"
              },
            },
            {
              id: "transfer_route",
              rule: {
                type: "contains_any",
                values: [
                  "cómo llego al museo",
                  "como llego al museo",
                  "qué ruta va al museo",
                  "que ruta va al museo",
                  "transporte al museo"
                ],
              },
              reply:
                "Toma el autobús 8 y cambia a la línea verde en Union Square.",
              nextStepId: "ask_ticket",
              objectiveIds: ["ask_route"],
              evidenceTags: ["transfer_route", "multi_leg_trip"],
              memoryUpdates: {
                transitType: "autobús y tren",
                routeNumber: "autobús 8",
                direction: "hacia Union Square",
                boardingPoint: "la parada principal",
                destinationStop: "Museum Stop",
                transferRequired: "sí, en Union Square"
              },
            },
          ],
        },
        {
          id: "ask_ticket",
          retryPrompt:
            "Pregunta cuánto cuesta el pasaje o dónde comprar el boleto.",
          responses: [
            {
              id: "ask_fare",
              rule: {
                type: "contains_any",
                values: [
                  "cuánto cuesta",
                  "cuanto cuesta",
                  "cuál es el precio",
                  "cual es el precio",
                  "cuánto vale",
                  "cuanto vale"
                ],
              },
              reply:
                "El pasaje cuesta $2.75. Puedes pagar con tarjeta, efectivo exacto o la aplicación.",
              nextStepId: "choose_payment",
              objectiveIds: ["ask_ticket"],
              evidenceTags: ["fare_question", "fare_2_75"],
              memoryUpdates: {
                fare: "$2.75"
              },
            },
            {
              id: "ask_where_buy",
              rule: {
                type: "contains_any",
                values: [
                  "dónde compro",
                  "donde compro",
                  "dónde puedo comprar",
                  "donde puedo comprar",
                  "cómo compro el boleto",
                  "como compro el boleto"
                ],
              },
              reply:
                "Puedes comprar un boleto de $2.75 en la máquina, en la aplicación o al abordar.",
              nextStepId: "choose_payment",
              objectiveIds: ["ask_ticket"],
              evidenceTags: ["ticket_purchase_question", "fare_2_75"],
              memoryUpdates: {
                fare: "$2.75"
              },
            },
          ],
        },
        {
          id: "choose_payment",
          retryPrompt:
            "Elige cómo vas a pagar.",
          responses: [
            {
              id: "pay_card",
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
                "Perfecto. Acerca la tarjeta al lector cuando subas al {{transitType}}.",
              nextStepId: "confirm_stop",
              objectiveIds: ["choose_payment"],
              evidenceTags: ["transit_card_payment", "conversation_memory_used"],
            },
            {
              id: "pay_cash",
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
                "Está bien. Necesitas $2.75 exactos; el conductor no da cambio.",
              nextStepId: "confirm_stop",
              objectiveIds: ["choose_payment"],
              evidenceTags: ["exact_cash_payment"],
            },
            {
              id: "pay_app",
              rule: {
                type: "contains_any",
                values: [
                  "usaré la aplicación",
                  "usare la aplicacion",
                  "con la aplicación",
                  "con la aplicacion",
                  "con la app"
                ],
              },
              reply:
                "Muy bien. Activa el boleto en la aplicación antes de abordar.",
              nextStepId: "confirm_stop",
              objectiveIds: ["choose_payment"],
              evidenceTags: ["mobile_ticket_payment"],
            },
          ],
        },
        {
          id: "confirm_stop",
          retryPrompt:
            "Pregunta dónde debes bajarte o si necesitas hacer transbordo.",
          responses: [
            {
              id: "ask_stop",
              rule: {
                type: "contains_any",
                values: [
                  "dónde me bajo",
                  "donde me bajo",
                  "en qué parada",
                  "en que parada",
                  "cuál es mi parada",
                  "cual es mi parada"
                ],
              },
              reply:
                "Bájate en {{destinationStop}}. El transbordo requerido es: {{transferRequired}}.",
              nextStepId: "repeat_trip",
              objectiveIds: ["confirm_stop"],
              evidenceTags: ["destination_stop_confirmed", "transfer_status"],
            },
            {
              id: "ask_transfer",
              rule: {
                type: "contains_any",
                values: [
                  "tengo que cambiar",
                  "necesito transbordo",
                  "hay que cambiar",
                  "tengo que hacer transbordo"
                ],
              },
              reply:
                "El transbordo requerido es: {{transferRequired}}. Tu parada final es {{destinationStop}}.",
              nextStepId: "repeat_trip",
              objectiveIds: ["confirm_stop"],
              evidenceTags: ["transfer_question", "destination_stop_confirmed"],
            },
          ],
        },
        {
          id: "repeat_trip",
          retryPrompt:
            "Repite la ruta y agradece.",
          responses: [
            {
              id: "complete_trip",
              rule: {
                type: "contains_any",
                values: [
                  "entendido",
                  "entonces tomo",
                  "primero tomo",
                  "perfecto, gracias",
                  "muchas gracias"
                ],
              },
              reply:
                "Correcto. Buen viaje.",
              completeMission: true,
              objectiveIds: ["repeat_trip"],
              evidenceTags: ["trip_summary", "polite_closing", "transit_complete"],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "You need to use public transportation to get downtown. Ask which route you should take.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "ask_route",
          retryPrompt:
            "Ask which bus or train you should take.",
          responseSelection: "random_match",
          responses: [
            {
              id: "bus_route",
              rule: {
                type: "contains_any",
                values: [
                  "which bus",
                  "what bus",
                  "how do i get downtown",
                  "how can i get downtown"
                ],
              },
              reply:
                "Take bus 12 toward downtown. It leaves from the stop across the street.",
              nextStepId: "ask_ticket",
              objectiveIds: ["ask_route"],
              evidenceTags: ["bus_route", "route_number"],
              memoryUpdates: {
                transitType: "bus",
                routeNumber: "12",
                direction: "toward downtown",
                boardingPoint: "the stop across the street",
                destinationStop: "Central Station",
                transferRequired: "no"
              },
            },
            {
              id: "train_route",
              rule: {
                type: "contains_any",
                values: [
                  "which train",
                  "what train",
                  "which line",
                  "how do i get downtown"
                ],
              },
              reply:
                "Take the Blue Line toward Downtown. The platform is downstairs.",
              nextStepId: "ask_ticket",
              objectiveIds: ["ask_route"],
              evidenceTags: ["train_route", "line_color"],
              memoryUpdates: {
                transitType: "train",
                routeNumber: "Blue Line",
                direction: "toward Downtown",
                boardingPoint: "the downstairs platform",
                destinationStop: "Central Station",
                transferRequired: "no"
              },
            },
            {
              id: "transfer_route",
              rule: {
                type: "contains_any",
                values: [
                  "how do i get to the museum",
                  "which route goes to the museum",
                  "public transportation to the museum",
                  "transit to the museum"
                ],
              },
              reply:
                "Take bus 8, then transfer to the Green Line at Union Square.",
              nextStepId: "ask_ticket",
              objectiveIds: ["ask_route"],
              evidenceTags: ["transfer_route", "multi_leg_trip"],
              memoryUpdates: {
                transitType: "bus and train",
                routeNumber: "bus 8",
                direction: "toward Union Square",
                boardingPoint: "the main stop",
                destinationStop: "Museum Stop",
                transferRequired: "yes, at Union Square"
              },
            },
          ],
        },
        {
          id: "ask_ticket",
          retryPrompt:
            "Ask how much the fare costs or where to buy a ticket.",
          responses: [
            {
              id: "ask_fare",
              rule: {
                type: "contains_any",
                values: [
                  "how much is the fare",
                  "how much does it cost",
                  "what is the fare",
                  "what does a ticket cost"
                ],
              },
              reply:
                "The fare is $2.75. You can pay by card, exact cash, or the transit app.",
              nextStepId: "choose_payment",
              objectiveIds: ["ask_ticket"],
              evidenceTags: ["fare_question", "fare_2_75"],
              memoryUpdates: {
                fare: "$2.75"
              },
            },
            {
              id: "ask_where_buy",
              rule: {
                type: "contains_any",
                values: [
                  "where can i buy a ticket",
                  "where do i buy a ticket",
                  "how do i buy a ticket",
                  "where can i pay"
                ],
              },
              reply:
                "You can buy a $2.75 ticket at the machine, in the app, or when you board.",
              nextStepId: "choose_payment",
              objectiveIds: ["ask_ticket"],
              evidenceTags: ["ticket_purchase_question", "fare_2_75"],
              memoryUpdates: {
                fare: "$2.75"
              },
            },
          ],
        },
        {
          id: "choose_payment",
          retryPrompt:
            "Choose how you will pay.",
          responses: [
            {
              id: "pay_card",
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
                "Perfect. Tap your card on the reader when you board the {{transitType}}.",
              nextStepId: "confirm_stop",
              objectiveIds: ["choose_payment"],
              evidenceTags: ["transit_card_payment", "conversation_memory_used"],
            },
            {
              id: "pay_cash",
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
                "That's fine. You need exactly $2.75 because the driver doesn't give change.",
              nextStepId: "confirm_stop",
              objectiveIds: ["choose_payment"],
              evidenceTags: ["exact_cash_payment"],
            },
            {
              id: "pay_app",
              rule: {
                type: "contains_any",
                values: [
                  "i'll use the app",
                  "ill use the app",
                  "with the app",
                  "transit app"
                ],
              },
              reply:
                "Great. Activate the ticket in the app before boarding.",
              nextStepId: "confirm_stop",
              objectiveIds: ["choose_payment"],
              evidenceTags: ["mobile_ticket_payment"],
            },
          ],
        },
        {
          id: "confirm_stop",
          retryPrompt:
            "Ask where to get off or whether you need to transfer.",
          responses: [
            {
              id: "ask_stop",
              rule: {
                type: "contains_any",
                values: [
                  "where do i get off",
                  "which stop",
                  "what is my stop",
                  "where should i get off"
                ],
              },
              reply:
                "Get off at {{destinationStop}}. Transfer required: {{transferRequired}}.",
              nextStepId: "repeat_trip",
              objectiveIds: ["confirm_stop"],
              evidenceTags: ["destination_stop_confirmed", "transfer_status"],
            },
            {
              id: "ask_transfer",
              rule: {
                type: "contains_any",
                values: [
                  "do i need to transfer",
                  "do i have to change",
                  "is there a transfer",
                  "where do i transfer"
                ],
              },
              reply:
                "Transfer required: {{transferRequired}}. Your final stop is {{destinationStop}}.",
              nextStepId: "repeat_trip",
              objectiveIds: ["confirm_stop"],
              evidenceTags: ["transfer_question", "destination_stop_confirmed"],
            },
          ],
        },
        {
          id: "repeat_trip",
          retryPrompt:
            "Repeat the route and thank the staff member.",
          responses: [
            {
              id: "complete_trip",
              rule: {
                type: "contains_any",
                values: [
                  "got it",
                  "so i take",
                  "first i take",
                  "perfect, thank you",
                  "thank you very much"
                ],
              },
              reply:
                "That's correct. Have a good trip.",
              completeMission: true,
              objectiveIds: ["repeat_trip"],
              evidenceTags: ["trip_summary", "polite_closing", "transit_complete"],
            },
          ],
        },
      ],
    },
  },
};

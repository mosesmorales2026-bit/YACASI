import { ScenarioDefinition } from "../../services/scenario/types";

export const mission013Scenario: ScenarioDefinition = {
  missionIdPrefix: "013",
  title: "Ask if Something Is in Stock",
  speaker: "staff",
  estimatedMinutes: 7,
  xp: 200,
  objectiveCount: 4,
  variants: {
    es: {
      opening:
        "Buscas una cafetera específica, pero no está en el estante. Pregunta si todavía está disponible.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "ask_stock",
          retryPrompt:
            "Pregunta por disponibilidad, por ejemplo: “Disculpe, ¿tienen esta cafetera disponible?”",
          responseSelection: "random_match",
          responses: [
            {
              id: "sold_out",
              rule: { type: "contains_any", values: ["cafetera", "disponible", "en existencia", "en stock"] },
              reply:
                "Lo siento, la cafetera está agotada en este momento. Podemos revisar otra tienda.",
              nextStepId: "respond_to_status",
              objectiveIds: ["ask_stock"],
              evidenceTags: ["stock_question", "sold_out_branch"],
              memoryUpdates: {
                requestedItem: "cafetera",
                availabilityStatus: "agotada",
              },
            },
            {
              id: "back_room",
              rule: { type: "contains_any", values: ["cafetera", "disponible", "en existencia", "en stock"] },
              reply:
                "No veo la cafetera en el estante, pero puede quedar una en el almacén. ¿Quieres que revise?",
              nextStepId: "respond_to_status",
              objectiveIds: ["ask_stock"],
              evidenceTags: ["stock_question", "back_room_branch"],
              memoryUpdates: {
                requestedItem: "cafetera",
                availabilityStatus: "en el almacén",
              },
            },
            {
              id: "available_tomorrow",
              rule: { type: "contains_any", values: ["cafetera", "disponible", "en existencia", "en stock"] },
              reply:
                "La cafetera está agotada hoy, pero recibiremos más mañana por la tarde.",
              nextStepId: "respond_to_status",
              objectiveIds: ["ask_stock"],
              evidenceTags: ["stock_question", "tomorrow_branch"],
              memoryUpdates: {
                requestedItem: "cafetera",
                availabilityStatus: "disponible mañana",
              },
            },
            {
              id: "discontinued",
              rule: { type: "contains_any", values: ["cafetera", "disponible", "en existencia", "en stock"] },
              reply:
                "Ese modelo de cafetera fue descontinuado, pero tenemos un modelo nuevo parecido.",
              nextStepId: "respond_to_status",
              objectiveIds: ["ask_stock"],
              evidenceTags: ["stock_question", "discontinued_branch"],
              memoryUpdates: {
                requestedItem: "cafetera",
                availabilityStatus: "descontinuada",
              },
            },
            {
              id: "one_left",
              rule: { type: "contains_any", values: ["cafetera", "disponible", "en existencia", "en stock"] },
              reply:
                "Sí. Solo queda una cafetera y está en la vitrina de servicio al cliente.",
              nextStepId: "respond_to_status",
              objectiveIds: ["ask_stock"],
              evidenceTags: ["stock_question", "one_left_branch"],
              memoryUpdates: {
                requestedItem: "cafetera",
                availabilityStatus: "solo queda una",
              },
            },
          ],
        },
        {
          id: "respond_to_status",
          retryPrompt:
            "Responde a la información y haz una pregunta de seguimiento.",
          responses: [
            {
              id: "ask_alternative",
              rule: {
                type: "contains_any",
                values: [
                  "otra tienda",
                  "otro modelo",
                  "algo parecido",
                  "qué recomienda",
                  "que recomienda",
                ],
              },
              reply:
                "Sí. Puedo ayudarte a buscar otra {{requestedItem}} parecida. ¿Prefieres una más barata o una con mejor garantía?",
              nextStepId: "state_preference",
              objectiveIds: ["respond_to_availability"],
              evidenceTags: ["alternative_request", "conversation_memory_used"],
            },
            {
              id: "ask_employee_to_check",
              rule: {
                type: "contains_any",
                values: [
                  "puede revisar",
                  "revise por favor",
                  "sí, revise",
                  "si, revise",
                  "puede buscar",
                ],
              },
              reply:
                "Claro. Revisaré si queda una {{requestedItem}}. Mientras tanto, ¿prefieres una más barata o una con mejor garantía?",
              nextStepId: "state_preference",
              objectiveIds: ["respond_to_availability"],
              evidenceTags: ["back_room_request", "conversation_memory_used"],
            },
            {
              id: "ask_when",
              rule: {
                type: "contains_any",
                values: [
                  "a qué hora",
                  "a que hora",
                  "cuándo llega",
                  "cuando llega",
                  "mañana",
                ],
              },
              reply:
                "La próxima entrega de {{requestedItem}} llegará mañana después de las 2:00 p. m. ¿Quieres una alternativa hoy?",
              nextStepId: "state_preference",
              objectiveIds: ["respond_to_availability"],
              evidenceTags: ["restock_question", "conversation_memory_used"],
            },
            {
              id: "reserve_or_take_it",
              rule: {
                type: "contains_any",
                values: [
                  "me la llevo",
                  "puede guardarla",
                  "quiero esa",
                  "voy a comprarla",
                ],
              },
              reply:
                "Perfecto. Apartaré la {{requestedItem}} para ti. ¿Buscas el precio más bajo o la mejor garantía?",
              nextStepId: "state_preference",
              objectiveIds: ["respond_to_availability"],
              evidenceTags: ["purchase_intent", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "state_preference",
          retryPrompt:
            "Di tu preferencia, por ejemplo: “Prefiero una más barata.”",
          responses: [
            {
              id: "prefer_lower_price",
              rule: {
                type: "contains_any",
                values: ["más barata", "mas barata", "menor precio", "cueste menos"],
              },
              reply:
                "Entendido. Te mostraré la opción de menor precio disponible.",
              nextStepId: "close_interaction",
              objectiveIds: ["state_preference"],
              evidenceTags: ["price_preference"],
            },
            {
              id: "prefer_warranty",
              rule: {
                type: "contains_any",
                values: ["mejor garantía", "mejor garantia", "más garantía", "mas garantia", "dure más", "dure mas"],
              },
              reply:
                "Entendido. Te mostraré la opción con la mejor garantía.",
              nextStepId: "close_interaction",
              objectiveIds: ["state_preference"],
              evidenceTags: ["quality_preference"],
            },
          ],
        },
        {
          id: "close_interaction",
          retryPrompt:
            "Agradece y cierra la conversación.",
          responses: [
            {
              id: "valid_closing",
              rule: {
                type: "contains_any",
                values: ["gracias", "muchas gracias", "perfecto", "se lo agradezco"],
              },
              reply:
                "Con gusto. Vamos a encontrar la mejor opción para ti.",
              completeMission: true,
              objectiveIds: ["close_interaction"],
              evidenceTags: ["social_closing", "stock_conversation_complete"],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "You're looking for a specific coffee maker, but it isn't on the shelf. Ask whether it's still available.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "ask_stock",
          retryPrompt:
            "Ask about availability, for example: “Excuse me, do you have this coffee maker in stock?”",
          responseSelection: "random_match",
          responses: [
            {
              id: "sold_out",
              rule: { type: "contains_any", values: ["coffee maker", "available", "in stock", "have this"] },
              reply:
                "I'm sorry, the coffee maker is sold out right now. We can check another store.",
              nextStepId: "respond_to_status",
              objectiveIds: ["ask_stock"],
              evidenceTags: ["stock_question", "sold_out_branch"],
              memoryUpdates: {
                requestedItem: "coffee maker",
                availabilityStatus: "sold out",
              },
            },
            {
              id: "back_room",
              rule: { type: "contains_any", values: ["coffee maker", "available", "in stock", "have this"] },
              reply:
                "I don't see the coffee maker on the shelf, but there may be one in the back. Would you like me to check?",
              nextStepId: "respond_to_status",
              objectiveIds: ["ask_stock"],
              evidenceTags: ["stock_question", "back_room_branch"],
              memoryUpdates: {
                requestedItem: "coffee maker",
                availabilityStatus: "possibly in the back",
              },
            },
            {
              id: "available_tomorrow",
              rule: { type: "contains_any", values: ["coffee maker", "available", "in stock", "have this"] },
              reply:
                "The coffee maker is sold out today, but we'll receive more tomorrow afternoon.",
              nextStepId: "respond_to_status",
              objectiveIds: ["ask_stock"],
              evidenceTags: ["stock_question", "tomorrow_branch"],
              memoryUpdates: {
                requestedItem: "coffee maker",
                availabilityStatus: "available tomorrow",
              },
            },
            {
              id: "discontinued",
              rule: { type: "contains_any", values: ["coffee maker", "available", "in stock", "have this"] },
              reply:
                "That coffee maker model was discontinued, but we have a similar new model.",
              nextStepId: "respond_to_status",
              objectiveIds: ["ask_stock"],
              evidenceTags: ["stock_question", "discontinued_branch"],
              memoryUpdates: {
                requestedItem: "coffee maker",
                availabilityStatus: "discontinued",
              },
            },
            {
              id: "one_left",
              rule: { type: "contains_any", values: ["coffee maker", "available", "in stock", "have this"] },
              reply:
                "Yes. There's only one coffee maker left, and it's at the customer-service counter.",
              nextStepId: "respond_to_status",
              objectiveIds: ["ask_stock"],
              evidenceTags: ["stock_question", "one_left_branch"],
              memoryUpdates: {
                requestedItem: "coffee maker",
                availabilityStatus: "one left",
              },
            },
          ],
        },
        {
          id: "respond_to_status",
          retryPrompt:
            "Respond to the information and ask a follow-up question.",
          responses: [
            {
              id: "ask_alternative",
              rule: {
                type: "contains_any",
                values: ["another store", "another model", "something similar", "what do you recommend"],
              },
              reply:
                "Yes. I can help you find a similar {{requestedItem}}. Would you prefer a lower price or a better warranty?",
              nextStepId: "state_preference",
              objectiveIds: ["respond_to_availability"],
              evidenceTags: ["alternative_request", "conversation_memory_used"],
            },
            {
              id: "ask_employee_to_check",
              rule: {
                type: "contains_any",
                values: ["can you check", "please check", "could you look", "check the back"],
              },
              reply:
                "Of course. I'll check whether we have a {{requestedItem}} left. Meanwhile, would you prefer a lower price or a better warranty?",
              nextStepId: "state_preference",
              objectiveIds: ["respond_to_availability"],
              evidenceTags: ["back_room_request", "conversation_memory_used"],
            },
            {
              id: "ask_when",
              rule: {
                type: "contains_any",
                values: ["what time", "when will it arrive", "when is it coming", "tomorrow"],
              },
              reply:
                "The next {{requestedItem}} shipment will arrive tomorrow after 2:00 p.m. Would you like an alternative today?",
              nextStepId: "state_preference",
              objectiveIds: ["respond_to_availability"],
              evidenceTags: ["restock_question", "conversation_memory_used"],
            },
            {
              id: "reserve_or_take_it",
              rule: {
                type: "contains_any",
                values: ["i'll take it", "ill take it", "can you hold it", "i want that one", "i'll buy it"],
              },
              reply:
                "Perfect. I'll hold the {{requestedItem}} for you. Are you looking for the lowest price or the best warranty?",
              nextStepId: "state_preference",
              objectiveIds: ["respond_to_availability"],
              evidenceTags: ["purchase_intent", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "state_preference",
          retryPrompt:
            "State your preference, for example: “I'd prefer a cheaper one.”",
          responses: [
            {
              id: "prefer_lower_price",
              rule: {
                type: "contains_any",
                values: ["cheaper", "lower price", "costs less", "least expensive"],
              },
              reply:
                "Understood. I'll show you the lowest-priced option available.",
              nextStepId: "close_interaction",
              objectiveIds: ["state_preference"],
              evidenceTags: ["price_preference"],
            },
            {
              id: "prefer_warranty",
              rule: {
                type: "contains_any",
                values: ["better warranty", "longer warranty", "lasts longer", "better quality"],
              },
              reply:
                "Understood. I'll show you the option with the best warranty.",
              nextStepId: "close_interaction",
              objectiveIds: ["state_preference"],
              evidenceTags: ["quality_preference"],
            },
          ],
        },
        {
          id: "close_interaction",
          retryPrompt:
            "Thank the employee and close the conversation.",
          responses: [
            {
              id: "valid_closing",
              rule: {
                type: "contains_any",
                values: ["thank you", "thanks", "perfect", "i appreciate it"],
              },
              reply:
                "You're welcome. We'll find the best option for you.",
              completeMission: true,
              objectiveIds: ["close_interaction"],
              evidenceTags: ["social_closing", "stock_conversation_complete"],
            },
          ],
        },
      ],
    },
  },
};

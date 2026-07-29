import { ScenarioDefinition } from "../../services/scenario/types";

export const mission019Scenario: ScenarioDefinition = {
  missionIdPrefix: "019",
  title: "Ask for Directions",
  speaker: "local",
  estimatedMinutes: 6,
  xp: 210,
  objectiveCount: 5,
  variants: {
    es: {
      opening:
        "Estás caminando por una zona nueva. Pregúntale a una persona cómo llegar a un lugar cercano.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "ask_directions",
          retryPrompt:
            "Pregunta cómo llegar, por ejemplo: “Disculpe, ¿cómo llego a la estación de tren?”",
          responseSelection: "random_match",
          responses: [
            {
              id: "train_station_route",
              rule: { type: "contains_any", values: ["cómo llego", "como llego", "dónde está", "donde esta", "cómo puedo llegar", "como puedo llegar"] },
              reply:
                "Sigue derecho dos cuadras y gira a la izquierda en el banco. La estación está al lado de la farmacia.",
              nextStepId: "confirm_landmark",
              objectiveIds: ["ask_directions"],
              evidenceTags: ["direction_question", "train_station_route"],
              memoryUpdates: { destination: "estación de tren", turn: "izquierda", landmark: "banco", finalLandmark: "farmacia", walkTime: "siete minutos" },
            },
            {
              id: "museum_route",
              rule: { type: "contains_any", values: ["cómo llego", "como llego", "dónde está", "donde esta", "cómo puedo llegar", "como puedo llegar"] },
              reply:
                "Camina una cuadra y gira a la derecha después del café. El museo está frente al parque.",
              nextStepId: "confirm_landmark",
              objectiveIds: ["ask_directions"],
              evidenceTags: ["direction_question", "museum_route"],
              memoryUpdates: { destination: "museo", turn: "derecha", landmark: "café", finalLandmark: "parque", walkTime: "cinco minutos" },
            },
            {
              id: "bus_stop_route",
              rule: { type: "contains_any", values: ["cómo llego", "como llego", "dónde está", "donde esta", "cómo puedo llegar", "como puedo llegar"] },
              reply:
                "Cruza la calle, sigue derecho hasta el hotel y gira a la derecha. La parada está delante del supermercado.",
              nextStepId: "confirm_landmark",
              objectiveIds: ["ask_directions"],
              evidenceTags: ["direction_question", "bus_stop_route"],
              memoryUpdates: { destination: "parada de autobús", turn: "derecha", landmark: "hotel", finalLandmark: "supermercado", walkTime: "tres minutos" },
            },
          ],
        },
        {
          id: "confirm_landmark",
          retryPrompt:
            "Confirma una parte de la ruta o pide que la repitan.",
          responses: [
            {
              id: "confirm_route",
              rule: { type: "contains_any", values: ["giro a la izquierda", "giro a la derecha", "en el banco", "después del café", "despues del cafe", "hasta el hotel", "correcto", "¿verdad?", "verdad"] },
              reply:
                "Sí, correcto. Después del punto de referencia, gira a la {{turn}}.",
              nextStepId: "ask_distance",
              objectiveIds: ["confirm_landmark"],
              evidenceTags: ["route_confirmation", "conversation_memory_used"],
            },
            {
              id: "request_repetition",
              rule: { type: "contains_any", values: ["puede repetir", "puede repetirlo", "más despacio", "mas despacio", "no entendí", "no entendi"] },
              reply:
                "Claro. Sigue hasta el {{landmark}}, gira a la {{turn}} y busca el {{finalLandmark}}.",
              nextStepId: "ask_distance",
              objectiveIds: ["request_clarification"],
              evidenceTags: ["clarification_request", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "ask_distance",
          retryPrompt:
            "Pregunta cuánto tiempo se tarda caminando.",
          responses: [
            {
              id: "ask_walk_time",
              rule: { type: "contains_any", values: ["cuánto se tarda", "cuanto se tarda", "cuántos minutos", "cuantos minutos", "está lejos", "esta lejos", "a pie"] },
              reply:
                "Está cerca. Son aproximadamente {{walkTime}} a pie.",
              nextStepId: "repeat_key_direction",
              objectiveIds: ["ask_distance"],
              evidenceTags: ["distance_question", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "repeat_key_direction",
          retryPrompt:
            "Repite la dirección principal para confirmar que entendiste.",
          responses: [
            {
              id: "repeat_turn",
              rule: { type: "contains_any", values: ["sigo derecho", "giro a la izquierda", "giro a la derecha", "busco el banco", "busco el café", "busco el cafe", "busco el hotel"] },
              reply:
                "Exactamente. Luego verás la {{destination}} cerca del {{finalLandmark}}.",
              nextStepId: "close_conversation",
              objectiveIds: ["repeat_key_direction"],
              evidenceTags: ["direction_repetition", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "close_conversation",
          retryPrompt:
            "Agradece la ayuda y despídete.",
          responses: [
            {
              id: "polite_close",
              rule: { type: "contains_any", values: ["muchas gracias", "gracias por su ayuda", "gracias", "que tenga buen día", "que tenga buen dia"] },
              reply:
                "De nada. Que tengas buen viaje.",
              completeMission: true,
              objectiveIds: ["close_conversation"],
              evidenceTags: ["polite_closing", "directions_mission_complete"],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "You're walking through a new area. Ask someone how to reach a nearby place.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "ask_directions",
          retryPrompt:
            "Ask how to get there, for example: “Excuse me, how do I get to the train station?”",
          responseSelection: "random_match",
          responses: [
            {
              id: "train_station_route",
              rule: { type: "contains_any", values: ["how do i get", "where is", "how can i get", "directions to"] },
              reply:
                "Go straight for two blocks and turn left at the bank. The station is next to the pharmacy.",
              nextStepId: "confirm_landmark",
              objectiveIds: ["ask_directions"],
              evidenceTags: ["direction_question", "train_station_route"],
              memoryUpdates: { destination: "train station", turn: "left", landmark: "bank", finalLandmark: "pharmacy", walkTime: "seven minutes" },
            },
            {
              id: "museum_route",
              rule: { type: "contains_any", values: ["how do i get", "where is", "how can i get", "directions to"] },
              reply:
                "Walk one block and turn right after the café. The museum is across from the park.",
              nextStepId: "confirm_landmark",
              objectiveIds: ["ask_directions"],
              evidenceTags: ["direction_question", "museum_route"],
              memoryUpdates: { destination: "museum", turn: "right", landmark: "café", finalLandmark: "park", walkTime: "five minutes" },
            },
            {
              id: "bus_stop_route",
              rule: { type: "contains_any", values: ["how do i get", "where is", "how can i get", "directions to"] },
              reply:
                "Cross the street, continue to the hotel, and turn right. The bus stop is in front of the supermarket.",
              nextStepId: "confirm_landmark",
              objectiveIds: ["ask_directions"],
              evidenceTags: ["direction_question", "bus_stop_route"],
              memoryUpdates: { destination: "bus stop", turn: "right", landmark: "hotel", finalLandmark: "supermarket", walkTime: "three minutes" },
            },
          ],
        },
        {
          id: "confirm_landmark",
          retryPrompt:
            "Confirm part of the route or ask the person to repeat it.",
          responses: [
            {
              id: "confirm_route",
              rule: { type: "contains_any", values: ["turn left", "turn right", "at the bank", "after the café", "after the cafe", "to the hotel", "is that right", "correct"] },
              reply:
                "Yes, that's right. After the landmark, turn {{turn}}.",
              nextStepId: "ask_distance",
              objectiveIds: ["confirm_landmark"],
              evidenceTags: ["route_confirmation", "conversation_memory_used"],
            },
            {
              id: "request_repetition",
              rule: { type: "contains_any", values: ["can you repeat", "could you repeat", "more slowly", "i didn't understand", "i didnt understand"] },
              reply:
                "Of course. Continue to the {{landmark}}, turn {{turn}}, and look for the {{finalLandmark}}.",
              nextStepId: "ask_distance",
              objectiveIds: ["request_clarification"],
              evidenceTags: ["clarification_request", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "ask_distance",
          retryPrompt:
            "Ask how long it takes to walk there.",
          responses: [
            {
              id: "ask_walk_time",
              rule: { type: "contains_any", values: ["how long", "how many minutes", "is it far", "walking", "on foot"] },
              reply:
                "It's nearby. It's about {{walkTime}} on foot.",
              nextStepId: "repeat_key_direction",
              objectiveIds: ["ask_distance"],
              evidenceTags: ["distance_question", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "repeat_key_direction",
          retryPrompt:
            "Repeat the main direction to confirm that you understood.",
          responses: [
            {
              id: "repeat_turn",
              rule: { type: "contains_any", values: ["go straight", "turn left", "turn right", "look for the bank", "look for the café", "look for the cafe", "look for the hotel"] },
              reply:
                "Exactly. Then you'll see the {{destination}} near the {{finalLandmark}}.",
              nextStepId: "close_conversation",
              objectiveIds: ["repeat_key_direction"],
              evidenceTags: ["direction_repetition", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "close_conversation",
          retryPrompt:
            "Thank the person and say goodbye.",
          responses: [
            {
              id: "polite_close",
              rule: { type: "contains_any", values: ["thank you very much", "thanks for your help", "thank you", "thanks", "have a good day"] },
              reply:
                "You're welcome. Have a safe trip.",
              completeMission: true,
              objectiveIds: ["close_conversation"],
              evidenceTags: ["polite_closing", "directions_mission_complete"],
            },
          ],
        },
      ],
    },
  },
};

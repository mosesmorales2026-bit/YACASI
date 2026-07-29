import { ScenarioDefinition } from "../../services/scenario/types";

export const mission020Scenario: ScenarioDefinition = {
  missionIdPrefix: "020",
  title: "Follow Two-Step Directions",
  speaker: "local",
  estimatedMinutes: 7,
  xp: 220,
  objectiveCount: 5,
  variants: {
    es: {
      opening:
        "Estás caminando por una ciudad nueva. Una persona te dará instrucciones de dos pasos. Escucha y confirma la ruta.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "ask_destination",
          retryPrompt:
            "Pregunta cómo llegar, por ejemplo: “Disculpe, ¿cómo llego a la farmacia?”",
          responseSelection: "random_match",
          responses: [
            {
              id: "pharmacy_route",
              rule: {
                type: "contains_any",
                values: [
                  "cómo llego a la farmacia",
                  "como llego a la farmacia",
                  "dónde está la farmacia",
                  "donde esta la farmacia",
                  "busco la farmacia"
                ],
              },
              reply:
                "Sigue derecho dos cuadras y luego gira a la izquierda en la calle Pine.",
              nextStepId: "confirm_first_route",
              objectiveIds: ["ask_destination"],
              evidenceTags: ["destination_request", "two_step_route"],
              memoryUpdates: {
                destination: "farmacia",
                firstStep: "seguir derecho dos cuadras",
                secondStep: "girar a la izquierda en la calle Pine",
                landmark: "calle Pine"
              },
            },
            {
              id: "library_route",
              rule: {
                type: "contains_any",
                values: [
                  "cómo llego a la biblioteca",
                  "como llego a la biblioteca",
                  "dónde está la biblioteca",
                  "donde esta la biblioteca",
                  "busco la biblioteca"
                ],
              },
              reply:
                "Cruza la calle y después gira a la derecha junto al banco.",
              nextStepId: "confirm_first_route",
              objectiveIds: ["ask_destination"],
              evidenceTags: ["destination_request", "two_step_route"],
              memoryUpdates: {
                destination: "biblioteca",
                firstStep: "cruzar la calle",
                secondStep: "girar a la derecha junto al banco",
                landmark: "banco"
              },
            },
            {
              id: "hotel_route",
              rule: {
                type: "contains_any",
                values: [
                  "cómo llego al hotel",
                  "como llego al hotel",
                  "dónde está el hotel",
                  "donde esta el hotel",
                  "busco el hotel"
                ],
              },
              reply:
                "Gira a la derecha en el semáforo y luego camina hasta el parque.",
              nextStepId: "confirm_first_route",
              objectiveIds: ["ask_destination"],
              evidenceTags: ["destination_request", "two_step_route"],
              memoryUpdates: {
                destination: "hotel",
                firstStep: "girar a la derecha en el semáforo",
                secondStep: "caminar hasta el parque",
                landmark: "parque"
              },
            },
          ],
        },
        {
          id: "confirm_first_route",
          retryPrompt:
            "Confirma que entendiste el primer paso o pide que lo repitan.",
          responses: [
            {
              id: "confirm_understanding",
              rule: {
                type: "contains_any",
                values: [
                  "entendido",
                  "sí, entiendo",
                  "si, entiendo",
                  "primero",
                  "déjeme confirmar",
                  "dejeme confirmar"
                ],
              },
              reply:
                "Correcto. ¿Puedes repetir los dos pasos?",
              nextStepId: "repeat_route",
              objectiveIds: ["confirm_or_clarify"],
              evidenceTags: ["route_confirmation"],
            },
            {
              id: "ask_repeat",
              rule: {
                type: "contains_any",
                values: [
                  "puede repetir",
                  "repita por favor",
                  "más despacio",
                  "mas despacio",
                  "no entendí",
                  "no entendi"
                ],
              },
              reply:
                "Claro: primero {{firstStep}}. Después, {{secondStep}}.",
              nextStepId: "repeat_route",
              objectiveIds: ["confirm_or_clarify"],
              evidenceTags: ["clarification_requested", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "repeat_route",
          retryPrompt:
            "Repite ambos pasos usando “primero” y “después”.",
          responses: [
            {
              id: "repeat_both_steps",
              rule: {
                type: "contains_any",
                values: [
                  "primero",
                  "después",
                  "despues",
                  "luego"
                ],
              },
              reply:
                "Muy bien. Sí, esa es la ruta correcta hacia la {{destination}}.",
              nextStepId: "ask_distance",
              objectiveIds: ["repeat_two_steps"],
              evidenceTags: ["two_steps_repeated", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "ask_distance",
          retryPrompt:
            "Pregunta cuánto tiempo toma caminar.",
          responses: [
            {
              id: "ask_walking_time",
              rule: {
                type: "contains_any",
                values: [
                  "cuánto tiempo",
                  "cuanto tiempo",
                  "cuánto se tarda",
                  "cuanto se tarda",
                  "está lejos",
                  "esta lejos",
                  "a cuántos minutos",
                  "a cuantos minutos"
                ],
              },
              reply:
                "Está a unos ocho minutos caminando. Verás el {{landmark}} antes de llegar.",
              nextStepId: "final_confirmation",
              objectiveIds: ["ask_distance"],
              evidenceTags: ["walking_time_question", "landmark_reinforced"],
            },
          ],
        },
        {
          id: "final_confirmation",
          retryPrompt:
            "Confirma la ruta y agradece.",
          responses: [
            {
              id: "complete_route",
              rule: {
                type: "contains_any",
                values: [
                  "perfecto, gracias",
                  "muchas gracias",
                  "ya entiendo",
                  "gracias por la ayuda",
                  "entendido, gracias"
                ],
              },
              reply:
                "Con gusto. Que tengas buen viaje.",
              completeMission: true,
              objectiveIds: ["final_confirmation"],
              evidenceTags: ["polite_closing", "directions_complete"],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "You're walking through a new city. A local will give you two-step directions. Listen and confirm the route.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "ask_destination",
          retryPrompt:
            "Ask how to get somewhere, for example: “Excuse me, how do I get to the pharmacy?”",
          responseSelection: "random_match",
          responses: [
            {
              id: "pharmacy_route",
              rule: {
                type: "contains_any",
                values: [
                  "how do i get to the pharmacy",
                  "where is the pharmacy",
                  "i'm looking for the pharmacy",
                  "im looking for the pharmacy"
                ],
              },
              reply:
                "Go straight for two blocks, then turn left on Pine Street.",
              nextStepId: "confirm_first_route",
              objectiveIds: ["ask_destination"],
              evidenceTags: ["destination_request", "two_step_route"],
              memoryUpdates: {
                destination: "pharmacy",
                firstStep: "go straight for two blocks",
                secondStep: "turn left on Pine Street",
                landmark: "Pine Street"
              },
            },
            {
              id: "library_route",
              rule: {
                type: "contains_any",
                values: [
                  "how do i get to the library",
                  "where is the library",
                  "i'm looking for the library",
                  "im looking for the library"
                ],
              },
              reply:
                "Cross the street, then turn right next to the bank.",
              nextStepId: "confirm_first_route",
              objectiveIds: ["ask_destination"],
              evidenceTags: ["destination_request", "two_step_route"],
              memoryUpdates: {
                destination: "library",
                firstStep: "cross the street",
                secondStep: "turn right next to the bank",
                landmark: "bank"
              },
            },
            {
              id: "hotel_route",
              rule: {
                type: "contains_any",
                values: [
                  "how do i get to the hotel",
                  "where is the hotel",
                  "i'm looking for the hotel",
                  "im looking for the hotel"
                ],
              },
              reply:
                "Turn right at the traffic light, then walk until you reach the park.",
              nextStepId: "confirm_first_route",
              objectiveIds: ["ask_destination"],
              evidenceTags: ["destination_request", "two_step_route"],
              memoryUpdates: {
                destination: "hotel",
                firstStep: "turn right at the traffic light",
                secondStep: "walk until you reach the park",
                landmark: "park"
              },
            },
          ],
        },
        {
          id: "confirm_first_route",
          retryPrompt:
            "Confirm that you understood the first step or ask for repetition.",
          responses: [
            {
              id: "confirm_understanding",
              rule: {
                type: "contains_any",
                values: [
                  "i understand",
                  "got it",
                  "okay",
                  "let me confirm",
                  "first"
                ],
              },
              reply:
                "Correct. Can you repeat both steps?",
              nextStepId: "repeat_route",
              objectiveIds: ["confirm_or_clarify"],
              evidenceTags: ["route_confirmation"],
            },
            {
              id: "ask_repeat",
              rule: {
                type: "contains_any",
                values: [
                  "can you repeat",
                  "please repeat",
                  "more slowly",
                  "i didn't understand",
                  "i didnt understand"
                ],
              },
              reply:
                "Of course: first, {{firstStep}}. After that, {{secondStep}}.",
              nextStepId: "repeat_route",
              objectiveIds: ["confirm_or_clarify"],
              evidenceTags: ["clarification_requested", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "repeat_route",
          retryPrompt:
            "Repeat both steps using “first” and “then.”",
          responses: [
            {
              id: "repeat_both_steps",
              rule: {
                type: "contains_any",
                values: [
                  "first",
                  "then",
                  "after that",
                  "next"
                ],
              },
              reply:
                "Very good. Yes, that's the correct route to the {{destination}}.",
              nextStepId: "ask_distance",
              objectiveIds: ["repeat_two_steps"],
              evidenceTags: ["two_steps_repeated", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "ask_distance",
          retryPrompt:
            "Ask how long it takes to walk there.",
          responses: [
            {
              id: "ask_walking_time",
              rule: {
                type: "contains_any",
                values: [
                  "how long",
                  "how many minutes",
                  "is it far",
                  "how long does it take"
                ],
              },
              reply:
                "It's about an eight-minute walk. You'll see the {{landmark}} before you arrive.",
              nextStepId: "final_confirmation",
              objectiveIds: ["ask_distance"],
              evidenceTags: ["walking_time_question", "landmark_reinforced"],
            },
          ],
        },
        {
          id: "final_confirmation",
          retryPrompt:
            "Confirm the route and thank the person.",
          responses: [
            {
              id: "complete_route",
              rule: {
                type: "contains_any",
                values: [
                  "perfect, thank you",
                  "thank you very much",
                  "i understand now",
                  "thanks for your help",
                  "got it, thanks"
                ],
              },
              reply:
                "You're welcome. Have a safe trip.",
              completeMission: true,
              objectiveIds: ["final_confirmation"],
              evidenceTags: ["polite_closing", "directions_complete"],
            },
          ],
        },
      ],
    },
  },
};

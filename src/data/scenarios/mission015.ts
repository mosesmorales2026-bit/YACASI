import { ScenarioDefinition } from "../../services/scenario/types";

export const mission015Scenario: ScenarioDefinition = {
  missionIdPrefix: "015",
  title: "Choose a Size",
  speaker: "staff",
  estimatedMinutes: 5,
  xp: 180,
  objectiveCount: 4,
  variants: {
    es: {
      opening:
        "Quieres comprar una camisa, pero necesitas encontrar la talla correcta. Pregunta por una talla mediana.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "ask_for_size",
          retryPrompt:
            "Pregunta por la talla, por ejemplo: “Disculpe, ¿tienen esta camisa en talla mediana?”",
          responseSelection: "random_match",
          responses: [
            {
              id: "medium_available",
              rule: {
                type: "contains_any",
                values: [
                  "talla mediana",
                  "mediana",
                  "talla m",
                  "en mediano",
                ],
              },
              reply:
                "Sí, tenemos la camisa en talla mediana. ¿Quieres probártela?",
              nextStepId: "respond_to_try_on",
              objectiveIds: ["ask_for_size"],
              evidenceTags: ["size_question", "medium_available"],
              memoryUpdates: {
                item: "camisa",
                requestedSize: "mediana",
                availableSize: "mediana",
              },
            },
            {
              id: "medium_unavailable_large_available",
              rule: {
                type: "contains_any",
                values: [
                  "talla mediana",
                  "mediana",
                  "talla m",
                  "en mediano",
                ],
              },
              reply:
                "La talla mediana está agotada, pero tenemos una talla grande. ¿Quieres probártela?",
              nextStepId: "respond_to_try_on",
              objectiveIds: ["ask_for_size"],
              evidenceTags: ["size_question", "medium_unavailable"],
              memoryUpdates: {
                item: "camisa",
                requestedSize: "mediana",
                availableSize: "grande",
              },
            },
            {
              id: "medium_unavailable_small_available",
              rule: {
                type: "contains_any",
                values: [
                  "talla mediana",
                  "mediana",
                  "talla m",
                  "en mediano",
                ],
              },
              reply:
                "La talla mediana no está disponible, pero tenemos una talla pequeña. ¿Quieres probártela?",
              nextStepId: "respond_to_try_on",
              objectiveIds: ["ask_for_size"],
              evidenceTags: ["size_question", "medium_unavailable"],
              memoryUpdates: {
                item: "camisa",
                requestedSize: "mediana",
                availableSize: "pequeña",
              },
            },
          ],
        },
        {
          id: "respond_to_try_on",
          retryPrompt:
            "Acepta o rechaza probarte la camisa.",
          responses: [
            {
              id: "accept_try_on",
              rule: {
                type: "contains_any",
                values: [
                  "sí, por favor",
                  "si, por favor",
                  "quiero probármela",
                  "quiero probarla",
                  "me la puedo probar",
                ],
              },
              reply:
                "Claro. El probador está al fondo, a la derecha. Cuando termines, dime cómo te queda la talla {{availableSize}}.",
              nextStepId: "describe_fit",
              objectiveIds: ["respond_to_try_on"],
              evidenceTags: ["fitting_room_language", "conversation_memory_used"],
            },
            {
              id: "decline_try_on",
              rule: {
                type: "contains_any",
                values: [
                  "no gracias",
                  "no, gracias",
                  "no necesito probármela",
                  "me llevo esa",
                ],
              },
              reply:
                "Entendido. ¿Quieres llevar la talla {{availableSize}}?",
              nextStepId: "make_final_choice",
              objectiveIds: ["respond_to_try_on"],
              evidenceTags: ["polite_decline", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "describe_fit",
          retryPrompt:
            "Describe cómo te queda, por ejemplo: “Me queda bien” o “Me queda grande.”",
          responses: [
            {
              id: "fits_well",
              rule: {
                type: "contains_any",
                values: [
                  "me queda bien",
                  "me queda perfecta",
                  "me queda perfecto",
                  "me sirve",
                ],
              },
              reply:
                "Excelente. ¿Quieres llevar la camisa en talla {{availableSize}}?",
              nextStepId: "make_final_choice",
              objectiveIds: ["describe_fit"],
              evidenceTags: ["fit_description", "positive_fit"],
            },
            {
              id: "too_large",
              rule: {
                type: "contains_any",
                values: [
                  "me queda grande",
                  "está muy grande",
                  "esta muy grande",
                  "demasiado grande",
                ],
              },
              reply:
                "Entiendo. Podemos buscar una talla más pequeña. ¿Quieres cambiarla?",
              nextStepId: "make_final_choice",
              objectiveIds: ["describe_fit"],
              evidenceTags: ["fit_description", "too_large"],
            },
            {
              id: "too_small",
              rule: {
                type: "contains_any",
                values: [
                  "me queda pequeña",
                  "me queda pequeno",
                  "me queda pequeña",
                  "está muy apretada",
                  "esta muy apretada",
                  "demasiado pequeña",
                ],
              },
              reply:
                "Entiendo. Podemos buscar una talla más grande. ¿Quieres cambiarla?",
              nextStepId: "make_final_choice",
              objectiveIds: ["describe_fit"],
              evidenceTags: ["fit_description", "too_small"],
            },
          ],
        },
        {
          id: "make_final_choice",
          retryPrompt:
            "Haz tu elección final, por ejemplo: “Sí, me la llevo.”",
          responses: [
            {
              id: "take_item",
              rule: {
                type: "contains_any",
                values: [
                  "me la llevo",
                  "quiero esa",
                  "sí, la quiero",
                  "si, la quiero",
                  "voy a comprarla",
                ],
              },
              reply:
                "Perfecto. Puedes llevar la camisa a la caja.",
              completeMission: true,
              objectiveIds: ["make_final_choice"],
              evidenceTags: ["purchase_decision", "size_mission_complete"],
            },
            {
              id: "change_size",
              rule: {
                type: "contains_any",
                values: [
                  "quiero cambiarla",
                  "otra talla",
                  "una más grande",
                  "una mas grande",
                  "una más pequeña",
                  "una mas pequeña",
                ],
              },
              reply:
                "Claro. Te ayudaré a encontrar otra talla.",
              completeMission: true,
              objectiveIds: ["make_final_choice"],
              evidenceTags: ["size_change_request", "size_mission_complete"],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "You want to buy a shirt, but you need the right size. Ask for a medium.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "ask_for_size",
          retryPrompt:
            "Ask for the size, for example: “Excuse me, do you have this shirt in a medium?”",
          responseSelection: "random_match",
          responses: [
            {
              id: "medium_available",
              rule: {
                type: "contains_any",
                values: [
                  "in a medium",
                  "size medium",
                  "medium size",
                  "do you have a medium",
                ],
              },
              reply:
                "Yes, we have the shirt in a medium. Would you like to try it on?",
              nextStepId: "respond_to_try_on",
              objectiveIds: ["ask_for_size"],
              evidenceTags: ["size_question", "medium_available"],
              memoryUpdates: {
                item: "shirt",
                requestedSize: "medium",
                availableSize: "medium",
              },
            },
            {
              id: "medium_unavailable_large_available",
              rule: {
                type: "contains_any",
                values: [
                  "in a medium",
                  "size medium",
                  "medium size",
                  "do you have a medium",
                ],
              },
              reply:
                "The medium is sold out, but we have a large. Would you like to try it on?",
              nextStepId: "respond_to_try_on",
              objectiveIds: ["ask_for_size"],
              evidenceTags: ["size_question", "medium_unavailable"],
              memoryUpdates: {
                item: "shirt",
                requestedSize: "medium",
                availableSize: "large",
              },
            },
            {
              id: "medium_unavailable_small_available",
              rule: {
                type: "contains_any",
                values: [
                  "in a medium",
                  "size medium",
                  "medium size",
                  "do you have a medium",
                ],
              },
              reply:
                "The medium isn't available, but we have a small. Would you like to try it on?",
              nextStepId: "respond_to_try_on",
              objectiveIds: ["ask_for_size"],
              evidenceTags: ["size_question", "medium_unavailable"],
              memoryUpdates: {
                item: "shirt",
                requestedSize: "medium",
                availableSize: "small",
              },
            },
          ],
        },
        {
          id: "respond_to_try_on",
          retryPrompt:
            "Accept or decline the offer to try on the shirt.",
          responses: [
            {
              id: "accept_try_on",
              rule: {
                type: "contains_any",
                values: [
                  "yes please",
                  "yes, please",
                  "i'd like to try it on",
                  "id like to try it on",
                  "can i try it on",
                ],
              },
              reply:
                "Of course. The fitting room is in the back on the right. When you're done, tell me how the {{availableSize}} fits.",
              nextStepId: "describe_fit",
              objectiveIds: ["respond_to_try_on"],
              evidenceTags: ["fitting_room_language", "conversation_memory_used"],
            },
            {
              id: "decline_try_on",
              rule: {
                type: "contains_any",
                values: [
                  "no thanks",
                  "no, thanks",
                  "i don't need to try it on",
                  "i dont need to try it on",
                  "i'll take it",
                  "ill take it",
                ],
              },
              reply:
                "Understood. Would you like to take the {{availableSize}}?",
              nextStepId: "make_final_choice",
              objectiveIds: ["respond_to_try_on"],
              evidenceTags: ["polite_decline", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "describe_fit",
          retryPrompt:
            "Describe the fit, for example: “It fits well” or “It's too big.”",
          responses: [
            {
              id: "fits_well",
              rule: {
                type: "contains_any",
                values: [
                  "it fits well",
                  "it fits perfectly",
                  "it fits",
                  "it's a good fit",
                  "its a good fit",
                ],
              },
              reply:
                "Great. Would you like to take the shirt in a {{availableSize}}?",
              nextStepId: "make_final_choice",
              objectiveIds: ["describe_fit"],
              evidenceTags: ["fit_description", "positive_fit"],
            },
            {
              id: "too_large",
              rule: {
                type: "contains_any",
                values: [
                  "it's too big",
                  "its too big",
                  "too large",
                  "it feels big",
                ],
              },
              reply:
                "I understand. We can look for a smaller size. Would you like to exchange it?",
              nextStepId: "make_final_choice",
              objectiveIds: ["describe_fit"],
              evidenceTags: ["fit_description", "too_large"],
            },
            {
              id: "too_small",
              rule: {
                type: "contains_any",
                values: [
                  "it's too small",
                  "its too small",
                  "too tight",
                  "it feels small",
                ],
              },
              reply:
                "I understand. We can look for a larger size. Would you like to exchange it?",
              nextStepId: "make_final_choice",
              objectiveIds: ["describe_fit"],
              evidenceTags: ["fit_description", "too_small"],
            },
          ],
        },
        {
          id: "make_final_choice",
          retryPrompt:
            "Make your final choice, for example: “Yes, I'll take it.”",
          responses: [
            {
              id: "take_item",
              rule: {
                type: "contains_any",
                values: [
                  "i'll take it",
                  "ill take it",
                  "i want it",
                  "yes, i'll take it",
                  "yes ill take it",
                  "i'll buy it",
                  "ill buy it",
                ],
              },
              reply:
                "Perfect. You can take the shirt to the register.",
              completeMission: true,
              objectiveIds: ["make_final_choice"],
              evidenceTags: ["purchase_decision", "size_mission_complete"],
            },
            {
              id: "change_size",
              rule: {
                type: "contains_any",
                values: [
                  "i want to exchange it",
                  "another size",
                  "a larger size",
                  "a smaller size",
                  "can i change the size",
                ],
              },
              reply:
                "Of course. I'll help you find another size.",
              completeMission: true,
              objectiveIds: ["make_final_choice"],
              evidenceTags: ["size_change_request", "size_mission_complete"],
            },
          ],
        },
      ],
    },
  },
};

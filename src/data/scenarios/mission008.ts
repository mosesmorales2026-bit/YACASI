import { ScenarioDefinition } from "../../services/scenario/types";

export const mission008Scenario: ScenarioDefinition = {
  missionIdPrefix: "008",
  title: "Ask About Ingredients",
  speaker: "staff",
  estimatedMinutes: 6,
  xp: 160,
  objectiveCount: 4,
  variants: {
    es: {
      opening:
        "Quieres pedir panqueques, pero necesitas saber qué contienen. Pregunta por un ingrediente.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "ask_ingredient",
          retryPrompt:
            "Pregunta por un ingrediente, por ejemplo: “¿Tiene nueces?”",
          responses: [
            {
              id: "ask_nuts_or_allergen",
              rule: {
                type: "contains_any",
                values: [
                  "tiene nueces",
                  "contiene nueces",
                  "tiene maní",
                  "tiene mani",
                  "contiene maní",
                  "contiene mani",
                  "tiene leche",
                  "contiene leche",
                  "tiene gluten",
                  "contiene gluten",
                  "tiene huevo",
                  "contiene huevo",
                ],
              },
              reply:
                "Sí. Los panqueques contienen leche y pueden tener contacto con nueces. ¿Todavía los quieres?",
              nextStepId: "decide_after_answer",
              objectiveIds: ["ask_ingredient"],
              evidenceTags: [
                "ingredient_question",
                "dietary_safety",
                "clarification",
              ],
            },
            {
              id: "ask_spicy_or_cheese",
              rule: {
                type: "contains_any",
                values: [
                  "es picante",
                  "tiene queso",
                  "contiene queso",
                  "tiene carne",
                  "contiene carne",
                ],
              },
              reply:
                "No, no es picante y no tiene queso. ¿Quieres pedirlo?",
              nextStepId: "confirm_original_order",
              objectiveIds: ["ask_ingredient"],
              evidenceTags: [
                "ingredient_question",
                "dietary_preference",
              ],
            },
          ],
        },
        {
          id: "decide_after_answer",
          retryPrompt:
            "Decide si todavía lo quieres o si prefieres otra opción.",
          responses: [
            {
              id: "change_order",
              rule: {
                type: "contains_any",
                values: [
                  "otra opción",
                  "otra opcion",
                  "algo diferente",
                  "no los quiero",
                  "prefiero otra cosa",
                  "quiero otra cosa",
                  "entonces no",
                ],
              },
              reply:
                "Claro. Tenemos avena con fruta sin nueces. ¿Quieres esa opción?",
              nextStepId: "confirm_alternative",
              objectiveIds: ["make_safe_decision"],
              evidenceTags: [
                "order_modification",
                "decision_making",
              ],
            },
            {
              id: "keep_order",
              rule: {
                type: "contains_any",
                values: [
                  "sí los quiero",
                  "si los quiero",
                  "está bien",
                  "esta bien",
                  "los quiero",
                  "voy a pedirlos",
                ],
              },
              reply:
                "Muy bien. Confirmo una orden de panqueques.",
              completeMission: true,
              objectiveIds: [
                "make_safe_decision",
                "confirm_order",
              ],
              evidenceTags: [
                "decision_making",
                "order_confirmation",
              ],
            },
          ],
        },
        {
          id: "confirm_original_order",
          retryPrompt:
            "Confirma si quieres pedirlo.",
          responses: [
            {
              id: "confirm_safe_item",
              rule: {
                type: "contains_any",
                values: [
                  "sí",
                  "si",
                  "lo quiero",
                  "voy a pedirlo",
                  "perfecto",
                  "está bien",
                  "esta bien",
                ],
              },
              reply:
                "Perfecto. Confirmo tu orden.",
              completeMission: true,
              objectiveIds: [
                "make_safe_decision",
                "confirm_order",
              ],
              evidenceTags: [
                "decision_making",
                "order_confirmation",
              ],
            },
          ],
        },
        {
          id: "confirm_alternative",
          retryPrompt:
            "Acepta o rechaza la opción alternativa.",
          responses: [
            {
              id: "accept_alternative",
              rule: {
                type: "contains_any",
                values: [
                  "sí",
                  "si",
                  "esa opción",
                  "esa opcion",
                  "la quiero",
                  "quiero la avena",
                  "perfecto",
                ],
              },
              reply:
                "Perfecto. Confirmo una orden de avena con fruta.",
              completeMission: true,
              objectiveIds: [
                "choose_alternative",
                "confirm_order",
              ],
              evidenceTags: [
                "alternative_selection",
                "order_confirmation",
              ],
            },
            {
              id: "reject_alternative",
              rule: {
                type: "contains_any",
                values: [
                  "no gracias",
                  "no, gracias",
                  "otra cosa",
                  "otra opción",
                  "otra opcion",
                ],
              },
              reply:
                "No hay problema. Puedes revisar el menú y elegir otra opción segura.",
              completeMission: true,
              objectiveIds: [
                "choose_alternative",
                "confirm_order",
              ],
              evidenceTags: [
                "polite_refusal",
                "dietary_safety",
              ],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "You want to order pancakes, but you need to know what they contain. Ask about an ingredient.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "ask_ingredient",
          retryPrompt:
            "Ask about an ingredient, for example: “Does it have nuts?”",
          responses: [
            {
              id: "ask_nuts_or_allergen",
              rule: {
                type: "contains_any",
                values: [
                  "does it have nuts",
                  "does it contain nuts",
                  "does it have peanuts",
                  "does it contain peanuts",
                  "does it have milk",
                  "does it contain milk",
                  "does it have gluten",
                  "does it contain gluten",
                  "does it have eggs",
                  "does it contain eggs",
                ],
              },
              reply:
                "Yes. The pancakes contain milk and may have contact with nuts. Do you still want them?",
              nextStepId: "decide_after_answer",
              objectiveIds: ["ask_ingredient"],
              evidenceTags: [
                "ingredient_question",
                "dietary_safety",
                "clarification",
              ],
            },
            {
              id: "ask_spicy_or_cheese",
              rule: {
                type: "contains_any",
                values: [
                  "is it spicy",
                  "does it have cheese",
                  "does it contain cheese",
                  "does it have meat",
                  "does it contain meat",
                ],
              },
              reply:
                "No, it isn't spicy and it doesn't have cheese. Would you like to order it?",
              nextStepId: "confirm_original_order",
              objectiveIds: ["ask_ingredient"],
              evidenceTags: [
                "ingredient_question",
                "dietary_preference",
              ],
            },
          ],
        },
        {
          id: "decide_after_answer",
          retryPrompt:
            "Decide whether you still want it or prefer another option.",
          responses: [
            {
              id: "change_order",
              rule: {
                type: "contains_any",
                values: [
                  "another option",
                  "something else",
                  "i don't want them",
                  "i dont want them",
                  "i'd like something else",
                  "id like something else",
                  "then no",
                ],
              },
              reply:
                "Of course. We have oatmeal with fruit and no nuts. Would you like that instead?",
              nextStepId: "confirm_alternative",
              objectiveIds: ["make_safe_decision"],
              evidenceTags: [
                "order_modification",
                "decision_making",
              ],
            },
            {
              id: "keep_order",
              rule: {
                type: "contains_any",
                values: [
                  "yes i still want them",
                  "yes, i still want them",
                  "that's okay",
                  "thats okay",
                  "i'll have them",
                  "ill have them",
                  "i want them",
                ],
              },
              reply:
                "All right. I'll confirm one order of pancakes.",
              completeMission: true,
              objectiveIds: [
                "make_safe_decision",
                "confirm_order",
              ],
              evidenceTags: [
                "decision_making",
                "order_confirmation",
              ],
            },
          ],
        },
        {
          id: "confirm_original_order",
          retryPrompt:
            "Confirm whether you want to order it.",
          responses: [
            {
              id: "confirm_safe_item",
              rule: {
                type: "contains_any",
                values: [
                  "yes",
                  "i want it",
                  "i'll order it",
                  "ill order it",
                  "perfect",
                  "that's fine",
                  "thats fine",
                ],
              },
              reply:
                "Perfect. I'll confirm your order.",
              completeMission: true,
              objectiveIds: [
                "make_safe_decision",
                "confirm_order",
              ],
              evidenceTags: [
                "decision_making",
                "order_confirmation",
              ],
            },
          ],
        },
        {
          id: "confirm_alternative",
          retryPrompt:
            "Accept or decline the alternative option.",
          responses: [
            {
              id: "accept_alternative",
              rule: {
                type: "contains_any",
                values: [
                  "yes",
                  "that option",
                  "i want that",
                  "i'll have the oatmeal",
                  "ill have the oatmeal",
                  "perfect",
                ],
              },
              reply:
                "Perfect. I'll confirm one order of oatmeal with fruit.",
              completeMission: true,
              objectiveIds: [
                "choose_alternative",
                "confirm_order",
              ],
              evidenceTags: [
                "alternative_selection",
                "order_confirmation",
              ],
            },
            {
              id: "reject_alternative",
              rule: {
                type: "contains_any",
                values: [
                  "no thanks",
                  "no, thanks",
                  "something else",
                  "another option",
                ],
              },
              reply:
                "No problem. You can review the menu and choose another safe option.",
              completeMission: true,
              objectiveIds: [
                "choose_alternative",
                "confirm_order",
              ],
              evidenceTags: [
                "polite_refusal",
                "dietary_safety",
              ],
            },
          ],
        },
      ],
    },
  },
};

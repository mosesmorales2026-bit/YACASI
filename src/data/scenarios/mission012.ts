import { ScenarioDefinition } from "../../services/scenario/types";

export const mission012Scenario: ScenarioDefinition = {
  missionIdPrefix: "012",
  title: "Compare Two Products",
  speaker: "staff",
  estimatedMinutes: 7,
  xp: 190,
  objectiveCount: 5,
  variants: {
    es: {
      opening:
        "Estás comparando dos cafeteras. Una cuesta $29.99 y la otra $44.99. Pide ayuda para decidir.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "ask_for_comparison_help",
          retryPrompt:
            "Pide ayuda, por ejemplo: “Disculpe, ¿me puede ayudar a decidir?”",
          responses: [
            {
              id: "valid_help_request",
              rule: {
                type: "contains_any",
                values: [
                  "me puede ayudar a decidir",
                  "puede ayudarme a decidir",
                  "cuál recomienda",
                  "cual recomienda",
                  "cuál es mejor",
                  "cual es mejor",
                ],
              },
              reply:
                "Claro. La cafetera de $29.99 es más barata. La de $44.99 es más grande y tiene garantía de dos años. ¿Qué quieres comparar primero?",
              nextStepId: "ask_comparison_question",
              objectiveIds: ["ask_for_help"],
              evidenceTags: [
                "help_request",
                "comparison_setup",
              ],
            },
          ],
        },
        {
          id: "ask_comparison_question",
          retryPrompt:
            "Haz una pregunta de comparación, por ejemplo: “¿Cuál dura más?”",
          responses: [
            {
              id: "compare_price",
              rule: {
                type: "contains_any",
                values: [
                  "cuál es más barata",
                  "cual es mas barata",
                  "cuál cuesta menos",
                  "cual cuesta menos",
                  "precio",
                ],
              },
              reply:
                "La de $29.99 cuesta menos, pero la garantía solo dura un año.",
              nextStepId: "make_choice",
              objectiveIds: ["ask_comparison_question"],
              evidenceTags: [
                "price_comparison",
                "comparative_language",
              ],
            },
            {
              id: "compare_quality",
              rule: {
                type: "contains_any",
                values: [
                  "cuál dura más",
                  "cual dura mas",
                  "cuál es mejor",
                  "cual es mejor",
                  "cuál recomienda",
                  "cual recomienda",
                  "garantía",
                  "garantia",
                ],
              },
              reply:
                "Recomiendo la de $44.99 porque es más grande y tiene garantía de dos años.",
              nextStepId: "make_choice",
              objectiveIds: ["ask_comparison_question"],
              evidenceTags: [
                "feature_comparison",
                "recommendation_comprehension",
              ],
            },
          ],
        },
        {
          id: "make_choice",
          retryPrompt:
            "Elige una cafetera, por ejemplo: “Me llevo la de $44.99.”",
          responses: [
            {
              id: "choose_cheaper",
              rule: {
                type: "contains_any",
                values: [
                  "me llevo la de $29.99",
                  "quiero la más barata",
                  "quiero la mas barata",
                  "prefiero la barata",
                  "compro la de $29.99",
                ],
              },
              reply:
                "Buena elección. ¿Por qué elegiste esa?",
              nextStepId: "explain_choice",
              objectiveIds: ["make_purchase_decision"],
              evidenceTags: [
                "purchase_decision",
                "budget_reasoning",
              ],
            },
            {
              id: "choose_premium",
              rule: {
                type: "contains_any",
                values: [
                  "me llevo la de $44.99",
                  "quiero la más grande",
                  "quiero la mas grande",
                  "prefiero la de dos años",
                  "prefiero la garantía",
                  "prefiero la garantia",
                  "compro la de $44.99",
                ],
              },
              reply:
                "Buena elección. ¿Por qué elegiste esa?",
              nextStepId: "explain_choice",
              objectiveIds: ["make_purchase_decision"],
              evidenceTags: [
                "purchase_decision",
                "feature_preference",
              ],
            },
          ],
        },
        {
          id: "explain_choice",
          retryPrompt:
            "Explica tu razón, por ejemplo: “Porque es más barata.”",
          responses: [
            {
              id: "valid_reason",
              rule: {
                type: "contains_any",
                values: [
                  "porque es más barata",
                  "porque es mas barata",
                  "porque cuesta menos",
                  "porque es más grande",
                  "porque es mas grande",
                  "porque tiene garantía",
                  "porque tiene garantia",
                  "porque dura más",
                  "porque dura mas",
                  "porque me gusta más",
                  "porque me gusta mas",
                ],
              },
              reply:
                "Perfecto. La llevaré a la caja para ti.",
              nextStepId: "close_purchase",
              objectiveIds: ["explain_choice"],
              evidenceTags: [
                "reason_expression",
                "comparative_reasoning",
              ],
            },
          ],
        },
        {
          id: "close_purchase",
          retryPrompt:
            "Cierra la conversación con cortesía.",
          responses: [
            {
              id: "valid_closing",
              rule: {
                type: "contains_any",
                values: [
                  "gracias",
                  "muchas gracias",
                  "perfecto",
                  "se lo agradezco",
                ],
              },
              reply:
                "Con gusto. Que disfrutes tu nueva cafetera.",
              completeMission: true,
              objectiveIds: ["close_purchase"],
              evidenceTags: [
                "social_closing",
                "shopping_decision_complete",
              ],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "You're comparing two coffee makers. One costs $29.99 and the other costs $44.99. Ask for help deciding.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "ask_for_comparison_help",
          retryPrompt:
            "Ask for help, for example: “Excuse me, can you help me decide?”",
          responses: [
            {
              id: "valid_help_request",
              rule: {
                type: "contains_any",
                values: [
                  "can you help me decide",
                  "could you help me decide",
                  "which one do you recommend",
                  "which one is better",
                ],
              },
              reply:
                "Of course. The $29.99 coffee maker is cheaper. The $44.99 one is larger and has a two-year warranty. What would you like to compare first?",
              nextStepId: "ask_comparison_question",
              objectiveIds: ["ask_for_help"],
              evidenceTags: [
                "help_request",
                "comparison_setup",
              ],
            },
          ],
        },
        {
          id: "ask_comparison_question",
          retryPrompt:
            "Ask a comparison question, for example: “Which one lasts longer?”",
          responses: [
            {
              id: "compare_price",
              rule: {
                type: "contains_any",
                values: [
                  "which one is cheaper",
                  "which one costs less",
                  "what about the price",
                  "price",
                ],
              },
              reply:
                "The $29.99 one costs less, but its warranty only lasts one year.",
              nextStepId: "make_choice",
              objectiveIds: ["ask_comparison_question"],
              evidenceTags: [
                "price_comparison",
                "comparative_language",
              ],
            },
            {
              id: "compare_quality",
              rule: {
                type: "contains_any",
                values: [
                  "which one lasts longer",
                  "which one is better",
                  "which one do you recommend",
                  "what about the warranty",
                  "warranty",
                ],
              },
              reply:
                "I recommend the $44.99 one because it's larger and has a two-year warranty.",
              nextStepId: "make_choice",
              objectiveIds: ["ask_comparison_question"],
              evidenceTags: [
                "feature_comparison",
                "recommendation_comprehension",
              ],
            },
          ],
        },
        {
          id: "make_choice",
          retryPrompt:
            "Choose a coffee maker, for example: “I'll take the $44.99 one.”",
          responses: [
            {
              id: "choose_cheaper",
              rule: {
                type: "contains_any",
                values: [
                  "i'll take the $29.99 one",
                  "ill take the $29.99 one",
                  "i want the cheaper one",
                  "i prefer the cheaper one",
                  "i'll buy the $29.99 one",
                  "ill buy the $29.99 one",
                ],
              },
              reply:
                "Good choice. Why did you choose that one?",
              nextStepId: "explain_choice",
              objectiveIds: ["make_purchase_decision"],
              evidenceTags: [
                "purchase_decision",
                "budget_reasoning",
              ],
            },
            {
              id: "choose_premium",
              rule: {
                type: "contains_any",
                values: [
                  "i'll take the $44.99 one",
                  "ill take the $44.99 one",
                  "i want the larger one",
                  "i prefer the two-year warranty",
                  "i prefer the warranty",
                  "i'll buy the $44.99 one",
                  "ill buy the $44.99 one",
                ],
              },
              reply:
                "Good choice. Why did you choose that one?",
              nextStepId: "explain_choice",
              objectiveIds: ["make_purchase_decision"],
              evidenceTags: [
                "purchase_decision",
                "feature_preference",
              ],
            },
          ],
        },
        {
          id: "explain_choice",
          retryPrompt:
            "Explain your reason, for example: “Because it's cheaper.”",
          responses: [
            {
              id: "valid_reason",
              rule: {
                type: "contains_any",
                values: [
                  "because it's cheaper",
                  "because its cheaper",
                  "because it costs less",
                  "because it's larger",
                  "because its larger",
                  "because it has a warranty",
                  "because it lasts longer",
                  "because i like it better",
                ],
              },
              reply:
                "Perfect. I'll take it to the register for you.",
              nextStepId: "close_purchase",
              objectiveIds: ["explain_choice"],
              evidenceTags: [
                "reason_expression",
                "comparative_reasoning",
              ],
            },
          ],
        },
        {
          id: "close_purchase",
          retryPrompt:
            "Close the conversation politely.",
          responses: [
            {
              id: "valid_closing",
              rule: {
                type: "contains_any",
                values: [
                  "thank you",
                  "thanks",
                  "perfect",
                  "i appreciate it",
                ],
              },
              reply:
                "You're welcome. Enjoy your new coffee maker.",
              completeMission: true,
              objectiveIds: ["close_purchase"],
              evidenceTags: [
                "social_closing",
                "shopping_decision_complete",
              ],
            },
          ],
        },
      ],
    },
  },
};

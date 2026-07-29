import { ScenarioDefinition } from "../../services/scenario/types";

export const mission010Scenario: ScenarioDefinition = {
  missionIdPrefix: "010",
  title: "Pay the Bill",
  speaker: "staff",
  estimatedMinutes: 6,
  xp: 180,
  objectiveCount: 4,
  variants: {
    es: {
      opening:
        "Terminaste de comer. Pide la cuenta con cortesía.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "request_bill",
          retryPrompt:
            "Pide la cuenta, por ejemplo: “La cuenta, por favor.”",
          responses: [
            {
              id: "valid_bill_request",
              rule: {
                type: "contains_any",
                values: [
                  "la cuenta",
                  "me trae la cuenta",
                  "puedo tener la cuenta",
                  "quisiera la cuenta",
                ],
              },
              reply:
                "Claro. El total es $18.50. ¿Vas a pagar con tarjeta o en efectivo?",
              nextStepId: "choose_payment",
              objectiveIds: ["request_bill"],
              evidenceTags: [
                "bill_request",
                "polite_request",
                "number_comprehension",
              ],
            },
          ],
        },
        {
          id: "choose_payment",
          retryPrompt:
            "Elige cómo pagar, por ejemplo: “Con tarjeta, por favor.”",
          responses: [
            {
              id: "pay_by_card",
              rule: {
                type: "contains_any",
                values: [
                  "con tarjeta",
                  "tarjeta",
                  "pago con tarjeta",
                  "voy a pagar con tarjeta",
                ],
              },
              reply:
                "Perfecto. Puedes acercar o insertar la tarjeta. ¿Quieres recibo?",
              nextStepId: "receipt_choice",
              objectiveIds: ["choose_payment"],
              evidenceTags: [
                "payment_method",
                "transaction_vocabulary",
              ],
            },
            {
              id: "pay_by_cash",
              rule: {
                type: "contains_any",
                values: [
                  "en efectivo",
                  "efectivo",
                  "pago en efectivo",
                  "voy a pagar en efectivo",
                ],
              },
              reply:
                "Perfecto. Aquí está tu cambio. ¿Quieres recibo?",
              nextStepId: "receipt_choice",
              objectiveIds: ["choose_payment"],
              evidenceTags: [
                "payment_method",
                "cash_transaction",
              ],
            },
          ],
        },
        {
          id: "receipt_choice",
          retryPrompt:
            "Acepta o rechaza el recibo con cortesía.",
          responses: [
            {
              id: "accept_receipt",
              rule: {
                type: "contains_any",
                values: [
                  "sí, por favor",
                  "si, por favor",
                  "sí quiero recibo",
                  "si quiero recibo",
                  "el recibo, por favor",
                ],
              },
              reply:
                "Aquí tienes tu recibo. Gracias por visitarnos. Que tengas un buen día.",
              nextStepId: "close_interaction",
              objectiveIds: ["receipt_choice"],
              evidenceTags: [
                "receipt_vocabulary",
                "polite_response",
              ],
            },
            {
              id: "decline_receipt",
              rule: {
                type: "contains_any",
                values: [
                  "no, gracias",
                  "no gracias",
                  "no necesito recibo",
                  "sin recibo",
                ],
              },
              reply:
                "No hay problema. Gracias por visitarnos. Que tengas un buen día.",
              nextStepId: "close_interaction",
              objectiveIds: ["receipt_choice"],
              evidenceTags: [
                "polite_refusal",
                "transaction_closing",
              ],
            },
          ],
        },
        {
          id: "close_interaction",
          retryPrompt:
            "Despídete con cortesía.",
          responses: [
            {
              id: "valid_closing",
              rule: {
                type: "contains_any",
                values: [
                  "gracias",
                  "igualmente",
                  "que tengas buen día",
                  "que tenga buen día",
                  "hasta luego",
                ],
              },
              reply:
                "¡Gracias! Esperamos verte de nuevo.",
              completeMission: true,
              objectiveIds: ["close_interaction"],
              evidenceTags: [
                "social_closing",
                "restaurant_transaction_complete",
              ],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "You've finished eating. Ask for the check politely.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "request_bill",
          retryPrompt:
            "Ask for the check, for example: “Could I have the check, please?”",
          responses: [
            {
              id: "valid_bill_request",
              rule: {
                type: "contains_any",
                values: [
                  "the check",
                  "could i have the check",
                  "can i have the check",
                  "i'd like the check",
                  "id like the check",
                  "the bill",
                ],
              },
              reply:
                "Of course. Your total is $18.50. Will you pay by card or cash?",
              nextStepId: "choose_payment",
              objectiveIds: ["request_bill"],
              evidenceTags: [
                "bill_request",
                "polite_request",
                "number_comprehension",
              ],
            },
          ],
        },
        {
          id: "choose_payment",
          retryPrompt:
            "Choose a payment method, for example: “I'll pay by card.”",
          responses: [
            {
              id: "pay_by_card",
              rule: {
                type: "contains_any",
                values: [
                  "by card",
                  "with my card",
                  "i'll pay by card",
                  "ill pay by card",
                  "card please",
                ],
              },
              reply:
                "Perfect. You can tap or insert your card. Would you like a receipt?",
              nextStepId: "receipt_choice",
              objectiveIds: ["choose_payment"],
              evidenceTags: [
                "payment_method",
                "transaction_vocabulary",
              ],
            },
            {
              id: "pay_by_cash",
              rule: {
                type: "contains_any",
                values: [
                  "cash",
                  "i'll pay cash",
                  "ill pay cash",
                  "i'll pay in cash",
                  "ill pay in cash",
                ],
              },
              reply:
                "Perfect. Here's your change. Would you like a receipt?",
              nextStepId: "receipt_choice",
              objectiveIds: ["choose_payment"],
              evidenceTags: [
                "payment_method",
                "cash_transaction",
              ],
            },
          ],
        },
        {
          id: "receipt_choice",
          retryPrompt:
            "Accept or decline the receipt politely.",
          responses: [
            {
              id: "accept_receipt",
              rule: {
                type: "contains_any",
                values: [
                  "yes please",
                  "yes, please",
                  "i'd like a receipt",
                  "id like a receipt",
                  "the receipt please",
                ],
              },
              reply:
                "Here's your receipt. Thank you for visiting. Have a great day.",
              nextStepId: "close_interaction",
              objectiveIds: ["receipt_choice"],
              evidenceTags: [
                "receipt_vocabulary",
                "polite_response",
              ],
            },
            {
              id: "decline_receipt",
              rule: {
                type: "contains_any",
                values: [
                  "no thanks",
                  "no, thanks",
                  "i don't need a receipt",
                  "i dont need a receipt",
                  "no receipt",
                ],
              },
              reply:
                "No problem. Thank you for visiting. Have a great day.",
              nextStepId: "close_interaction",
              objectiveIds: ["receipt_choice"],
              evidenceTags: [
                "polite_refusal",
                "transaction_closing",
              ],
            },
          ],
        },
        {
          id: "close_interaction",
          retryPrompt:
            "Close the interaction politely.",
          responses: [
            {
              id: "valid_closing",
              rule: {
                type: "contains_any",
                values: [
                  "thank you",
                  "thanks",
                  "you too",
                  "have a good day",
                  "goodbye",
                  "see you",
                ],
              },
              reply:
                "Thank you! We hope to see you again.",
              completeMission: true,
              objectiveIds: ["close_interaction"],
              evidenceTags: [
                "social_closing",
                "restaurant_transaction_complete",
              ],
            },
          ],
        },
      ],
    },
  },
};

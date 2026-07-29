import { ScenarioDefinition } from "../../services/scenario/types";

export const mission025Scenario: ScenarioDefinition = {
  missionIdPrefix: "025",
  title: "Check Out of a Hotel",
  speaker: "front_desk",
  estimatedMinutes: 8,
  xp: 250,
  objectiveCount: 6,
  variants: {
    es: {
      opening:
        "Es hora de salir del hotel. Ve a recepción, entrega la llave y revisa la cuenta.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "start_checkout",
          retryPrompt: "Di que quieres hacer el check-out y entrega la llave.",
          responses: [
            {
              id: "request_checkout",
              rule: {
                type: "contains_any",
                values: [
                  "quiero hacer el check-out",
                  "quiero hacer la salida",
                  "quiero registrarme de salida",
                  "vengo a entregar la llave",
                  "quiero salir del hotel"
                ],
              },
              reply:
                "Claro. ¿Cuál es su número de habitación?",
              nextStepId: "give_room",
              objectiveIds: ["start_checkout"],
              evidenceTags: ["checkout_request"],
            },
          ],
        },
        {
          id: "give_room",
          retryPrompt: "Da tu número de habitación.",
          responseSelection: "random_match",
          responses: [
            {
              id: "standard_bill",
              rule: {
                type: "contains_any",
                values: ["habitación 412", "habitacion 412", "la 412", "estoy en la 412"],
              },
              reply:
                "Gracias. La cuenta de la habitación 412 incluye dos noches y un cargo de $18.50 del restaurante. ¿Desea revisar los cargos?",
              nextStepId: "review_bill",
              objectiveIds: ["give_room"],
              evidenceTags: ["room_number", "bill_loaded"],
              memoryUpdates: {
                roomNumber: "412",
                roomCharge: "$240.00",
                extraCharge: "$18.50",
                extraDescription: "restaurante",
                totalBill: "$258.50",
                depositRefund: "$75.00"
              },
            },
            {
              id: "minibar_bill",
              rule: {
                type: "contains_any",
                values: ["habitación 608", "habitacion 608", "la 608", "estoy en la 608"],
              },
              reply:
                "Gracias. La cuenta de la habitación 608 incluye tres noches y un cargo de $12.00 del minibar. ¿Desea revisar los cargos?",
              nextStepId: "review_bill",
              objectiveIds: ["give_room"],
              evidenceTags: ["room_number", "bill_loaded"],
              memoryUpdates: {
                roomNumber: "608",
                roomCharge: "$465.00",
                extraCharge: "$12.00",
                extraDescription: "minibar",
                totalBill: "$477.00",
                depositRefund: "$100.00"
              },
            },
            {
              id: "no_extra_bill",
              rule: {
                type: "contains_any",
                values: ["habitación 715", "habitacion 715", "la 715", "estoy en la 715"],
              },
              reply:
                "Gracias. La cuenta de la habitación 715 incluye una noche y no tiene cargos adicionales. ¿Desea revisarla?",
              nextStepId: "review_bill",
              objectiveIds: ["give_room"],
              evidenceTags: ["room_number", "bill_loaded", "no_extra_charge"],
              memoryUpdates: {
                roomNumber: "715",
                roomCharge: "$210.00",
                extraCharge: "$0.00",
                extraDescription: "ninguno",
                totalBill: "$210.00",
                depositRefund: "$150.00"
              },
            },
          ],
        },
        {
          id: "review_bill",
          retryPrompt: "Acepta la cuenta o pregunta por un cargo.",
          responses: [
            {
              id: "accept_bill",
              rule: {
                type: "contains_any",
                values: [
                  "la cuenta está correcta",
                  "la cuenta esta correcta",
                  "todo está bien",
                  "todo esta bien",
                  "acepto los cargos"
                ],
              },
              reply:
                "Perfecto. El total es {{totalBill}}. Su depósito de {{depositRefund}} será reembolsado a la tarjeta original.",
              nextStepId: "ask_refund",
              objectiveIds: ["review_bill"],
              evidenceTags: ["bill_accepted", "conversation_memory_used"],
            },
            {
              id: "question_charge",
              rule: {
                type: "contains_any",
                values: [
                  "qué es este cargo",
                  "que es este cargo",
                  "no reconozco el cargo",
                  "por qué hay un cargo",
                  "por que hay un cargo",
                  "quiero revisar el cargo"
                ],
              },
              reply:
                "El cargo de {{extraCharge}} corresponde a {{extraDescription}}. Puedo mostrarle el detalle antes de finalizar.",
              nextStepId: "resolve_charge",
              objectiveIds: ["review_bill"],
              evidenceTags: ["charge_question", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "resolve_charge",
          retryPrompt: "Confirma el cargo o pide que lo investiguen.",
          responses: [
            {
              id: "confirm_charge",
              rule: {
                type: "contains_any",
                values: [
                  "ahora lo entiendo",
                  "el cargo es correcto",
                  "está bien el cargo",
                  "esta bien el cargo",
                  "puede finalizar"
                ],
              },
              reply:
                "Gracias. El total final es {{totalBill}} y el depósito de {{depositRefund}} será reembolsado.",
              nextStepId: "ask_refund",
              objectiveIds: ["resolve_charge"],
              evidenceTags: ["charge_confirmed"],
            },
            {
              id: "dispute_charge",
              rule: {
                type: "contains_any",
                values: [
                  "no hice ese cargo",
                  "quiero disputarlo",
                  "por favor investigue",
                  "ese cargo no es mío",
                  "ese cargo no es mio"
                ],
              },
              reply:
                "Entiendo. Retiraremos el cargo mientras lo investigamos y enviaremos una cuenta actualizada por correo electrónico.",
              nextStepId: "ask_refund",
              objectiveIds: ["resolve_charge"],
              evidenceTags: ["charge_disputed", "bill_adjustment"],
            },
          ],
        },
        {
          id: "ask_refund",
          retryPrompt: "Pregunta cuándo recibirás el depósito.",
          responses: [
            {
              id: "refund_timing",
              rule: {
                type: "contains_any",
                values: [
                  "cuándo recibiré el depósito",
                  "cuando recibire el deposito",
                  "cuánto tarda el reembolso",
                  "cuanto tarda el reembolso",
                  "cuándo vuelve el dinero",
                  "cuando vuelve el dinero"
                ],
              },
              reply:
                "El reembolso puede tardar de 3 a 5 días laborables, según su banco.",
              nextStepId: "choose_receipt",
              objectiveIds: ["ask_refund"],
              evidenceTags: ["deposit_refund_question"],
            },
          ],
        },
        {
          id: "choose_receipt",
          retryPrompt: "Elige un recibo impreso o por correo electrónico.",
          responses: [
            {
              id: "printed_receipt",
              rule: {
                type: "contains_any",
                values: [
                  "quiero un recibo impreso",
                  "impreso, por favor",
                  "en papel",
                  "puede imprimirlo"
                ],
              },
              reply:
                "Claro. Aquí tiene su recibo impreso. ¿Necesita guardar su equipaje?",
              nextStepId: "luggage_option",
              objectiveIds: ["choose_receipt"],
              evidenceTags: ["printed_receipt"],
            },
            {
              id: "email_receipt",
              rule: {
                type: "contains_any",
                values: [
                  "envíelo por correo electrónico",
                  "envielo por correo electronico",
                  "por email",
                  "por correo, por favor",
                  "quiero un recibo digital"
                ],
              },
              reply:
                "Perfecto. Enviaremos el recibo al correo registrado. ¿Necesita guardar su equipaje?",
              nextStepId: "luggage_option",
              objectiveIds: ["choose_receipt"],
              evidenceTags: ["email_receipt"],
            },
          ],
        },
        {
          id: "luggage_option",
          retryPrompt: "Acepta o rechaza el servicio de equipaje.",
          responses: [
            {
              id: "store_luggage",
              rule: {
                type: "contains_any",
                values: [
                  "sí, necesito guardar mi equipaje",
                  "si, necesito guardar mi equipaje",
                  "pueden guardar mis maletas",
                  "quiero dejar el equipaje"
                ],
              },
              reply:
                "Claro. Podemos guardarlo hasta las 6:00 p. m. Aquí tiene su comprobante.",
              completeMission: true,
              objectiveIds: ["luggage_option"],
              evidenceTags: ["luggage_storage", "checkout_complete"],
            },
            {
              id: "decline_luggage",
              rule: {
                type: "contains_any",
                values: [
                  "no, gracias",
                  "no necesito guardarlo",
                  "me llevo mis maletas",
                  "eso es todo"
                ],
              },
              reply:
                "Entendido. Gracias por hospedarse con nosotros. Que tenga buen viaje.",
              completeMission: true,
              objectiveIds: ["luggage_option"],
              evidenceTags: ["luggage_declined", "polite_closing", "checkout_complete"],
            },
          ],
        },
      ],
    },
    en: {
      opening:
        "It is time to leave the hotel. Go to the front desk, return the key, and review your bill.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "start_checkout",
          retryPrompt: "Say that you would like to check out and return the key.",
          responses: [
            {
              id: "request_checkout",
              rule: {
                type: "contains_any",
                values: [
                  "i'd like to check out",
                  "id like to check out",
                  "i want to check out",
                  "i'm here to return the key",
                  "im here to return the key"
                ],
              },
              reply:
                "Of course. What is your room number?",
              nextStepId: "give_room",
              objectiveIds: ["start_checkout"],
              evidenceTags: ["checkout_request"],
            },
          ],
        },
        {
          id: "give_room",
          retryPrompt: "Give your room number.",
          responseSelection: "random_match",
          responses: [
            {
              id: "standard_bill",
              rule: {
                type: "contains_any",
                values: ["room 412", "i'm in room 412", "im in room 412", "412"],
              },
              reply:
                "Thank you. Room 412 includes two nights and an $18.50 restaurant charge. Would you like to review the charges?",
              nextStepId: "review_bill",
              objectiveIds: ["give_room"],
              evidenceTags: ["room_number", "bill_loaded"],
              memoryUpdates: {
                roomNumber: "412",
                roomCharge: "$240.00",
                extraCharge: "$18.50",
                extraDescription: "restaurant",
                totalBill: "$258.50",
                depositRefund: "$75.00"
              },
            },
            {
              id: "minibar_bill",
              rule: {
                type: "contains_any",
                values: ["room 608", "i'm in room 608", "im in room 608", "608"],
              },
              reply:
                "Thank you. Room 608 includes three nights and a $12.00 minibar charge. Would you like to review the charges?",
              nextStepId: "review_bill",
              objectiveIds: ["give_room"],
              evidenceTags: ["room_number", "bill_loaded"],
              memoryUpdates: {
                roomNumber: "608",
                roomCharge: "$465.00",
                extraCharge: "$12.00",
                extraDescription: "minibar",
                totalBill: "$477.00",
                depositRefund: "$100.00"
              },
            },
            {
              id: "no_extra_bill",
              rule: {
                type: "contains_any",
                values: ["room 715", "i'm in room 715", "im in room 715", "715"],
              },
              reply:
                "Thank you. Room 715 includes one night and has no additional charges. Would you like to review it?",
              nextStepId: "review_bill",
              objectiveIds: ["give_room"],
              evidenceTags: ["room_number", "bill_loaded", "no_extra_charge"],
              memoryUpdates: {
                roomNumber: "715",
                roomCharge: "$210.00",
                extraCharge: "$0.00",
                extraDescription: "none",
                totalBill: "$210.00",
                depositRefund: "$150.00"
              },
            },
          ],
        },
        {
          id: "review_bill",
          retryPrompt: "Accept the bill or ask about a charge.",
          responses: [
            {
              id: "accept_bill",
              rule: {
                type: "contains_any",
                values: [
                  "the bill is correct",
                  "everything looks right",
                  "the charges are fine",
                  "i accept the charges"
                ],
              },
              reply:
                "Perfect. The total is {{totalBill}}. Your {{depositRefund}} deposit will be refunded to the original card.",
              nextStepId: "ask_refund",
              objectiveIds: ["review_bill"],
              evidenceTags: ["bill_accepted", "conversation_memory_used"],
            },
            {
              id: "question_charge",
              rule: {
                type: "contains_any",
                values: [
                  "what is this charge",
                  "i don't recognize this charge",
                  "i dont recognize this charge",
                  "why is there a charge",
                  "i want to review the charge"
                ],
              },
              reply:
                "The {{extraCharge}} charge is for the {{extraDescription}}. I can show you the details before finalizing.",
              nextStepId: "resolve_charge",
              objectiveIds: ["review_bill"],
              evidenceTags: ["charge_question", "conversation_memory_used"],
            },
          ],
        },
        {
          id: "resolve_charge",
          retryPrompt: "Confirm the charge or ask the agent to investigate it.",
          responses: [
            {
              id: "confirm_charge",
              rule: {
                type: "contains_any",
                values: [
                  "i understand now",
                  "the charge is correct",
                  "that charge is fine",
                  "you can finalize it"
                ],
              },
              reply:
                "Thank you. The final total is {{totalBill}}, and your {{depositRefund}} deposit will be refunded.",
              nextStepId: "ask_refund",
              objectiveIds: ["resolve_charge"],
              evidenceTags: ["charge_confirmed"],
            },
            {
              id: "dispute_charge",
              rule: {
                type: "contains_any",
                values: [
                  "i didn't make that charge",
                  "i didnt make that charge",
                  "i want to dispute it",
                  "please investigate it",
                  "that charge isn't mine",
                  "that charge isnt mine"
                ],
              },
              reply:
                "I understand. We'll remove the charge while we investigate and email you an updated bill.",
              nextStepId: "ask_refund",
              objectiveIds: ["resolve_charge"],
              evidenceTags: ["charge_disputed", "bill_adjustment"],
            },
          ],
        },
        {
          id: "ask_refund",
          retryPrompt: "Ask when the deposit will be returned.",
          responses: [
            {
              id: "refund_timing",
              rule: {
                type: "contains_any",
                values: [
                  "when will i get the deposit back",
                  "how long does the refund take",
                  "when will the money return",
                  "when will i receive the refund"
                ],
              },
              reply:
                "The refund may take 3 to 5 business days, depending on your bank.",
              nextStepId: "choose_receipt",
              objectiveIds: ["ask_refund"],
              evidenceTags: ["deposit_refund_question"],
            },
          ],
        },
        {
          id: "choose_receipt",
          retryPrompt: "Choose a printed or emailed receipt.",
          responses: [
            {
              id: "printed_receipt",
              rule: {
                type: "contains_any",
                values: [
                  "i'd like a printed receipt",
                  "id like a printed receipt",
                  "printed, please",
                  "on paper",
                  "can you print it"
                ],
              },
              reply:
                "Of course. Here is your printed receipt. Do you need us to store your luggage?",
              nextStepId: "luggage_option",
              objectiveIds: ["choose_receipt"],
              evidenceTags: ["printed_receipt"],
            },
            {
              id: "email_receipt",
              rule: {
                type: "contains_any",
                values: [
                  "please email it",
                  "send it by email",
                  "an email receipt",
                  "i'd like a digital receipt",
                  "id like a digital receipt"
                ],
              },
              reply:
                "Perfect. We'll send the receipt to the email on file. Do you need us to store your luggage?",
              nextStepId: "luggage_option",
              objectiveIds: ["choose_receipt"],
              evidenceTags: ["email_receipt"],
            },
          ],
        },
        {
          id: "luggage_option",
          retryPrompt: "Accept or decline luggage storage.",
          responses: [
            {
              id: "store_luggage",
              rule: {
                type: "contains_any",
                values: [
                  "yes, i need to store my luggage",
                  "can you hold my bags",
                  "i'd like to leave my luggage",
                  "id like to leave my luggage"
                ],
              },
              reply:
                "Of course. We can store it until 6:00 p.m. Here is your claim ticket.",
              completeMission: true,
              objectiveIds: ["luggage_option"],
              evidenceTags: ["luggage_storage", "checkout_complete"],
            },
            {
              id: "decline_luggage",
              rule: {
                type: "contains_any",
                values: [
                  "no, thank you",
                  "i don't need storage",
                  "i dont need storage",
                  "i'll take my bags",
                  "ill take my bags",
                  "that's all",
                  "thats all"
                ],
              },
              reply:
                "Understood. Thank you for staying with us. Have a safe trip.",
              completeMission: true,
              objectiveIds: ["luggage_option"],
              evidenceTags: ["luggage_declined", "polite_closing", "checkout_complete"],
            },
          ],
        },
      ],
    },
  },
};

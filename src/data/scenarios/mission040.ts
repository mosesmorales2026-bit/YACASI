import { ScenarioDefinition } from "../../services/scenario/types";

export const mission040Scenario: ScenarioDefinition = {
  missionIdPrefix: "040",
  title: "Ask About Credit Cards",
  speaker: "credit_specialist",
  estimatedMinutes: 10,
  xp: 400,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación bancaria: Ask About Credit Cards.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "state_need",
          retryPrompt: "Di qué servicio bancario necesitas.",
          responseSelection: "random_match",
          responses: [
            {
              id: "rewards",
              rule: { type: "contains_any", values: ["preguntar por recompensas en efectivo", "2% cash back"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "preguntar por recompensas en efectivo", bankingDetail: "2% cash back" },
            },
            {
              id: "apr",
              rule: { type: "contains_any", values: ["preguntar por el APR", "24.99%"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "preguntar por el APR", bankingDetail: "24.99%" },
            },
            {
              id: "minimum",
              rule: { type: "contains_any", values: ["preguntar por el pago mínimo", "$35"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "preguntar por el pago mínimo", bankingDetail: "$35" },
            },
            {
              id: "due",
              rule: { type: "contains_any", values: ["cambiar la fecha de pago", "the 15th"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "cambiar la fecha de pago", bankingDetail: "the 15th" },
            },
            {
              id: "limit",
              rule: { type: "contains_any", values: ["solicitar un aumento de límite", "$5,000"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "solicitar un aumento de límite", bankingDetail: "$5,000" },
            }
          ],
        },
        {
          id: "confirm_details",
          retryPrompt: "Confirma los detalles de la cuenta, cantidad, tarjeta o servicio.",
          responses: [
            {
              id: "confirm_details_response",
              rule: { type: "contains_any", values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"] },
              reply: "Gracias. Continuemos.",
              nextStepId: "ask_cost",
              objectiveIds: ["confirm_details"],
              evidenceTags: ["clear_financial_language", "secure_banking_practice"],
            },
          ],
        },
        {
          id: "ask_cost",
          retryPrompt: "Pregunta por tarifas, intereses, límites o tiempo.",
          responses: [
            {
              id: "ask_cost_response",
              rule: { type: "contains_any", values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"] },
              reply: "Gracias. Continuemos.",
              nextStepId: "verify_security",
              objectiveIds: ["ask_cost"],
              evidenceTags: ["clear_financial_language", "secure_banking_practice"],
            },
          ],
        },
        {
          id: "verify_security",
          retryPrompt: "Confirma de manera segura la identidad o información del destinatario.",
          responses: [
            {
              id: "verify_security_response",
              rule: { type: "contains_any", values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"] },
              reply: "Gracias. Continuemos.",
              nextStepId: "choose_option",
              objectiveIds: ["verify_security"],
              evidenceTags: ["clear_financial_language", "secure_banking_practice"],
            },
          ],
        },
        {
          id: "choose_option",
          retryPrompt: "Elige la opción o solución apropiada.",
          responses: [
            {
              id: "choose_option_response",
              rule: { type: "contains_any", values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"] },
              reply: "Gracias. Continuemos.",
              nextStepId: "confirm_result",
              objectiveIds: ["choose_option"],
              evidenceTags: ["clear_financial_language", "secure_banking_practice"],
            },
          ],
        },
        {
          id: "confirm_result",
          retryPrompt: "Confirma el resultado y el próximo paso.",
          responses: [
            {
              id: "confirm_result_response",
              rule: { type: "contains_any", values: ["entiendo", "de acuerdo", "confirmo", "sí", "gracias", "quiero continuar"] },
              reply: "La conversación bancaria se completó correctamente.",
              completeMission: true,
              objectiveIds: ["confirm_result"],
              evidenceTags: ["clear_financial_language", "secure_banking_practice", "mission_complete"],
            },
          ],
        }
      ],
    },
    en: {
      opening: "Practice a banking conversation: Ask About Credit Cards.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "state_need",
          retryPrompt: "State which banking service you need.",
          responseSelection: "random_match",
          responses: [
            {
              id: "rewards",
              rule: { type: "contains_any", values: ["ask about cash-back rewards", "2% cash back"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "ask about cash-back rewards", bankingDetail: "2% cash back" },
            },
            {
              id: "apr",
              rule: { type: "contains_any", values: ["ask about the APR", "24.99%"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "ask about the APR", bankingDetail: "24.99%" },
            },
            {
              id: "minimum",
              rule: { type: "contains_any", values: ["ask about the minimum payment", "$35"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "ask about the minimum payment", bankingDetail: "$35" },
            },
            {
              id: "due",
              rule: { type: "contains_any", values: ["change the payment due date", "the 15th"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "change the payment due date", bankingDetail: "the 15th" },
            },
            {
              id: "limit",
              rule: { type: "contains_any", values: ["request a credit limit increase", "$5,000"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "request a credit limit increase", bankingDetail: "$5,000" },
            }
          ],
        },
        {
          id: "confirm_details",
          retryPrompt: "Confirm the account, amount, card, or service details.",
          responses: [
            {
              id: "confirm_details_response",
              rule: { type: "contains_any", values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"] },
              reply: "Thank you. Let's continue.",
              nextStepId: "ask_cost",
              objectiveIds: ["confirm_details"],
              evidenceTags: ["clear_financial_language", "secure_banking_practice"],
            },
          ],
        },
        {
          id: "ask_cost",
          retryPrompt: "Ask about fees, interest, limits, or timing.",
          responses: [
            {
              id: "ask_cost_response",
              rule: { type: "contains_any", values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"] },
              reply: "Thank you. Let's continue.",
              nextStepId: "verify_security",
              objectiveIds: ["ask_cost"],
              evidenceTags: ["clear_financial_language", "secure_banking_practice"],
            },
          ],
        },
        {
          id: "verify_security",
          retryPrompt: "Confirm identity or recipient information securely.",
          responses: [
            {
              id: "verify_security_response",
              rule: { type: "contains_any", values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"] },
              reply: "Thank you. Let's continue.",
              nextStepId: "choose_option",
              objectiveIds: ["verify_security"],
              evidenceTags: ["clear_financial_language", "secure_banking_practice"],
            },
          ],
        },
        {
          id: "choose_option",
          retryPrompt: "Choose the appropriate option or resolution.",
          responses: [
            {
              id: "choose_option_response",
              rule: { type: "contains_any", values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"] },
              reply: "Thank you. Let's continue.",
              nextStepId: "confirm_result",
              objectiveIds: ["choose_option"],
              evidenceTags: ["clear_financial_language", "secure_banking_practice"],
            },
          ],
        },
        {
          id: "confirm_result",
          retryPrompt: "Confirm the result and next step.",
          responses: [
            {
              id: "confirm_result_response",
              rule: { type: "contains_any", values: ["i understand", "okay", "i confirm", "yes", "thank you", "i want to continue"] },
              reply: "The banking conversation is complete.",
              completeMission: true,
              objectiveIds: ["confirm_result"],
              evidenceTags: ["clear_financial_language", "secure_banking_practice", "mission_complete"],
            },
          ],
        }
      ],
    }
  },
};

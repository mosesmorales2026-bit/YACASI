import { ScenarioDefinition } from "../../services/scenario/types";

export const mission036Scenario: ScenarioDefinition = {
  missionIdPrefix: "036",
  title: "Use an ATM",
  speaker: "bank_assistant",
  estimatedMinutes: 10,
  xp: 360,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación bancaria: Use an ATM.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "state_need",
          retryPrompt: "Di qué servicio bancario necesitas.",
          responseSelection: "random_match",
          responses: [
            {
              id: "withdraw",
              rule: { type: "contains_any", values: ["retirar efectivo", "$100"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "retirar efectivo", bankingDetail: "$100" },
            },
            {
              id: "balance",
              rule: { type: "contains_any", values: ["consultar mi saldo", "available balance"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "consultar mi saldo", bankingDetail: "available balance" },
            },
            {
              id: "fee",
              rule: { type: "contains_any", values: ["preguntar por la tarifa del cajero", "$3"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "preguntar por la tarifa del cajero", bankingDetail: "$3" },
            },
            {
              id: "retained",
              rule: { type: "contains_any", values: ["reportar que el cajero retuvo mi tarjeta", "call the bank"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "reportar que el cajero retuvo mi tarjeta", bankingDetail: "call the bank" },
            },
            {
              id: "language",
              rule: { type: "contains_any", values: ["cambiar el idioma del cajero", "English or Spanish"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "cambiar el idioma del cajero", bankingDetail: "English or Spanish" },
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
      opening: "Practice a banking conversation: Use an ATM.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "state_need",
          retryPrompt: "State which banking service you need.",
          responseSelection: "random_match",
          responses: [
            {
              id: "withdraw",
              rule: { type: "contains_any", values: ["withdraw cash", "$100"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "withdraw cash", bankingDetail: "$100" },
            },
            {
              id: "balance",
              rule: { type: "contains_any", values: ["check my balance", "available balance"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "check my balance", bankingDetail: "available balance" },
            },
            {
              id: "fee",
              rule: { type: "contains_any", values: ["ask about the ATM fee", "$3"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "ask about the ATM fee", bankingDetail: "$3" },
            },
            {
              id: "retained",
              rule: { type: "contains_any", values: ["report that the ATM kept my card", "call the bank"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "report that the ATM kept my card", bankingDetail: "call the bank" },
            },
            {
              id: "language",
              rule: { type: "contains_any", values: ["change the ATM language", "English or Spanish"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "change the ATM language", bankingDetail: "English or Spanish" },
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

import { ScenarioDefinition } from "../../services/scenario/types";

export const mission039Scenario: ScenarioDefinition = {
  missionIdPrefix: "039",
  title: "Report a Lost Card",
  speaker: "fraud_representative",
  estimatedMinutes: 10,
  xp: 390,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación bancaria: Report a Lost Card.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "state_need",
          retryPrompt: "Di qué servicio bancario necesitas.",
          responseSelection: "random_match",
          responses: [
            {
              id: "lost",
              rule: { type: "contains_any", values: ["reportar una tarjeta de débito perdida", "freeze immediately"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "reportar una tarjeta de débito perdida", bankingDetail: "freeze immediately" },
            },
            {
              id: "stolen",
              rule: { type: "contains_any", values: ["reportar una tarjeta de crédito robada", "urgent replacement"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "reportar una tarjeta de crédito robada", bankingDetail: "urgent replacement" },
            },
            {
              id: "charge",
              rule: { type: "contains_any", values: ["reportar un cargo no reconocido", "$78.42"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "reportar un cargo no reconocido", bankingDetail: "$78.42" },
            },
            {
              id: "temporary",
              rule: { type: "contains_any", values: ["bloquear temporalmente mi tarjeta", "unlock later"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "bloquear temporalmente mi tarjeta", bankingDetail: "unlock later" },
            },
            {
              id: "replacement",
              rule: { type: "contains_any", values: ["preguntar por la entrega del reemplazo", "five to seven days"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "preguntar por la entrega del reemplazo", bankingDetail: "five to seven days" },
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
      opening: "Practice a banking conversation: Report a Lost Card.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "state_need",
          retryPrompt: "State which banking service you need.",
          responseSelection: "random_match",
          responses: [
            {
              id: "lost",
              rule: { type: "contains_any", values: ["report a lost debit card", "freeze immediately"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "report a lost debit card", bankingDetail: "freeze immediately" },
            },
            {
              id: "stolen",
              rule: { type: "contains_any", values: ["report a stolen credit card", "urgent replacement"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "report a stolen credit card", bankingDetail: "urgent replacement" },
            },
            {
              id: "charge",
              rule: { type: "contains_any", values: ["report an unrecognized charge", "$78.42"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "report an unrecognized charge", bankingDetail: "$78.42" },
            },
            {
              id: "temporary",
              rule: { type: "contains_any", values: ["temporarily lock my card", "unlock later"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "temporarily lock my card", bankingDetail: "unlock later" },
            },
            {
              id: "replacement",
              rule: { type: "contains_any", values: ["ask about replacement delivery", "five to seven days"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "ask about replacement delivery", bankingDetail: "five to seven days" },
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

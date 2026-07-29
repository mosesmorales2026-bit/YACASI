import { ScenarioDefinition } from "../../services/scenario/types";

export const mission037Scenario: ScenarioDefinition = {
  missionIdPrefix: "037",
  title: "Open a Bank Account",
  speaker: "banker",
  estimatedMinutes: 10,
  xp: 370,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación bancaria: Open a Bank Account.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "state_need",
          retryPrompt: "Di qué servicio bancario necesitas.",
          responseSelection: "random_match",
          responses: [
            {
              id: "checking",
              rule: { type: "contains_any", values: ["abrir una cuenta corriente", "debit card"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "abrir una cuenta corriente", bankingDetail: "debit card" },
            },
            {
              id: "savings",
              rule: { type: "contains_any", values: ["abrir una cuenta de ahorros", "interest"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "abrir una cuenta de ahorros", bankingDetail: "interest" },
            },
            {
              id: "joint",
              rule: { type: "contains_any", values: ["abrir una cuenta conjunta", "two account holders"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "abrir una cuenta conjunta", bankingDetail: "two account holders" },
            },
            {
              id: "student",
              rule: { type: "contains_any", values: ["preguntar por una cuenta estudiantil", "no monthly fee"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "preguntar por una cuenta estudiantil", bankingDetail: "no monthly fee" },
            },
            {
              id: "documents",
              rule: { type: "contains_any", values: ["preguntar qué documentos se requieren", "ID and proof of address"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "preguntar qué documentos se requieren", bankingDetail: "ID and proof of address" },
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
      opening: "Practice a banking conversation: Open a Bank Account.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "state_need",
          retryPrompt: "State which banking service you need.",
          responseSelection: "random_match",
          responses: [
            {
              id: "checking",
              rule: { type: "contains_any", values: ["open a checking account", "debit card"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "open a checking account", bankingDetail: "debit card" },
            },
            {
              id: "savings",
              rule: { type: "contains_any", values: ["open a savings account", "interest"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "open a savings account", bankingDetail: "interest" },
            },
            {
              id: "joint",
              rule: { type: "contains_any", values: ["open a joint account", "two account holders"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "open a joint account", bankingDetail: "two account holders" },
            },
            {
              id: "student",
              rule: { type: "contains_any", values: ["ask about a student account", "no monthly fee"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "ask about a student account", bankingDetail: "no monthly fee" },
            },
            {
              id: "documents",
              rule: { type: "contains_any", values: ["ask which documents are required", "ID and proof of address"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "ask which documents are required", bankingDetail: "ID and proof of address" },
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

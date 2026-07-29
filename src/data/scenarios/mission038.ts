import { ScenarioDefinition } from "../../services/scenario/types";

export const mission038Scenario: ScenarioDefinition = {
  missionIdPrefix: "038",
  title: "Transfer Money",
  speaker: "bank_representative",
  estimatedMinutes: 10,
  xp: 380,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Practica una conversación bancaria: Transfer Money.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "state_need",
          retryPrompt: "Di qué servicio bancario necesitas.",
          responseSelection: "random_match",
          responses: [
            {
              id: "internal",
              rule: { type: "contains_any", values: ["transferir dinero entre mis cuentas", "$500"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "transferir dinero entre mis cuentas", bankingDetail: "$500" },
            },
            {
              id: "person",
              rule: { type: "contains_any", values: ["enviar dinero a otra persona", "$50"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "enviar dinero a otra persona", bankingDetail: "$50" },
            },
            {
              id: "wire",
              rule: { type: "contains_any", values: ["hacer una transferencia bancaria", "$1,200"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "hacer una transferencia bancaria", bankingDetail: "$1,200" },
            },
            {
              id: "international",
              rule: { type: "contains_any", values: ["enviar dinero internacionalmente", "$300"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "enviar dinero internacionalmente", bankingDetail: "$300" },
            },
            {
              id: "limit",
              rule: { type: "contains_any", values: ["preguntar por mi límite diario", "$2,500"] },
              reply: "Entiendo. Confirma los detalles importantes.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "preguntar por mi límite diario", bankingDetail: "$2,500" },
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
      opening: "Practice a banking conversation: Transfer Money.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "state_need",
          retryPrompt: "State which banking service you need.",
          responseSelection: "random_match",
          responses: [
            {
              id: "internal",
              rule: { type: "contains_any", values: ["transfer money between my accounts", "$500"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "transfer money between my accounts", bankingDetail: "$500" },
            },
            {
              id: "person",
              rule: { type: "contains_any", values: ["send money to another person", "$50"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "send money to another person", bankingDetail: "$50" },
            },
            {
              id: "wire",
              rule: { type: "contains_any", values: ["make a wire transfer", "$1,200"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "make a wire transfer", bankingDetail: "$1,200" },
            },
            {
              id: "international",
              rule: { type: "contains_any", values: ["send money internationally", "$300"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "send money internationally", bankingDetail: "$300" },
            },
            {
              id: "limit",
              rule: { type: "contains_any", values: ["ask about my daily transfer limit", "$2,500"] },
              reply: "I understand. Confirm the important details.",
              nextStepId: "confirm_details",
              objectiveIds: ["state_need"],
              evidenceTags: ["banking_scenario_selected"],
              memoryUpdates: { bankingAction: "ask about my daily transfer limit", bankingDetail: "$2,500" },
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

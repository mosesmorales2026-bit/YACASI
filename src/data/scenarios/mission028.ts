import { ScenarioDefinition } from "../../services/scenario/types";

export const mission028Scenario: ScenarioDefinition = {
  missionIdPrefix: "028",
  title: "Pick Up a Prescription",
  speaker: "pharmacist",
  estimatedMinutes: 8,
  xp: 280,
  objectiveCount: 6,
  variants: {
    es: {
      opening: "Tu receta está lista. Confirma tu identidad, revisa el medicamento y completa la compra.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        { id: "request_pickup", retryPrompt: "Di que vienes a recoger una receta.", responses: [{ id: "start_pickup", rule: { type: "contains_any", values: ["vengo a recoger una receta", "quiero recoger mi medicamento", "mi receta está lista", "mi receta esta lista"] }, reply: "Claro. ¿Cuál es su nombre completo?", nextStepId: "confirm_identity", objectiveIds: ["request_pickup"], evidenceTags: ["prescription_pickup_request"] }] },
        { id: "confirm_identity", retryPrompt: "Da tu nombre completo.", responseSelection: "random_match", responses: [
          { id: "identity_one", rule: { type: "contains_any", values: ["carlos rivera", "me llamo carlos rivera"] }, reply: "Gracias. ¿Cuál es su fecha de nacimiento?", nextStepId: "confirm_birthdate", objectiveIds: ["confirm_identity"], evidenceTags: ["name_verified"], memoryUpdates: { patientName: "Carlos Rivera", medicationName: "amoxicilina", medicationStrength: "500 mg", quantity: "21 cápsulas", copay: "$12.00" } },
          { id: "identity_two", rule: { type: "contains_any", values: ["ana morales", "me llamo ana morales"] }, reply: "Gracias. ¿Cuál es su fecha de nacimiento?", nextStepId: "confirm_birthdate", objectiveIds: ["confirm_identity"], evidenceTags: ["name_verified"], memoryUpdates: { patientName: "Ana Morales", medicationName: "ibuprofeno", medicationStrength: "600 mg", quantity: "30 tabletas", copay: "$8.50" } },
          { id: "identity_three", rule: { type: "contains_any", values: ["jose martinez", "josé martínez", "me llamo jose martinez"] }, reply: "Gracias. ¿Cuál es su fecha de nacimiento?", nextStepId: "confirm_birthdate", objectiveIds: ["confirm_identity"], evidenceTags: ["name_verified"], memoryUpdates: { patientName: "José Martínez", medicationName: "loratadina", medicationStrength: "10 mg", quantity: "30 tabletas", copay: "$5.00" } }
        ] },
        { id: "confirm_birthdate", retryPrompt: "Da tu fecha de nacimiento.", responses: [{ id: "birthdate_verified", rule: { type: "contains_any", values: ["16 de noviembre de 1990", "dieciséis de noviembre de 1990", "mi fecha de nacimiento es el 16 de noviembre"] }, reply: "Gracias. Tengo {{medicationName}} de {{medicationStrength}}, cantidad de {{quantity}}. ¿Es correcto?", nextStepId: "verify_medication", objectiveIds: ["confirm_birthdate"], evidenceTags: ["birthdate_verified", "conversation_memory_used"] }] },
        { id: "verify_medication", retryPrompt: "Confirma el medicamento o señala un error.", responses: [
          { id: "medication_correct", rule: { type: "contains_any", values: ["sí, es correcto", "si, es correcto", "ese es mi medicamento", "todo está correcto", "todo esta correcto"] }, reply: "Perfecto. El copago es {{copay}}. ¿Tarjeta o efectivo?", nextStepId: "choose_payment", objectiveIds: ["verify_medication"], evidenceTags: ["medication_verified", "conversation_memory_used"] },
          { id: "medication_question", rule: { type: "contains_any", values: ["creo que hay un error", "ese no es mi medicamento", "la dosis no es correcta"] }, reply: "Revisaré la receta con el farmacéutico.", nextStepId: "resolve_verification", objectiveIds: ["verify_medication"], evidenceTags: ["medication_verification_issue"] }
        ] },
        { id: "resolve_verification", retryPrompt: "Confirma que puedes esperar.", responses: [{ id: "wait_for_verification", rule: { type: "contains_any", values: ["sí, puedo esperar", "si, puedo esperar", "por favor verifíquelo", "por favor verifiquelo"] }, reply: "La receta fue verificada. El copago es {{copay}}.", nextStepId: "choose_payment", objectiveIds: ["resolve_verification"], evidenceTags: ["verification_completed"] }] },
        { id: "choose_payment", retryPrompt: "Elige tarjeta o efectivo.", responses: [
          { id: "pay_card", rule: { type: "contains_any", values: ["pagaré con tarjeta", "pagare con tarjeta", "con tarjeta"] }, reply: "La transacción fue aprobada. ¿Tiene preguntas para el farmacéutico?", nextStepId: "pharmacist_question", objectiveIds: ["choose_payment"], evidenceTags: ["card_payment"] },
          { id: "pay_cash", rule: { type: "contains_any", values: ["pagaré en efectivo", "pagare en efectivo", "en efectivo"] }, reply: "Aquí tiene su cambio. ¿Tiene preguntas para el farmacéutico?", nextStepId: "pharmacist_question", objectiveIds: ["choose_payment"], evidenceTags: ["cash_payment"] }
        ] },
        { id: "pharmacist_question", retryPrompt: "Pregunta cómo tomarlo o rechaza la consulta.", responses: [
          { id: "ask_directions", rule: { type: "contains_any", values: ["cómo debo tomarlo", "como debo tomarlo", "cuántas veces al día", "cuantas veces al dia", "debo tomarlo con comida"] }, reply: "Siga la etiqueta. El farmacéutico explicará la dosis y precauciones.", nextStepId: "confirm_pickup", objectiveIds: ["pharmacist_question"], evidenceTags: ["medication_counseling_requested"] },
          { id: "decline_consultation", rule: { type: "contains_any", values: ["no tengo preguntas", "no, gracias", "ya entiendo las instrucciones"] }, reply: "Las instrucciones están en la etiqueta y la hoja informativa.", nextStepId: "confirm_pickup", objectiveIds: ["pharmacist_question"], evidenceTags: ["consultation_declined"] }
        ] },
        { id: "confirm_pickup", retryPrompt: "Confirma que recibiste el medicamento.", responses: [{ id: "complete_pickup", rule: { type: "contains_any", values: ["ya recibí el medicamento", "ya recibi el medicamento", "gracias por su ayuda", "perfecto, gracias"] }, reply: "Aquí tiene {{medicationName}} de {{medicationStrength}}. Que se mejore.", completeMission: true, objectiveIds: ["confirm_pickup"], evidenceTags: ["prescription_received", "polite_closing", "conversation_memory_used"] }] }
      ]
    },
    en: {
      opening: "Your prescription is ready. Confirm your identity, review the medication, and complete the purchase.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        { id: "request_pickup", retryPrompt: "Say that you are here to pick up a prescription.", responses: [{ id: "start_pickup", rule: { type: "contains_any", values: ["i'm here to pick up a prescription", "im here to pick up a prescription", "i want to pick up my medication", "my prescription is ready"] }, reply: "Of course. What is your full name?", nextStepId: "confirm_identity", objectiveIds: ["request_pickup"], evidenceTags: ["prescription_pickup_request"] }] },
        { id: "confirm_identity", retryPrompt: "Give your full name.", responseSelection: "random_match", responses: [
          { id: "identity_one", rule: { type: "contains_any", values: ["carlos rivera", "my name is carlos rivera"] }, reply: "Thank you. What is your date of birth?", nextStepId: "confirm_birthdate", objectiveIds: ["confirm_identity"], evidenceTags: ["name_verified"], memoryUpdates: { patientName: "Carlos Rivera", medicationName: "amoxicillin", medicationStrength: "500 mg", quantity: "21 capsules", copay: "$12.00" } },
          { id: "identity_two", rule: { type: "contains_any", values: ["ana morales", "my name is ana morales"] }, reply: "Thank you. What is your date of birth?", nextStepId: "confirm_birthdate", objectiveIds: ["confirm_identity"], evidenceTags: ["name_verified"], memoryUpdates: { patientName: "Ana Morales", medicationName: "ibuprofen", medicationStrength: "600 mg", quantity: "30 tablets", copay: "$8.50" } },
          { id: "identity_three", rule: { type: "contains_any", values: ["jose martinez", "my name is jose martinez"] }, reply: "Thank you. What is your date of birth?", nextStepId: "confirm_birthdate", objectiveIds: ["confirm_identity"], evidenceTags: ["name_verified"], memoryUpdates: { patientName: "Jose Martinez", medicationName: "loratadine", medicationStrength: "10 mg", quantity: "30 tablets", copay: "$5.00" } }
        ] },
        { id: "confirm_birthdate", retryPrompt: "Give your date of birth.", responses: [{ id: "birthdate_verified", rule: { type: "contains_any", values: ["november 16, 1990", "november sixteenth, 1990", "my date of birth is november 16"] }, reply: "Thank you. I have {{medicationName}} {{medicationStrength}}, quantity {{quantity}}. Is that correct?", nextStepId: "verify_medication", objectiveIds: ["confirm_birthdate"], evidenceTags: ["birthdate_verified", "conversation_memory_used"] }] },
        { id: "verify_medication", retryPrompt: "Confirm the medication or report an error.", responses: [
          { id: "medication_correct", rule: { type: "contains_any", values: ["yes, that's correct", "yes, thats correct", "that is my medication", "everything is correct"] }, reply: "Perfect. Your copay is {{copay}}. Card or cash?", nextStepId: "choose_payment", objectiveIds: ["verify_medication"], evidenceTags: ["medication_verified", "conversation_memory_used"] },
          { id: "medication_question", rule: { type: "contains_any", values: ["i think there is an error", "that is not my medication", "the dose is not correct"] }, reply: "I'll review the prescription with the pharmacist.", nextStepId: "resolve_verification", objectiveIds: ["verify_medication"], evidenceTags: ["medication_verification_issue"] }
        ] },
        { id: "resolve_verification", retryPrompt: "Confirm that you can wait.", responses: [{ id: "wait_for_verification", rule: { type: "contains_any", values: ["yes, i can wait", "please verify it", "i'll wait", "ill wait"] }, reply: "The prescription was verified. Your copay is {{copay}}.", nextStepId: "choose_payment", objectiveIds: ["resolve_verification"], evidenceTags: ["verification_completed"] }] },
        { id: "choose_payment", retryPrompt: "Choose card or cash.", responses: [
          { id: "pay_card", rule: { type: "contains_any", values: ["i'll pay by card", "ill pay by card", "card, please"] }, reply: "The transaction was approved. Any questions for the pharmacist?", nextStepId: "pharmacist_question", objectiveIds: ["choose_payment"], evidenceTags: ["card_payment"] },
          { id: "pay_cash", rule: { type: "contains_any", values: ["i'll pay in cash", "ill pay in cash", "cash, please"] }, reply: "Here is your change. Any questions for the pharmacist?", nextStepId: "pharmacist_question", objectiveIds: ["choose_payment"], evidenceTags: ["cash_payment"] }
        ] },
        { id: "pharmacist_question", retryPrompt: "Ask how to take it or decline counseling.", responses: [
          { id: "ask_directions", rule: { type: "contains_any", values: ["how should i take it", "how many times a day", "should i take it with food"] }, reply: "Follow the label. The pharmacist will explain the dose and precautions.", nextStepId: "confirm_pickup", objectiveIds: ["pharmacist_question"], evidenceTags: ["medication_counseling_requested"] },
          { id: "decline_consultation", rule: { type: "contains_any", values: ["i don't have any questions", "i dont have any questions", "no, thank you", "i understand the instructions"] }, reply: "The instructions are on the label and information sheet.", nextStepId: "confirm_pickup", objectiveIds: ["pharmacist_question"], evidenceTags: ["consultation_declined"] }
        ] },
        { id: "confirm_pickup", retryPrompt: "Confirm that you received the medication.", responses: [{ id: "complete_pickup", rule: { type: "contains_any", values: ["i received the medication", "thanks for your help", "perfect, thank you"] }, reply: "Here is your {{medicationName}} {{medicationStrength}}. Feel better soon.", completeMission: true, objectiveIds: ["confirm_pickup"], evidenceTags: ["prescription_received", "polite_closing", "conversation_memory_used"] }] }
      ]
    }
  }
};

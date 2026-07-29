
import { ScenarioDefinition } from "../../services/scenario/types";
export const mission018Scenario: ScenarioDefinition = {
 missionIdPrefix:"018",title:"Pay at Checkout",speaker:"cashier",estimatedMinutes:6,xp:200,objectiveCount:5,
 variants:{
  es:{opening:"Estás en la caja con una chaqueta. Saluda al cajero.",inputPlaceholder:"Responde en español…",completionReply:"¡Misión completada!",steps:[
   {id:"greet",retryPrompt:"Saluda al cajero.",responseSelection:"random_match",responses:[
    {id:"4499",rule:{type:"contains_any",values:["hola","buenos días","buenos dias","buenas tardes"]},reply:"El total es $44.99. ¿Tarjeta o efectivo?",nextStepId:"pay",objectiveIds:["greet"],memoryUpdates:{total:"$44.99",item:"chaqueta"}},
    {id:"5738",rule:{type:"contains_any",values:["hola","buenos días","buenos dias","buenas tardes"]},reply:"El total es $57.38. ¿Tarjeta o efectivo?",nextStepId:"pay",objectiveIds:["greet"],memoryUpdates:{total:"$57.38",item:"chaqueta"}},
    {id:"6215",rule:{type:"contains_any",values:["hola","buenos días","buenos dias","buenas tardes"]},reply:"El total es $62.15. ¿Tarjeta o efectivo?",nextStepId:"pay",objectiveIds:["greet"],memoryUpdates:{total:"$62.15",item:"chaqueta"}}]},
   {id:"pay",retryPrompt:"Di cómo pagarás.",responses:[
    {id:"card",rule:{type:"contains_any",values:["tarjeta","con tarjeta"]},reply:"Inserta o acerca la tarjeta. ¿Recibo impreso o por correo electrónico?",nextStepId:"receipt",objectiveIds:["pay"],evidenceTags:["card"]},
    {id:"cash",rule:{type:"contains_any",values:["efectivo","en efectivo"]},reply:"Gracias. ¿Quieres un recibo?",nextStepId:"receipt",objectiveIds:["pay"],evidenceTags:["cash"]}]},
   {id:"receipt",retryPrompt:"Elige el recibo o recházalo.",responses:[
    {id:"print",rule:{type:"contains_any",values:["impreso","papel"]},reply:"Aquí tienes el recibo. ¿Necesitas una bolsa?",nextStepId:"bag",objectiveIds:["receipt"]},
    {id:"email",rule:{type:"contains_any",values:["correo","email"]},reply:"Lo enviaremos por correo. ¿Necesitas una bolsa?",nextStepId:"bag",objectiveIds:["receipt"]},
    {id:"none",rule:{type:"contains_any",values:["no gracias","sin recibo"]},reply:"Está bien. ¿Necesitas una bolsa?",nextStepId:"bag",objectiveIds:["receipt"]}]},
   {id:"bag",retryPrompt:"Acepta o rechaza la bolsa.",responses:[
    {id:"yes",rule:{type:"contains_any",values:["sí","si","bolsa por favor"]},reply:"Pondré la {{item}} en una bolsa. El pago de {{total}} fue aprobado.",nextStepId:"close",objectiveIds:["bag"]},
    {id:"no",rule:{type:"contains_any",values:["no gracias","sin bolsa"]},reply:"Entendido. El pago de {{total}} fue aprobado.",nextStepId:"close",objectiveIds:["bag"]}]},
   {id:"close",retryPrompt:"Agradece y despídete.",responses:[{id:"done",rule:{type:"contains_any",values:["gracias","hasta luego","buen día","buen dia"]},reply:"Gracias por tu compra.",completeMission:true,objectiveIds:["close"]}]}]},
  en:{opening:"You're at the register with a jacket. Greet the cashier.",inputPlaceholder:"Answer in English…",completionReply:"Mission complete!",steps:[
   {id:"greet",retryPrompt:"Greet the cashier.",responseSelection:"random_match",responses:[
    {id:"4499",rule:{type:"contains_any",values:["hello","hi","good morning","good afternoon"]},reply:"Your total is $44.99. Card or cash?",nextStepId:"pay",objectiveIds:["greet"],memoryUpdates:{total:"$44.99",item:"jacket"}},
    {id:"5738",rule:{type:"contains_any",values:["hello","hi","good morning","good afternoon"]},reply:"Your total is $57.38. Card or cash?",nextStepId:"pay",objectiveIds:["greet"],memoryUpdates:{total:"$57.38",item:"jacket"}},
    {id:"6215",rule:{type:"contains_any",values:["hello","hi","good morning","good afternoon"]},reply:"Your total is $62.15. Card or cash?",nextStepId:"pay",objectiveIds:["greet"],memoryUpdates:{total:"$62.15",item:"jacket"}}]},
   {id:"pay",retryPrompt:"Say how you will pay.",responses:[
    {id:"card",rule:{type:"contains_any",values:["card","by card","credit card","debit card"]},reply:"Please insert or tap your card. Printed or email receipt?",nextStepId:"receipt",objectiveIds:["pay"],evidenceTags:["card"]},
    {id:"cash",rule:{type:"contains_any",values:["cash","in cash"]},reply:"Thank you. Would you like a receipt?",nextStepId:"receipt",objectiveIds:["pay"],evidenceTags:["cash"]}]},
   {id:"receipt",retryPrompt:"Choose the receipt or decline it.",responses:[
    {id:"print",rule:{type:"contains_any",values:["printed","paper"]},reply:"Here is your receipt. Do you need a bag?",nextStepId:"bag",objectiveIds:["receipt"]},
    {id:"email",rule:{type:"contains_any",values:["email","by email"]},reply:"We'll email it. Do you need a bag?",nextStepId:"bag",objectiveIds:["receipt"]},
    {id:"none",rule:{type:"contains_any",values:["no thanks","no receipt"]},reply:"All right. Do you need a bag?",nextStepId:"bag",objectiveIds:["receipt"]}]},
   {id:"bag",retryPrompt:"Accept or decline the bag.",responses:[
    {id:"yes",rule:{type:"contains_any",values:["yes","bag please"]},reply:"I'll put the {{item}} in a bag. Your {{total}} payment was approved.",nextStepId:"close",objectiveIds:["bag"]},
    {id:"no",rule:{type:"contains_any",values:["no thanks","no bag"]},reply:"Understood. Your {{total}} payment was approved.",nextStepId:"close",objectiveIds:["bag"]}]},
   {id:"close",retryPrompt:"Thank the cashier and say goodbye.",responses:[{id:"done",rule:{type:"contains_any",values:["thank you","thanks","goodbye","have a good day"]},reply:"Thank you for your purchase.",completeMission:true,objectiveIds:["close"]}]}]}}
};

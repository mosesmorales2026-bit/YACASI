
import { ScenarioDefinition } from "../../services/scenario/types";
export const mission017Scenario: ScenarioDefinition = {
 missionIdPrefix:"017",title:"Return an Item",speaker:"staff",estimatedMinutes:6,xp:200,objectiveCount:5,
 variants:{
  es:{opening:"Compraste una chaqueta ayer y necesitas devolverla.",inputPlaceholder:"Responde en español…",completionReply:"¡Misión completada!",steps:[
   {id:"request",retryPrompt:"Di: Quiero devolver esta chaqueta.",responses:[{id:"ok",rule:{type:"contains_any",values:["quiero devolver","quisiera devolver","necesito devolver"]},reply:"Claro. ¿Por qué quieres devolverla?",nextStepId:"reason",objectiveIds:["request"],memoryUpdates:{item:"chaqueta"}}]},
   {id:"reason",retryPrompt:"Explica la razón.",responses:[
    {id:"size",rule:{type:"contains_any",values:["grande","pequeña","pequena","talla"]},reply:"Entiendo. ¿Tienes el recibo?",nextStepId:"receipt",objectiveIds:["reason"],memoryUpdates:{reason:"talla"}},
    {id:"damage",rule:{type:"contains_any",values:["dañada","danada","rota","defecto"]},reply:"Lamento eso. ¿Tienes el recibo?",nextStepId:"receipt",objectiveIds:["reason"],memoryUpdates:{reason:"daño"}},
    {id:"mind",rule:{type:"contains_any",values:["cambié de opinión","cambie de opinion","no me gusta","ya no la quiero"]},reply:"Entiendo. ¿Tienes el recibo?",nextStepId:"receipt",objectiveIds:["reason"],memoryUpdates:{reason:"opinión"}}]},
   {id:"receipt",retryPrompt:"Di si tienes el recibo.",responses:[
    {id:"yes",rule:{type:"contains_any",values:["sí","si","aquí está","aqui esta","tengo el recibo"]},reply:"Puedes recibir un reembolso de $49.99 o hacer un cambio. ¿Qué prefieres?",nextStepId:"resolution",objectiveIds:["receipt"],memoryUpdates:{amount:"$49.99"}},
    {id:"no",rule:{type:"contains_any",values:["no tengo","perdí","perdi","no lo encuentro"]},reply:"Podemos ofrecer $39.99 en crédito de tienda o hacer un cambio. ¿Qué prefieres?",nextStepId:"resolution",objectiveIds:["receipt"],memoryUpdates:{amount:"$39.99 en crédito"}}]},
   {id:"resolution",retryPrompt:"Elige reembolso, crédito o cambio.",responses:[
    {id:"refund",rule:{type:"contains_any",values:["reembolso","dinero"]},reply:"Procesaré {{amount}}.",nextStepId:"close",objectiveIds:["resolution"]},
    {id:"credit",rule:{type:"contains_any",values:["crédito","credito"]},reply:"Te daré {{amount}}.",nextStepId:"close",objectiveIds:["resolution"]},
    {id:"exchange",rule:{type:"contains_any",values:["cambiar","cambio","otra talla","otro color"]},reply:"Puedes cambiar la {{item}} por otra.",nextStepId:"close",objectiveIds:["resolution"]}]},
   {id:"close",retryPrompt:"Agradece.",responses:[{id:"thanks",rule:{type:"contains_any",values:["gracias","perfecto"]},reply:"Con gusto. La devolución está completa.",completeMission:true,objectiveIds:["close"]}]}]},
  en:{opening:"You bought a jacket yesterday and need to return it.",inputPlaceholder:"Answer in English…",completionReply:"Mission complete!",steps:[
   {id:"request",retryPrompt:"Say: I'd like to return this jacket.",responses:[{id:"ok",rule:{type:"contains_any",values:["i'd like to return","id like to return","i want to return","i need to return"]},reply:"Of course. Why would you like to return it?",nextStepId:"reason",objectiveIds:["request"],memoryUpdates:{item:"jacket"}}]},
   {id:"reason",retryPrompt:"Explain the reason.",responses:[
    {id:"size",rule:{type:"contains_any",values:["too big","too small","wrong size"]},reply:"I understand. Do you have the receipt?",nextStepId:"receipt",objectiveIds:["reason"]},
    {id:"damage",rule:{type:"contains_any",values:["damaged","broken","defective"]},reply:"I'm sorry about that. Do you have the receipt?",nextStepId:"receipt",objectiveIds:["reason"]},
    {id:"mind",rule:{type:"contains_any",values:["changed my mind","don't like it","dont like it","don't want it","dont want it"]},reply:"I understand. Do you have the receipt?",nextStepId:"receipt",objectiveIds:["reason"]}]},
   {id:"receipt",retryPrompt:"Say whether you have the receipt.",responses:[
    {id:"yes",rule:{type:"contains_any",values:["yes","here it is","have the receipt"]},reply:"You can receive a $49.99 refund or exchange it. Which do you prefer?",nextStepId:"resolution",objectiveIds:["receipt"],memoryUpdates:{amount:"$49.99"}},
    {id:"no",rule:{type:"contains_any",values:["don't have","dont have","lost","can't find","cant find"]},reply:"We can offer $39.99 in store credit or an exchange. Which do you prefer?",nextStepId:"resolution",objectiveIds:["receipt"],memoryUpdates:{amount:"$39.99 in store credit"}}]},
   {id:"resolution",retryPrompt:"Choose a refund, store credit, or exchange.",responses:[
    {id:"refund",rule:{type:"contains_any",values:["refund","money back"]},reply:"I'll process {{amount}}.",nextStepId:"close",objectiveIds:["resolution"]},
    {id:"credit",rule:{type:"contains_any",values:["store credit","credit"]},reply:"I'll issue {{amount}}.",nextStepId:"close",objectiveIds:["resolution"]},
    {id:"exchange",rule:{type:"contains_any",values:["exchange","another size","another color"]},reply:"You can exchange the {{item}} for another one.",nextStepId:"close",objectiveIds:["resolution"]}]},
   {id:"close",retryPrompt:"Thank the employee.",responses:[{id:"thanks",rule:{type:"contains_any",values:["thank you","thanks","perfect"]},reply:"You're welcome. The return is complete.",completeMission:true,objectiveIds:["close"]}]}]}}
};

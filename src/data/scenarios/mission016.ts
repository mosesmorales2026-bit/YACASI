
import { ScenarioDefinition } from "../../services/scenario/types";
export const mission016Scenario: ScenarioDefinition = {
  missionIdPrefix:"016", title:"Choose a Color", speaker:"staff", estimatedMinutes:5, xp:180, objectiveCount:4,
  variants:{
    es:{opening:"Encontraste una chaqueta. Pregunta qué colores están disponibles.",inputPlaceholder:"Responde en español…",completionReply:"¡Misión completada!",steps:[
      {id:"ask_colors",retryPrompt:"Pregunta: ¿Qué colores tienen disponibles?",responseSelection:"random_match",responses:[
        {id:"blue_black",rule:{type:"contains_any",values:["qué colores","que colores","colores disponibles"]},reply:"La chaqueta está disponible en azul y negro. ¿Cuál prefieres?",nextStepId:"choose_color",objectiveIds:["ask_colors"],evidenceTags:["color_question"],memoryUpdates:{item:"chaqueta",colorOne:"azul",colorTwo:"negro"}},
        {id:"red_gray",rule:{type:"contains_any",values:["qué colores","que colores","colores disponibles"]},reply:"La chaqueta está disponible en rojo y gris. ¿Cuál prefieres?",nextStepId:"choose_color",objectiveIds:["ask_colors"],evidenceTags:["color_question"],memoryUpdates:{item:"chaqueta",colorOne:"rojo",colorTwo:"gris"}},
        {id:"green_beige",rule:{type:"contains_any",values:["qué colores","que colores","colores disponibles"]},reply:"La chaqueta está disponible en verde y beige. ¿Cuál prefieres?",nextStepId:"choose_color",objectiveIds:["ask_colors"],evidenceTags:["color_question"],memoryUpdates:{item:"chaqueta",colorOne:"verde",colorTwo:"beige"}}]},
      {id:"choose_color",retryPrompt:"Elige un color o pide una recomendación.",responses:[
        {id:"first",rule:{type:"contains_any",values:["azul","rojo","verde","primero"]},reply:"Buena elección. ¿Quieres probarte la {{item}}?",nextStepId:"try_on",objectiveIds:["choose_color"],evidenceTags:["color_choice"],memoryUpdates:{selectedColor:"primero"}},
        {id:"second",rule:{type:"contains_any",values:["negro","gris","beige","segundo"]},reply:"Buena elección. ¿Quieres probarte la {{item}}?",nextStepId:"try_on",objectiveIds:["choose_color"],evidenceTags:["color_choice"],memoryUpdates:{selectedColor:"segundo"}},
        {id:"compare",rule:{type:"contains_any",values:["cuál recomienda","cual recomienda","cuál combina mejor","cual combina mejor"]},reply:"{{colorTwo}} combina con más cosas; {{colorOne}} llama más la atención. ¿Cuál quieres?",nextStepId:"choose_color",objectiveIds:["compare_colors"],evidenceTags:["color_comparison"]}]},
      {id:"try_on",retryPrompt:"Acepta o rechaza probártela.",responses:[
        {id:"yes",rule:{type:"contains_any",values:["sí","si","probar"]},reply:"El probador está al fondo. ¿Te la llevas?",nextStepId:"finish",objectiveIds:["try_on"]},
        {id:"no",rule:{type:"contains_any",values:["no gracias","no, gracias","me la llevo"]},reply:"Entendido. ¿Te la llevas?",nextStepId:"finish",objectiveIds:["try_on"]}]},
      {id:"finish",retryPrompt:"Di si la compras o quieres otro color.",responses:[
        {id:"buy",rule:{type:"contains_any",values:["me la llevo","la compro","sí, la quiero","si, la quiero"]},reply:"Excelente elección.",completeMission:true,objectiveIds:["finish"],evidenceTags:["purchase"]},
        {id:"change",rule:{type:"contains_any",values:["otro color","prefiero el otro","cambiar"]},reply:"Claro. Te ayudaré con otro color.",completeMission:true,objectiveIds:["finish"],evidenceTags:["color_change"]}]}]},
    en:{opening:"You found a jacket. Ask which colors are available.",inputPlaceholder:"Answer in English…",completionReply:"Mission complete!",steps:[
      {id:"ask_colors",retryPrompt:"Ask: What colors do you have available?",responseSelection:"random_match",responses:[
        {id:"blue_black",rule:{type:"contains_any",values:["what colors","which colors","colors available"]},reply:"The jacket is available in blue and black. Which do you prefer?",nextStepId:"choose_color",objectiveIds:["ask_colors"],evidenceTags:["color_question"],memoryUpdates:{item:"jacket",colorOne:"blue",colorTwo:"black"}},
        {id:"red_gray",rule:{type:"contains_any",values:["what colors","which colors","colors available"]},reply:"The jacket is available in red and gray. Which do you prefer?",nextStepId:"choose_color",objectiveIds:["ask_colors"],evidenceTags:["color_question"],memoryUpdates:{item:"jacket",colorOne:"red",colorTwo:"gray"}},
        {id:"green_beige",rule:{type:"contains_any",values:["what colors","which colors","colors available"]},reply:"The jacket is available in green and beige. Which do you prefer?",nextStepId:"choose_color",objectiveIds:["ask_colors"],evidenceTags:["color_question"],memoryUpdates:{item:"jacket",colorOne:"green",colorTwo:"beige"}}]},
      {id:"choose_color",retryPrompt:"Choose a color or ask for a recommendation.",responses:[
        {id:"first",rule:{type:"contains_any",values:["blue","red","green","first"]},reply:"Good choice. Would you like to try on the {{item}}?",nextStepId:"try_on",objectiveIds:["choose_color"],evidenceTags:["color_choice"]},
        {id:"second",rule:{type:"contains_any",values:["black","gray","beige","second"]},reply:"Good choice. Would you like to try on the {{item}}?",nextStepId:"try_on",objectiveIds:["choose_color"],evidenceTags:["color_choice"]},
        {id:"compare",rule:{type:"contains_any",values:["which do you recommend","which matches better","which is better"]},reply:"{{colorTwo}} matches more things; {{colorOne}} stands out more. Which would you like?",nextStepId:"choose_color",objectiveIds:["compare_colors"],evidenceTags:["color_comparison"]}]},
      {id:"try_on",retryPrompt:"Accept or decline trying it on.",responses:[
        {id:"yes",rule:{type:"contains_any",values:["yes","try it on"]},reply:"The fitting room is in the back. Will you take it?",nextStepId:"finish",objectiveIds:["try_on"]},
        {id:"no",rule:{type:"contains_any",values:["no thanks","no, thanks","i'll take it","ill take it"]},reply:"Understood. Will you take it?",nextStepId:"finish",objectiveIds:["try_on"]}]},
      {id:"finish",retryPrompt:"Say whether you will buy it or choose another color.",responses:[
        {id:"buy",rule:{type:"contains_any",values:["i'll take it","ill take it","i'll buy it","ill buy it"]},reply:"Excellent choice.",completeMission:true,objectiveIds:["finish"],evidenceTags:["purchase"]},
        {id:"change",rule:{type:"contains_any",values:["another color","the other one","change color"]},reply:"Of course. I'll help you choose another color.",completeMission:true,objectiveIds:["finish"],evidenceTags:["color_change"]}]}]}}
};

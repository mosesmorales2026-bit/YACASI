import type { LearningDirection } from "../../data/languageConfig";
import { encounters, worldDirection } from "./worldModel";
import type { Locale, StoryDestination } from "./worldModel";

type Practice = Record<Locale,string>;
export function resolveWorldDirection(native?:string, target?:string, saved?:LearningDirection):LearningDirection {
  if(target==="en"||target==="es") return worldDirection(native,target);
  return saved ?? worldDirection(native,target);
}

const goal:Record<StoryDestination,Practice>={
  cafe:{en:"Tell Sofía you’re taking the coffee with you.",es:"Dile a Sofía que te vas a llevar el café."},
  market:{en:"Decline the bag and ask to pay by card.",es:"Rechaza la bolsa y pregunta si puedes pagar con tarjeta."},
  transit:{en:"Ask the driver where to get off.",es:"Pregúntale a la chofer en qué parada te bajas."},
  clock:{en:"Confirm that you should cross the stone bridge and turn left.",es:"Confirma que debes cruzar el puente de piedra y doblar a la izquierda."},
  lantern:{en:"Tell Mateo you agreed to meet here by the lanterns.",es:"Dile a Mateo que quedaron en verse aquí junto a los faroles."},
};
export function missionPractice(destination:StoryDestination,step:number):Practice|undefined {
  return step===encounters[destination].scenes.length-1 ? goal[destination] : undefined;
}

const alternatives:Record<StoryDestination,Record<Locale,readonly string[]>>={
  cafe:{en:["to go","to go please","takeaway","takeaway please","i'll take it to go"],es:["para llevar","es para llevar","me lo llevo","me lo llevo por favor","lo quiero para llevar"]},
  market:{en:["no thanks can i pay by card","no thank you can i pay with a card","no bag can i pay by card","no bag please can i use my card"],es:["no gracias puedo pagar con tarjeta","sin bolsa puedo pagar con tarjeta","no necesito bolsa puedo pagar con tarjeta","no gracias aceptas tarjeta"]},
  transit:{en:["where do i get off","where should i get off","what stop do i get off at","which stop do i get off at"],es:["dónde me bajo","dónde debo bajarme","en qué parada debo bajarme","en qué parada tengo que bajarme"]},
  clock:{en:["the stone bridge then left","cross the stone bridge and turn left","stone bridge then turn left","over the stone bridge then left"],es:["el puente de piedra y luego a la izquierda","cruzo el puente de piedra y doblo a la izquierda","el puente de piedra y después a la izquierda","por el puente de piedra y luego a la izquierda"]},
  lantern:{en:["we agreed to meet here by the lanterns","we said we'd meet here","here by the lanterns","here beside the lanterns"],es:["quedamos en vernos aquí","quedamos aquí junto a los faroles","aquí junto a los faroles","acordamos vernos aquí junto a los faroles"]},
};

function normalized(text:string){
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()
    .replace(/[’']/g,"").replace(/[^\p{L}\p{N}\s]/gu," ").trim().replace(/\s+/g," ");
}
export function recallChoice(destination:StoryDestination,step:number,target:Locale,text:string):number|undefined {
  if(text.length>240||!missionPractice(destination,step)) return undefined;
  const choices=encounters[destination].scenes[step].choices;
  const index=choices.findIndex(choice=>choice.advances);
  if(index<0) return undefined;
  const answer=normalized(text);
  const accepted=[choices[index].line[target],...alternatives[destination][target]];
  return answer && accepted.some(line=>normalized(line)===answer) ? index : undefined;
}

export function spokenReply(destination:StoryDestination,step:number,target:Locale,final:boolean,results:readonly {transcript:string}[]):{heard:string;index:number|undefined}|undefined {
  if(!final)return undefined;
  const heard=results[0]?.transcript.trim();
  if(!heard)return undefined;
  return {heard:heard.slice(0,240),index:recallChoice(destination,step,target,heard)};
}

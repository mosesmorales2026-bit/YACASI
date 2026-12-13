import type { LearningDirection, SupportedLanguageCode } from "../../data/languageConfig";

export type Locale = SupportedLanguageCode;
type Line = Record<Locale, string>;
export type Place = "plaza" | "cafe" | "market" | "transit";
export type Destination = Exclude<Place, "plaza">;
type Position = { x: number; y: number };
type Reply = { line: Line; result: Line; advances: boolean };
type Scene = { prompt: Line; hint: Line; choices: readonly Reply[] };
export type Location = { position: Position; name: Line; color: string; icon: string };
const l = (en: string, es: string): Line => ({ en, es });

export const district: Record<Place, Location> = {
  plaza: { position: {x: 50, y: 51}, name:l("Plaza","Plaza"),color:"#577D67",icon:"⛲" },
  cafe: { position: {x: 26, y: 20}, name:l("Café","Café"),color:"#A45B46",icon:"☕" },
  market: { position: {x: 75, y: 25}, name:l("Market","Mercado"),color:"#806B40",icon:"🧺" },
  transit: { position: {x: 64, y: 82}, name:l("Bus stop","Parada"),color:"#48647E",icon:"🚌" },
};

export const places = Object.keys(district) as Place[];
export const destinations: Destination[] = ["cafe", "market", "transit"];
export const streets: readonly [Place,Place][] = [
  ["plaza","cafe"],["plaza","market"],["plaza","transit"],["cafe","market"],["market","transit"],
];
export function neighbors(from: Place): Place[] {
  return streets.flatMap(([a,b]) => a === from ? [b] : b === from ? [a] : []);
}

export function worldDirection(native?: string, learning?: string): LearningDirection {
  if (learning === "en" || learning === "es") return { native: learning === "en" ? "es" : "en", learning };
  const first: Locale = native === "es" ? "es" : "en";
  return { native: first, learning: first === "es" ? "en" : "es" };
}

const ask = (en: string, es: string, enResult: string, esResult: string, advances: boolean): Reply =>
  ({line:l(en,es),result:l(enResult,esResult),advances});

export type StoryDestination = Destination | "clock" | "lantern";
export const encounters: Record<StoryDestination, {
  character: Line; task: Line; stamp: Line; scenes: readonly Scene[];
}> = {
  cafe: {
    character: l("Emma · Barista", "Sofía · Barista"),
    task: l("Order a coffee and say whether it is for here or to go.", "Pide un café y di si es para aquí o para llevar."),
    stamp: l("Coffee ordered", "Café pedido"),
    scenes:[
      { prompt:l("Hi! What can I get you?", "¡Hola! ¿Qué te sirvo?"),
        hint:l("Ask politely for a coffee. «Quisiera» means “I’d like.”", "Pide un café con cortesía. «I’d like» significa “quisiera”."),
        choices:[
          ask("Where’s the bus stop?", "¿Dónde está la parada?", "Right outside. Did you want to order first?", "Está ahí afuera. ¿Quieres pedir algo primero?", false),
          ask("I’d like a coffee, please.", "Quisiera un café, por favor.", "Of course. One coffee.", "Claro. Un café.", true),
        ] },
      { prompt:l("Is that for here or to go?", "¿Para aquí o para llevar?"),
        hint:l("Say “para llevar” if you are taking the coffee with you.", "Di «to go» si te vas a llevar el café."),
        choices:[
          ask("To go, please.", "Para llevar, por favor.", "Here you go. Have a good day!", "Aquí tienes. ¡Que tengas buen día!", true),
          ask("How much are the apples?", "¿Cuánto cuestan las manzanas?", "We don't sell apples here. For here or to go?", "Aquí no vendemos manzanas. ¿Para aquí o para llevar?", false),
        ] },
    ],
  },
  market: {
    character:l("Sam · Produce seller","Luis · Frutero"),
    task:l("Buy two apples without accidentally paying for a whole bag.", "Compra dos manzanas sin terminar pagando por una bolsa entera."),
    stamp:l("Market purchase", "Compra en el mercado"),
    scenes:[
      { prompt:l("Good morning! What are you looking for?", "¡Buenos días! ¿Qué buscas?"),
        hint:l("«Manzanas» means apples. Tell the seller how many.", "«Apples» significa manzanas. Dile al vendedor cuántas quieres."),
        choices:[
          ask("Two apples, please.", "Dos manzanas, por favor.", "Sure. I’ll pick out two.", "Claro. Te escojo dos.", true),
          ask("The whole bag, please.", "La bolsa entera, por favor.", "A whole bag? That’s more than two apples.", "¿La bolsa entera? Eso es más de dos manzanas.", false),
        ] },
      { prompt:l("That’s three dollars. Would you like a bag?", "Son tres dólares. ¿Quieres una bolsa?"),
        hint:l("You’re carrying a tote. Decline the bag and ask to pay by card.", "Ya tienes una bolsa. Rechaza la bolsa y pregunta si puedes pagar con tarjeta."),
        choices:[
          ask("I'd like two more bags.", "Quisiera dos bolsas más.", "I can give you a bag, but how are you paying?", "Te puedo dar una bolsa, pero ¿cómo vas a pagar?", false),
          ask("No, thanks. Can I pay by card?", "No, gracias. ¿Puedo pagar con tarjeta?", "Yes. Tap here. Thank you!", "Sí. Acerca la tarjeta aquí. ¡Gracias!", true),
        ] },
    ],
  },
  transit: {
    character:l("Jordan · Driver","María · Chofer"),
    task:l("Check whether this bus goes downtown, then find out where to get off.", "Averigua si esta guagua va al centro y en qué parada bajarte."),
    stamp:l("Downtown route", "Ruta al centro"),
    scenes:[
      { prompt:l("Morning! Where are you headed?", "¡Buenos días! ¿Adónde vas?"),
        hint:l("Use «al centro» for downtown. Ask before you get on.", "Usa «downtown» para decir al centro. Pregunta antes de subir."),
        choices:[
          ask("Is there any coffee left?", "¿Queda café?", "Sorry, no coffee on this bus. Where are you going?", "Lo siento, aquí no hay café. ¿Adónde vas?", false),
          ask("Does this bus go downtown?", "¿Esta guagua va al centro?", "Yes, it does. Hop on!", "Sí, va al centro. ¡Súbete!", true),
        ] },
      { prompt:l("Let me know if you need anything else.", "Avísame si necesitas algo más."),
        hint:l("To ask where to get off, start with «¿En qué parada…?»", "Para saber dónde bajarte, pregunta «Which stop…?»"),
        choices:[
          ask("Which stop should I get off at?", "¿En qué parada me bajo?", "Get off at Central Plaza. I’ll call it out.", "Bájate en la Plaza Central. Yo te aviso.", true),
          ask("What’s your name?", "¿Cómo te llamas?", "I’m the driver. Did you need help finding your stop?", "Soy la chofer. ¿Necesitas ayuda para encontrar tu parada?", false),
        ] },
    ],
  },
  clock:{
    character:l("Inés","Inés"),
    task:l("Ask a local how to get to Lantern Garden. Make sure you understand which bridge to cross.", "Pregúntale a alguien cómo llegar al Jardín de los Faroles. Confirma qué puente debes cruzar."),
    stamp:l("Directions confirmed", "Direcciones confirmadas"),
    scenes:[
      {prompt:l("Hey! Are you looking for something?", "¡Hola! ¿Estás buscando algo?"),
       hint:l("Ask «¿Cómo llego…?» when you need directions.", "Pregunta «How do I get to…?» para pedir direcciones."),
       choices:[
        ask("Where’s the river?", "¿Dónde queda el río?", "The river’s nearby. Are you looking for the river or the garden?", "El río queda cerca. ¿Buscas el río o el jardín?",false),
        ask("How do I get to Lantern Garden?", "¿Cómo llego al Jardín de los Faroles?", "Go past the clock and cross the small stone bridge. The path turns left.", "Pasa el reloj y cruza el puentecito de piedra. El camino dobla a la izquierda.",true),
       ]},
      {prompt:l("The river bridge looks similar, so look for the stone bridge by the clock.", "El puente del río se parece, así que busca el de piedra junto al reloj."),
       hint:l("Confirm the key landmark back: «el de piedra», not «el del río».", "Confirma el punto clave: «the stone bridge», no «the river bridge»."),
       choices:[
        ask("Just to make sure: the stone bridge, then left?", "Para confirmar: ¿por el puente de piedra y después a la izquierda?", "Exactly! You’ll see the lanterns from the path.", "¡Exacto! Desde el camino vas a ver los faroles.",true),
        ask("So I cross the river bridge, then turn right?", "Entonces, ¿cruzo el puente del río y doblo a la derecha?", "Not quite. The stone bridge by the clock, then left.", "Casi. El puente de piedra junto al reloj y después a la izquierda.",false),
       ]},
    ],
  },
  lantern:{
    character:l("Mateo","Mateo"),
    task:l("Find Mateo by the lanterns and confirm this is where you planned to meet.", "Busca a Mateo junto a los faroles y confirma que quedaron en encontrarse aquí."),
    stamp:l("You found Mateo", "Encontraste a Mateo"),
    scenes:[
      {prompt:l("You made it! Did we say to meet here or back at the plaza?", "¡Llegaste! ¿Quedamos en vernos aquí o en la plaza?"),
       hint:l("Say you arranged to meet here: «Quedamos en vernos aquí».", "Di que acordaron verse aquí: «We said we’d meet here»."),
       choices:[
        ask("We said we’d meet back at the plaza.", "Quedamos en vernos en la plaza.", "Check my note: it says ‘by the lanterns.’ Did we agree to meet here?", "Mira mi nota: dice «junto a los faroles». ¿Quedamos en vernos aquí?",false),
        ask("We said we’d meet here, by the lanterns.", "Quedamos en vernos aquí, junto a los faroles.", "That’s it! When you’re ready to leave, the garden path goes straight to the bus stop.", "¡Eso mismo! Cuando quieras irte, el camino del jardín te lleva directo a la parada de guagua.",true),
       ]},
    ],
  },
};

export function isDestination(value: unknown): value is Destination {
  return typeof value === "string" && destinations.some((d) => d === value);
}
export function normalizeStamps(value: unknown): Destination[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter(isDestination))];
}
export function awardStamp(current: Destination[], stamp: Destination): Destination[] {
  return current.includes(stamp) ? current : [...current, stamp];
}
export function stampKey(scope: string, direction: LearningDirection): string {
  return `yacasi.world-stamps.v1.${scope}.${direction.native}-${direction.learning}`;
}

export type Conversation = {
  destination: StoryDestination;
  step: number;
  feedback?: { text: Line; advance: boolean };
  complete: boolean;
};
export function startEncounter(destination: StoryDestination): Conversation {
  return { destination, step: 0, complete: false };
}
export function replyTo(state: Conversation, index: number): Conversation {
  if (state.complete || state.feedback) return state;
  const choice = encounters[state.destination].scenes[state.step]?.choices[index];
  if (!choice) return state;
  return {...state, feedback: { text: choice.result, advance: choice.advances }};
}
export function advanceEncounter(state: Conversation): Conversation {
  if (state.complete || !state.feedback) return state;
  if (!state.feedback.advance) return {...state, feedback: undefined};
  const next = state.step + 1;
  return next === encounters[state.destination].scenes.length
    ? {...state, feedback: undefined, complete: true}
    : {...state, step: next, feedback: undefined};
}

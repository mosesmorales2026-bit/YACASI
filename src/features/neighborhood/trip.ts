import type { LearningDirection } from "../../data/languageConfig";
import { advanceEncounter, awardStamp, encounters, isDestination, neighbors, normalizeStamps, places,
  replyTo, startEncounter } from "./worldModel";
import type { Conversation, Destination, Place, StoryDestination } from "./worldModel";

export const downtownPlaces = ["downtown","clock","canal","lantern"] as const;
export type DowntownPlace = typeof downtownPlaces[number];
export type WorldPlace = Place | DowntownPlace;
export function isDowntown(place:WorldPlace):place is DowntownPlace {
  return downtownPlaces.some(p=>p===place);
}
export function isStory(place:WorldPlace):place is StoryDestination {
  return isDestination(place) || place==="clock" || place==="lantern";
}
export type Trip = {active:boolean; cafe:boolean; market:boolean; arrived:boolean};
export type WorldGame = {version:2; place:WorldPlace; session:Conversation|null; stamps:Destination[]; trip:Trip; downtown:{directions:boolean; met:boolean}};
export type WorldAction =
  | {type:"start-trip"} | {type:"move"; place:WorldPlace} | {type:"talk"}
  | {type:"close-talk"} | {type:"reply"; index:number} | {type:"advance"};

export function worldSaveKey(scope:string, direction:LearningDirection) {
  return `yacasi.world.v2.${scope}.${direction.native}-${direction.learning}`;
}
export function createWorldGame(stamps:unknown):WorldGame {
  return {version:2,place:"plaza",session:null,stamps:normalizeStamps(stamps),
    trip:{active:false,cafe:false,market:false,arrived:false},downtown:{directions:false,met:false}};
}
export function tripStatus(t:Trip) {
  if(!t.active) return "available";
  if(t.arrived) return "arrived";
  if(t.cafe && t.market) return "ride";
  if(t.cafe) return "need-market";
  if(t.market) return "need-cafe";
  return "need-both";
}
export function travelNeighbors(s:WorldGame):WorldPlace[]{
  if(s.session) return [];
  if(s.place==="downtown") return ["clock","canal","transit"];
  if(s.place==="clock") return s.downtown.directions ? ["downtown","lantern"] : ["downtown"];
  if(s.place==="canal") return ["downtown"];
  if(s.place==="lantern") return s.downtown.met ? ["clock","transit"] : ["clock"];
  const nearby:WorldPlace[]=neighbors(s.place);
  return s.place==="transit" && s.trip.arrived ? [...nearby,"downtown",...(s.downtown.met ? ["lantern" as const] : [])] : nearby;
}

export function transitionWorld(s:WorldGame, a:WorldAction):WorldGame {
  switch(a.type) {
    case "start-trip":
      return s.trip.active || s.session ? s : {...s,trip:{...s.trip,active:true}};
    case "move":
      return s.session || !travelNeighbors(s).includes(a.place) ? s : {...s,place:a.place};
    case "talk":
      return !s.session && isStory(s.place) ? {...s,session:startEncounter(s.place)} : s;
    case "close-talk":
      return s.session ? {...s,session:null} : s;
    case "reply": {
      if(!s.session) return s;
      const updated=replyTo(s.session,a.index);
      return updated===s.session?s:{...s,session:updated};
    }
    case "advance": {
      if(!s.session || s.session.complete) return s;
      const updated=advanceEncounter(s.session);
      if(!updated.complete) return updated===s.session?s:{...s,session:updated};
      const venue=updated.destination;
      if(venue==="clock" || venue==="lantern"){
        return {...s,session:updated,downtown:{directions:true,met:s.downtown.met || venue==="lantern"}};
      }
      const stamps=awardStamp(s.stamps,venue);
      const trip=s.trip.active && (venue==="cafe" || venue==="market") ? {...s.trip,[venue]:true} : s.trip;
      return venue==="transit" && tripStatus(trip)==="ride"
        ? {...s,stamps,place:"downtown",session:null,trip:{...trip,arrived:true}}
        : {...s,stamps,session:updated,trip};
    }
  }
}

function record(v:unknown):Record<string,unknown> | null {
  return v !== null && typeof v==="object" && !Array.isArray(v) ? v as Record<string,unknown> : null;
}
export function decodeWorldGame(raw:string|null,legacy:unknown):WorldGame {
  const fallback=createWorldGame(legacy);
  if(!raw) return fallback;
  try {
    const value=record(JSON.parse(raw));
    if(value?.version!==2) return fallback;
    const storedTrip=record(value.trip);
    const active=storedTrip?.active===true;
    const cafe=active && storedTrip?.cafe===true;
    const market=active && storedTrip?.market===true;
    const arrived=cafe && market && storedTrip?.arrived===true;
    const storedDowntown=record(value.downtown);
    const directions=arrived && storedDowntown?.directions===true;
    const downtown={directions,met:directions && storedDowntown?.met===true};
    const cityPlace=downtownPlaces.find(x=>x===value.place);
    const place=places.find(x=>x===value.place) ??
      (arrived && cityPlace ? cityPlace==="lantern" && !directions ? "downtown" : cityPlace : "plaza");
    const old=record(value.session);
    const trip={active,cafe,market,arrived};
    const stamps=normalizeStamps(value.stamps);
    if(!old || !isStory(place) || old.destination!==place ||
      typeof old.step!=="number" || !Number.isInteger(old.step) || old.step<0 ||
      old.step>=encounters[place].scenes.length) return {version:2,place,trip,downtown,stamps,session:null};
    const choices=encounters[place].scenes[old.step].choices;
    const oldFeedback=record(old.feedback);
    const storedText=record(oldFeedback?.text);
    const match=storedText ? choices.find(c=>c.advances===oldFeedback?.advance &&
      c.result.en===storedText.en && c.result.es===storedText.es) : undefined;
    const complete=old.complete===true && old.step===encounters[place].scenes.length-1 &&
      (place==="clock" ? downtown.directions : place==="lantern" ? downtown.met : stamps.includes(place));
    const session={destination:place,step:old.step,complete,
      ...(!complete && match ? {feedback:{text:match.result,advance:match.advances}} : {})};
    return {version:2,place,trip,downtown,stamps,session};
  } catch { return fallback; }
}

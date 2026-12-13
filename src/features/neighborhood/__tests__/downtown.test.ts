import { createWorldGame, decodeWorldGame, transitionWorld, travelNeighbors } from "../trip";
import type { WorldGame, WorldAction } from "../trip";

const arrival:WorldGame = {...createWorldGame(["cafe","market","transit"]),place:"downtown",
  trip:{active:true,cafe:true,market:true,arrived:true}};
const run=(s:WorldGame,...actions:WorldAction[])=>actions.reduce(transitionWorld,s);
const talk={type:"talk"} as const;
const next={type:"advance"} as const;
const reply=(index:number)=>({type:"reply",index} as const);

describe("Downtown Walk",()=>{
  it("opens connected streets but not the direct shortcut or meeting",()=>{
    expect(travelNeighbors(arrival)).toEqual(["clock","canal","transit"]);
    const canal=run(arrival,{type:"move",place:"canal"});
    expect(canal.place).toBe("canal");
    expect(run(canal,{type:"move",place:"lantern"})).toBe(canal);
    expect(run(arrival,{type:"move",place:"lantern"})).toBe(arrival);
  });
  it("keeps a misunderstood reply across reload and gates the garden on a clarified direction",()=>{
    const clock=run(arrival,{type:"move",place:"clock"});
    expect(travelNeighbors(clock)).not.toContain("lantern");
    const wrong=run(clock,talk,reply(0));
    const restored=decodeWorldGame(JSON.stringify(wrong),[]);
    expect(restored.session?.feedback?.advance).toBe(false);
    const first=run(restored,next,reply(1),next);
    expect(first.session?.step).toBe(1);
    expect(travelNeighbors(first)).not.toContain("lantern");
    const got=run(first,reply(0),next);
    expect(got.downtown.directions).toBe(true);
    expect(got.downtown.met).toBe(false);
    expect(travelNeighbors(got)).not.toContain("lantern"); // leave current conversation before walking
  });
  it("rewards meeting once and persists the two-way shortcut without changing old stamps",()=>{
    const guided=run(arrival,{type:"move",place:"clock"},talk,reply(1),next,reply(0),next,{type:"close-talk"});
    const garden=run(guided,{type:"move",place:"lantern"});
    const wrong=run(garden,talk,reply(0),next);
    expect(wrong.downtown.met).toBe(false);
    const met=run(wrong,reply(1),next,{type:"close-talk"});
    expect(met.downtown.met).toBe(true);
    expect(met.stamps).toHaveLength(3);
    const saved=decodeWorldGame(JSON.stringify(met),[]);
    const back=run(saved,{type:"move",place:"transit"});
    expect(back.place).toBe("transit");
    expect(travelNeighbors(back)).toContain("lantern");
    const replay=run(back,{type:"move",place:"lantern"},talk,reply(1),next,{type:"close-talk"});
    expect(replay).toEqual(met);
  });
  it("migrates Downtown arrival from previous saves and rejects forged shortcuts",()=>{
    const {downtown:_,...legacy}=arrival;
    expect(decodeWorldGame(JSON.stringify(legacy),[])).toEqual(arrival);
    const forged=decodeWorldGame(JSON.stringify({...arrival,place:"lantern",downtown:{directions:false,met:true}}),[]);
    expect(forged.place).toBe("downtown");
    expect(forged.downtown.met).toBe(false);
  });
});

import { createWorldGame, transitionWorld, decodeWorldGame, tripStatus, travelNeighbors, worldSaveKey } from "../trip";
import type { WorldGame, WorldAction } from "../trip";
import { encounters, worldDirection } from "../worldModel";
import type { Destination } from "../worldModel";

function run(s: WorldGame, ...actions: WorldAction[]): WorldGame {
  return actions.reduce(transitionWorld, s);
}
function complete(s: WorldGame, destination: Destination) {
  const res = run(s, {type:"move", place:destination}, {type:"talk"});
  return encounters[destination].scenes.reduce((g, scene) => run(g,
    {type:"reply",index:scene.choices.findIndex(c=>c.advances)}, {type:"advance"}), res);
}

describe("downtown trip", () => {
  it.each([["cafe","market"],["market","cafe"]] as const)("completes in either route order: %s, then %s", (first, second) => {
    let s = run(createWorldGame([]), {type:"start-trip"});
    s = complete(s, first);
    expect(tripStatus(s.trip)).toBe(second==="market"?"need-market":"need-cafe");
    s = run(s,{type:"close-talk"});
    s = complete(s, second);
    expect(tripStatus(s.trip)).toBe("ride");
    s = run(s, {type:"close-talk"});
    if (!travelNeighbors(s).includes("transit")) s = run(s,{type:"move",place:"plaza"});
    s = complete(s, "transit");
    expect(tripStatus(s.trip)).toBe("arrived");
    expect(s.place).toBe("downtown");
    expect(s.session).toBeNull();
    expect(s.stamps).toHaveLength(3);
    expect(travelNeighbors(s)).toEqual(["clock","canal","transit"]);
    expect(run(s, {type:"start-trip"})).toEqual(s);
  });

  it("keeps free exploration separate: an early bus ride or old stamps cannot skip the quest", () => {
    let s = complete(createWorldGame(["cafe","market"]), "transit");
    expect(s.place).toBe("transit");
    expect(tripStatus(s.trip)).toBe("available");
    s = run(s, {type:"close-talk"}, {type:"start-trip"});
    expect(tripStatus(s.trip)).toBe("need-both");
    expect(travelNeighbors(s)).not.toContain("downtown");
  });

  it("restores the exact venue and repair/response state after reload", () => {
    const s = run(createWorldGame([]), {type:"start-trip"},{type:"move",place:"cafe"},{type:"talk"},{type:"reply",index:0});
    const resumed = decodeWorldGame(JSON.stringify(s), []);
    expect(resumed).toEqual(s);
    expect(run(resumed,{type:"advance"}).session?.step).toBe(0);
    expect(resumed.session?.feedback?.advance).toBe(false);
    expect(resumed.stamps).toEqual([]);
  });

  it("migrates old stamps, rejects impossible arrival, validates destination/feedback and scopes by profile + direction", () => {
    expect(decodeWorldGame(null, ["cafe","cafe","transit"]).stamps).toEqual(["cafe","transit"]);
    expect(decodeWorldGame("broken", ["cafe"]).stamps).toEqual(["cafe"]);
    const forged = JSON.stringify({version:2,place:"downtown",trip:{active:true,cafe:false,market:false,arrived:true},session:{destination:"transit",step:99,complete:false},stamps:[]});
    const recovered = decodeWorldGame(forged,[]);
    expect(recovered.place).toBe("plaza");
    expect(recovered.session).toBeNull();
    expect(tripStatus(recovered.trip)).toBe("need-both");
    expect(worldSaveKey("a",worldDirection("en","es"))).not.toBe(worldSaveKey("a",worldDirection("es","en")));
    expect(worldSaveKey("a",worldDirection("en","es"))).not.toBe(worldSaveKey("b",worldDirection("en","es")));
  });

  it("does not duplicate a stamp after replaying a finished encounter", () => {
    let s = complete(createWorldGame([]), "cafe");
    expect(s.stamps).toEqual(["cafe"]);
    s = run(s,{type:"close-talk"});
    s = complete(s, "cafe");
    expect(s.stamps).toEqual(["cafe"]);
    expect(tripStatus(s.trip)).toBe("available");
  });
});

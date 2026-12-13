import { goalCopy } from "../goalCopy";
import { advanceEncounter, awardStamp, destinations, district, encounters, neighbors, normalizeStamps, places, replyTo, stampKey, startEncounter, worldDirection } from "../worldModel";

describe("neighborhood", () => {
  it("connects every playable venue and never teleports across disconnected blocks", () => {
    expect(neighbors("cafe")).not.toContain("transit");
    expect(neighbors("transit")).not.toContain("cafe");
    const discovered = new Set(["plaza"]);
    for (let pass=0;pass<places.length;pass++) for (const place of places) {
      if (discovered.has(place)) neighbors(place).forEach((next) => discovered.add(next));
    }
    expect(discovered.size).toBe(Object.keys(district).length);
  });

  it("uses the requested target language and the opposite support locale", () => {
    expect(worldDirection("es", "en")).toEqual({ native:"es", learning:"en" });
    expect(worldDirection("en", "es")).toEqual({ native:"en", learning:"es" });
    expect(worldDirection("es")).toEqual({ native:"es", learning:"en" });
    expect(worldDirection("bad","bad")).toEqual({ native:"en", learning:"es" });
  });

  it.each(destinations)("retries the same turn after a wrong reply and awards a stamp only after finishing %s", (destination) => {
    let state = startEncounter(destination);
    const scenes = encounters[destination].scenes;
    for (const [step, scene] of scenes.entries()) {
      for (const locale of ["en","es"] as const) {
        expect(scene.prompt[locale]).toBeTruthy();
        expect(scene.hint[locale]).toBeTruthy();
        expect(scene.choices.every((c) => c.line[locale] && c.result[locale])).toBe(true);
      }
      const incorrect = scene.choices.findIndex((c) => !c.advances);
      const correct = scene.choices.findIndex((c) => c.advances);
      const branch = replyTo(state, incorrect);
      expect(branch.feedback?.advance).toBe(false);
      expect(replyTo(branch, correct)).toBe(branch);
      state = advanceEncounter(branch);
      expect(state.step).toBe(step);
      expect(state.complete).toBe(false);
      state = advanceEncounter(replyTo(state, correct));
    }
    expect(state.complete).toBe(true);
    expect(awardStamp([], destination)).toEqual([destination]);
    expect(awardStamp([destination], destination)).toEqual([destination]);
  });

  it("isolates on-device passports and tolerates corrupt stored data", () => {
    expect(normalizeStamps(null)).toEqual([]);
    expect(normalizeStamps(["cafe","bogus","cafe","transit"])).toEqual(["cafe","transit"]);
    const one = stampKey("learner-1", worldDirection("en", "es"));
    expect(one).not.toBe(stampKey("learner-1", worldDirection("es", "en")));
    expect(one).not.toBe(stampKey("learner-2", worldDirection("en", "es")));
  });
});

describe("onboarding goal copy", () => {
  it("uses support-language controls and names the correct target without changing the goal IDs", () => {
    const spanishSupport = goalCopy(worldDirection("es","en"));
    const englishSupport = goalCopy(worldDirection("en","es"));
    expect(spanishSupport.heading).toBe("¿Por qué quieres aprender inglés?");
    expect(spanishSupport.next).toBe("Continuar");
    expect(spanishSupport.choices[0].title).toBe("Conversación de todos los días");
    expect(englishSupport.heading).toBe("Why do you want to learn Spanish?");
    expect(englishSupport.next).toBe("Continue");
    expect(spanishSupport.choices.map((choice) => choice.id)).toEqual(englishSupport.choices.map((choice) => choice.id));
  });
});

import { buildWorldProgress, justCompletedUnit } from "../unitProgress";

describe("buildWorldProgress (unit unlock calculation)", () => {
  it("marks the first unit accessible and not complete with zero completed missions", () => {
    const progress = buildWorldProgress([], "es");
    const firstUnit = progress.unitProgress[0];
    expect(firstUnit.unit).toBe("First Conversations");
    expect(firstUnit.accessible).toBe(true);
    expect(firstUnit.complete).toBe(false);
    expect(firstUnit.completedCount).toBe(0);
  });

  it("locks the second unit until every mission in the first unit is completed", () => {
    const partial = buildWorldProgress(["001-es", "002-es"], "es");
    const secondUnit = partial.unitProgress[1];
    expect(secondUnit.accessible).toBe(false);
  });

  it("unlocks a unit only once ALL of the previous unit's missions are completed", () => {
    const allFirstUnit = buildWorldProgress(
      ["001-es", "002-es", "003-es", "004-es", "005-es", "006-es"],
      "es"
    );
    const firstUnit = allFirstUnit.unitProgress[0];
    const secondUnit = allFirstUnit.unitProgress[1];
    expect(firstUnit.complete).toBe(true);
    expect(secondUnit.accessible).toBe(true);
  });

  it("does not count a language's missions against the other language's progress", () => {
    const esOnly = buildWorldProgress(["001-en", "002-en", "003-en"], "es");
    expect(esOnly.completedMissionCount).toBe(0);
  });
});

describe("justCompletedUnit (unit-completion transition detection)", () => {
  it("returns undefined when no unit newly completed between two states", () => {
    const result = justCompletedUnit(["001-es"], ["001-es", "002-es"], "es");
    expect(result).toBeUndefined();
  });

  it("detects exactly the unit that just became complete", () => {
    const before = ["001-es", "002-es", "003-es", "004-es", "005-es"];
    const after = [...before, "006-es"];
    const result = justCompletedUnit(before, after, "es");
    expect(result?.unit).toBe("First Conversations");
  });

  it("does not re-report a unit that was already complete before this update", () => {
    const before = ["001-es", "002-es", "003-es", "004-es", "005-es", "006-es"];
    const after = [...before, "007-es"];
    const result = justCompletedUnit(before, after, "es");
    expect(result).toBeUndefined();
  });
});

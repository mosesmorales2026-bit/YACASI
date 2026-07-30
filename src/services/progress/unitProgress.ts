import {
  CatalogMission,
  MissionUnit,
  missionCatalog,
  missionUnits,
} from "../../data/missions/catalog";

export type UnitProgress = {
  unit: MissionUnit;
  sequence: number;
  missionRange: string;
  completedMissionIds: string[];
  totalMissions: number;
  completedCount: number;
  percent: number;
  complete: boolean;
  started: boolean;
  accessible: boolean;
  nextMission?: CatalogMission;
};

export type WorldProgress = {
  language: "en" | "es";
  completedMissionCount: number;
  totalMissionCount: number;
  completedUnitCount: number;
  totalUnitCount: number;
  unitProgress: UnitProgress[];
  currentUnit: UnitProgress;
  nextUnit?: UnitProgress;
};

function normalizedCompleted(
  completedMissionIds: string[],
  language: "en" | "es"
) {
  const ids = new Set(completedMissionIds);

  // Backward compatibility for the earliest Alpha profile.
  if (ids.has("001")) ids.add(`001-${language}`);

  return ids;
}

export function buildWorldProgress(
  completedMissionIds: string[],
  language: "en" | "es"
): WorldProgress {
  const completed = normalizedCompleted(completedMissionIds, language);
  const languageMissions = missionCatalog.filter(
    (mission) => mission.language === language
  );

  const unitProgress = missionUnits.map((unit, unitIndex) => {
    const missions = languageMissions
      .filter((mission) => mission.unit === unit.id)
      .sort((a, b) => a.sequence - b.sequence);

    const completedMissionIds = missions
      .filter((mission) => completed.has(mission.id))
      .map((mission) => mission.id);

    const complete =
      missions.length > 0 &&
      completedMissionIds.length === missions.length;

    const previousUnit =
      unitIndex > 0 ? missionUnits[unitIndex - 1] : undefined;

    const previousComplete = previousUnit
      ? languageMissions
          .filter((mission) => mission.unit === previousUnit.id)
          .every((mission) => completed.has(mission.id))
      : true;

    return {
      unit: unit.id,
      sequence: unit.sequence,
      missionRange: unit.missionRange,
      completedMissionIds,
      totalMissions: missions.length,
      completedCount: completedMissionIds.length,
      percent:
        missions.length > 0
          ? Math.round((completedMissionIds.length / missions.length) * 100)
          : 0,
      complete,
      started: completedMissionIds.length > 0,
      accessible: previousComplete,
      nextMission: missions.find(
        (mission) =>
          !completed.has(mission.id) &&
          mission.status === "available" &&
          mission.interactive
      ),
    };
  });

  const currentUnit =
    unitProgress.find((unit) => unit.accessible && !unit.complete) ??
    unitProgress[unitProgress.length - 1];

  const nextUnit = unitProgress.find(
    (unit) => unit.sequence === currentUnit.sequence + 1
  );

  return {
    language,
    completedMissionCount: languageMissions.filter((mission) =>
      completed.has(mission.id)
    ).length,
    totalMissionCount: languageMissions.length,
    completedUnitCount: unitProgress.filter((unit) => unit.complete).length,
    totalUnitCount: unitProgress.length,
    unitProgress,
    currentUnit,
    nextUnit,
  };
}

export function justCompletedUnit(
  previousCompletedMissionIds: string[],
  nextCompletedMissionIds: string[],
  language: "en" | "es"
) {
  const before = buildWorldProgress(previousCompletedMissionIds, language);
  const after = buildWorldProgress(nextCompletedMissionIds, language);

  return after.unitProgress.find((unit) => {
    const previous = before.unitProgress.find(
      (candidate) => candidate.unit === unit.unit
    );

    return unit.complete && !previous?.complete;
  });
}

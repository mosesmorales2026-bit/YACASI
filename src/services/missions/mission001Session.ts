import { mission001 } from "../../data/missions/mission001";
import { MissionAssistanceType } from "../../data/missions/types";

export type MissionObjectiveProgress = {
  objectiveId: string;
  completed: boolean;
};

export type MissionAssistanceUsage = {
  type: MissionAssistanceType;
  count: number;
};

export type Mission001Session = {
  missionId: "001";
  startedAt: string;
  completedAt?: string;
  objectiveProgress: MissionObjectiveProgress[];
  assistance: MissionAssistanceUsage[];
  earnedXp: number;
};

export function createMission001Session(): Mission001Session {
  return {
    missionId: "001",
    startedAt: new Date().toISOString(),
    objectiveProgress: mission001.objectives.map((objective) => ({
      objectiveId: objective.id,
      completed: false,
    })),
    assistance: [
      { type: "hint", count: 0 },
      { type: "translate", count: 0 },
      { type: "repeat", count: 0 },
      { type: "slow", count: 0 },
    ],
    earnedXp: 0,
  };
}

export function markObjectiveComplete(
  session: Mission001Session,
  objectiveId: string
): Mission001Session {
  const alreadyCompleted = session.objectiveProgress.some(
    (item) => item.objectiveId === objectiveId && item.completed
  );

  if (alreadyCompleted) return session;

  const objective = mission001.objectives.find(
    (item) => item.id === objectiveId
  );

  if (!objective) return session;

  return {
    ...session,
    objectiveProgress: session.objectiveProgress.map((item) =>
      item.objectiveId === objectiveId
        ? { ...item, completed: true }
        : item
    ),
    earnedXp: session.earnedXp + objective.xp,
  };
}

export function recordAssistance(
  session: Mission001Session,
  type: MissionAssistanceType
): Mission001Session {
  return {
    ...session,
    assistance: session.assistance.map((item) =>
      item.type === type
        ? { ...item, count: item.count + 1 }
        : item
    ),
  };
}

export function finalizeMission001(
  session: Mission001Session
): Mission001Session {
  const requiredIds = mission001.objectives
    .filter((objective) => objective.required)
    .map((objective) => objective.id);

  const completedIds = session.objectiveProgress
    .filter((item) => item.completed)
    .map((item) => item.objectiveId);

  const complete = requiredIds.every((id) => completedIds.includes(id));

  if (!complete || session.completedAt) return session;

  return {
    ...session,
    completedAt: new Date().toISOString(),
    earnedXp: session.earnedXp + mission001.completionBonusXp,
  };
}

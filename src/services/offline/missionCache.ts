import AsyncStorage from "@react-native-async-storage/async-storage";
import { CachedMissionPackage } from "../../domain/offline";
import {
  missionStorageKey,
  offlineStorageKeys,
} from "./offlineStorageKeys";

interface MissionIndexEntry {
  missionId: string;
  sequence: number;
  version: string;
  language: "en" | "es";
  downloadedAt: string;
}

async function getMissionIndex(): Promise<MissionIndexEntry[]> {
  const value = await AsyncStorage.getItem(
    offlineStorageKeys.missionIndex
  );
  return value ? JSON.parse(value) : [];
}

async function saveMissionIndex(
  index: MissionIndexEntry[]
): Promise<void> {
  await AsyncStorage.setItem(
    offlineStorageKeys.missionIndex,
    JSON.stringify(index)
  );
}

export async function cacheMissionPackage(
  mission: CachedMissionPackage
): Promise<void> {
  await AsyncStorage.setItem(
    missionStorageKey(mission.missionId),
    JSON.stringify(mission)
  );

  const index = await getMissionIndex();
  const next = [
    ...index.filter(
      (entry) => entry.missionId !== mission.missionId
    ),
    {
      missionId: mission.missionId,
      sequence: mission.sequence,
      version: mission.version,
      language: mission.language,
      downloadedAt: mission.downloadedAt,
    },
  ].sort((a, b) => a.sequence - b.sequence);

  await saveMissionIndex(next);
}

export async function getCachedMission(
  missionId: string
): Promise<CachedMissionPackage | null> {
  const value = await AsyncStorage.getItem(
    missionStorageKey(missionId)
  );
  return value ? JSON.parse(value) : null;
}

export async function listCachedMissions(): Promise<
  MissionIndexEntry[]
> {
  return getMissionIndex();
}

export async function removeCachedMission(
  missionId: string
): Promise<void> {
  await AsyncStorage.removeItem(
    missionStorageKey(missionId)
  );

  const index = await getMissionIndex();
  await saveMissionIndex(
    index.filter((entry) => entry.missionId !== missionId)
  );
}

export async function clearMissionCache(): Promise<void> {
  const index = await getMissionIndex();
  await AsyncStorage.multiRemove([
    offlineStorageKeys.missionIndex,
    ...index.map((entry) =>
      missionStorageKey(entry.missionId)
    ),
  ]);
}

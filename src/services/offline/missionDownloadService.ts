import { CachedMissionPackage } from "../../domain/offline";
import { cacheMissionPackage } from "./missionCache";

export interface MissionDownloadSource {
  getMissionPackage(
    missionId: string,
    language: "en" | "es"
  ): Promise<{
    sequence: number;
    version: string;
    payload: unknown;
  }>;
}

export async function downloadMissionForOfflineUse(
  source: MissionDownloadSource,
  missionId: string,
  language: "en" | "es"
): Promise<CachedMissionPackage> {
  const packageData = await source.getMissionPackage(
    missionId,
    language
  );

  const cached: CachedMissionPackage = {
    missionId,
    sequence: packageData.sequence,
    version: packageData.version,
    language,
    payload: packageData.payload,
    downloadedAt: new Date().toISOString(),
  };

  await cacheMissionPackage(cached);
  return cached;
}

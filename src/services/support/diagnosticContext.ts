import * as Device from "expo-device";
import * as Network from "expo-network";
import Constants from "expo-constants";
import { SupportDiagnosticContext } from "../../domain/support";
import { getOfflineStatus } from "../offline/offlineStatus";

export async function buildSupportDiagnosticContext(
  lastRoute?: string
): Promise<SupportDiagnosticContext> {
  const [network, offline] = await Promise.all([
    Network.getNetworkStateAsync(),
    getOfflineStatus(),
  ]);

  return {
    appVersion:
      Constants.expoConfig?.version ??
      Constants.nativeAppVersion ??
      "unknown",
    platform:
      Device.osName === "iOS"
        ? "ios"
        : Device.osName === "Android"
          ? "android"
          : "web",
    deviceModel: Device.modelName ?? undefined,
    operatingSystem:
      [Device.osName, Device.osVersion]
        .filter(Boolean)
        .join(" ") || undefined,
    locale:
      Intl.DateTimeFormat().resolvedOptions().locale,
    timezone:
      Intl.DateTimeFormat().resolvedOptions().timeZone,
    isOnline: Boolean(
      network.isConnected &&
      network.isInternetReachable !== false
    ),
    lastRoute,
    pendingSyncCount: offline.pendingSyncCount,
    failedSyncCount: offline.failedSyncCount,
  };
}

export function sanitizeDiagnosticContext(
  context: SupportDiagnosticContext
): SupportDiagnosticContext {
  return {
    appVersion: context.appVersion,
    platform: context.platform,
    deviceModel: context.deviceModel,
    operatingSystem: context.operatingSystem,
    locale: context.locale,
    timezone: context.timezone,
    isOnline: context.isOnline,
    lastRoute: context.lastRoute,
    pendingSyncCount: context.pendingSyncCount,
    failedSyncCount: context.failedSyncCount,
  };
}

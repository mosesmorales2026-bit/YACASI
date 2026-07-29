import Constants from "expo-constants";
import { RuntimeEnvironment } from "../domain/release";

function required(
  name: string,
  value: string | undefined
): string {
  if (!value) {
    throw new Error(
      `Missing required environment variable: ${name}`
    );
  }
  return value;
}

function booleanValue(
  value: string | boolean | undefined,
  fallback: boolean
): boolean {
  if (typeof value === "boolean") return value;
  if (value === "true") return true;
  if (value === "false") return false;
  return fallback;
}

export function loadRuntimeEnvironment(): RuntimeEnvironment {
  const extra = Constants.expoConfig?.extra ?? {};
  const environment =
    (extra.environment as RuntimeEnvironment["environment"]) ??
    "development";

  const config: RuntimeEnvironment = {
    environment,
    appVersion:
      Constants.expoConfig?.version ?? "0.0.0",
    buildNumber:
      String(
        Constants.expoConfig?.ios?.buildNumber ??
          Constants.expoConfig?.android?.versionCode ??
          "0"
      ),
    supabaseUrl: required(
      "EXPO_PUBLIC_SUPABASE_URL",
      extra.supabaseUrl
    ),
    supabaseAnonKey: required(
      "EXPO_PUBLIC_SUPABASE_ANON_KEY",
      extra.supabaseAnonKey
    ),
    revenueCatPublicKey:
      extra.revenueCatPublicKey ?? undefined,
    speechProvider:
      extra.speechProvider === "production"
        ? "production"
        : "deterministic",
    analyticsEnabled: booleanValue(
      extra.analyticsEnabled,
      environment !== "development"
    ),
    crashReportingEnabled: booleanValue(
      extra.crashReportingEnabled,
      environment !== "development"
    ),
    accountDeletionEnabled: booleanValue(
      extra.accountDeletionEnabled,
      false
    ),
  };

  if (
    environment === "production" &&
    config.speechProvider !== "production"
  ) {
    throw new Error(
      "Production cannot use the deterministic speech provider."
    );
  }

  if (
    environment === "production" &&
    !config.revenueCatPublicKey
  ) {
    throw new Error(
      "Production requires a RevenueCat public key."
    );
  }

  return config;
}

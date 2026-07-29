import "dotenv/config";

const environment =
  process.env.EXPO_PUBLIC_APP_ENV ?? "development";

export default {
  expo: {
    name: "YACASI",
    slug: "yacasi",
    scheme: "yacasi",
    version: "1.0.0",
    orientation: "portrait",
    userInterfaceStyle: "automatic",
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.yacasi.app",
      buildNumber: "1",
      infoPlist: {
        NSMicrophoneUsageDescription:
          "YACASI uses the microphone for speaking and pronunciation practice.",
      },
    },
    android: {
      package: "com.yacasi.app",
      versionCode: 1,
      permissions: ["RECORD_AUDIO", "POST_NOTIFICATIONS"],
    },
    plugins: [
      "expo-router",
      "expo-localization",
      "expo-notifications",
    ],
    extra: {
      environment,
      supabaseUrl:
        process.env.EXPO_PUBLIC_SUPABASE_URL,
      supabaseAnonKey:
        process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
      revenueCatPublicKey:
        process.env.EXPO_PUBLIC_REVENUECAT_KEY,
      speechProvider:
        process.env.EXPO_PUBLIC_SPEECH_PROVIDER ??
        "deterministic",
      analyticsEnabled:
        process.env.EXPO_PUBLIC_ANALYTICS_ENABLED,
      crashReportingEnabled:
        process.env.EXPO_PUBLIC_CRASH_REPORTING_ENABLED,
      accountDeletionEnabled:
        process.env.EXPO_PUBLIC_ACCOUNT_DELETION_ENABLED,
    },
    updates: {
      enabled: true,
      checkAutomatically: "ON_LOAD",
      fallbackToCacheTimeout: 0,
    },
    runtimeVersion: {
      policy: "appVersion",
    },
  },
};

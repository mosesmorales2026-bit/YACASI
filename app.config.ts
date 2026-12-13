import "dotenv/config";

const environment =
  process.env.EXPO_PUBLIC_APP_ENV ?? "development";

export default {
  expo: {
    name: "YACASI",
    slug: "yacasi",
    owner: "mosesmorales",
    scheme: "yacasi",
    version: "1.0.1",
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
    web: {
      name: "YACASI",
      shortName: "YACASI",
      description:
        "Learn by speaking. Practice Spanish or English in real-life conversations.",
      lang: "en",
      favicon: "./assets/images/favicon.png",
      themeColor: "#0B1020",
      backgroundColor: "#0B1020",
      display: "standalone",
      orientation: "portrait",
      // NOTE: "static" output enables full PWA manifest-linking (tested and
      // working — see docs/PHASE4A_CROSS_DEVICE_WEB_PWA_REPORT.md §3) but
      // requires EXPO_PUBLIC_SUPABASE_URL / EXPO_PUBLIC_SUPABASE_ANON_KEY to
      // be present wherever `expo export --platform web` runs, since it
      // prerenders every route in Node. Left unset here so this command
      // keeps succeeding in any environment without real credentials
      // configured; flip to "static" once every build environment that
      // exports web is guaranteed to have them.
    },
    plugins: [
      "expo-router",
      "expo-localization",
      "expo-notifications",
      ["expo-speech-recognition", {
        microphonePermission: "Allow YACASI to hear the phrases you say in language practice.",
        speechRecognitionPermission: "Allow YACASI to turn your practice phrases into text.",
      }],
    ],
    extra: {
      eas: { projectId: "a95138fb-b7a5-498c-9e9e-6b280da2cb6d" },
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

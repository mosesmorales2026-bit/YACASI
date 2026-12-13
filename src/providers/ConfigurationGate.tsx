import React, { PropsWithChildren } from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import { NeighborhoodPreview } from "../features/neighborhood/NeighborhoodPreview";
import { isSupabaseConfigured } from "../config/env";
import { theme } from "../theme/theme";

/**
 * Gates the entire app behind Supabase being configured. Rendered above
 * AppProviders/AuthProvider so that when configuration is missing, nothing
 * that would call Supabase (session restore, sign-in, any repository) ever
 * mounts — there is no auth flow to bypass because none is reachable.
 */
export function ConfigurationGate({ children }: PropsWithChildren) {
  if (isSupabaseConfigured) return <>{children}</>;
  if (process.env.EXPO_PUBLIC_YACASI_OFFLINE_PREVIEW === "1") return <NeighborhoodPreview />;
  return <ConfigurationErrorScreen />;
}

function ConfigurationErrorScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.title}>YACASI isn't available right now</Text>
        <Text style={styles.body}>
          This app can't connect to its backend because required
          configuration is missing. If you're a learner seeing this, please
          check back later.
        </Text>
        <Text style={styles.hint}>
          Setting this app up? Confirm EXPO_PUBLIC_SUPABASE_URL and
          EXPO_PUBLIC_SUPABASE_ANON_KEY are set for this build.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: 24,
    fontWeight: "800",
    textAlign: "center",
  },
  body: {
    color: theme.colors.textSecondary,
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
    maxWidth: 340,
  },
  hint: {
    color: theme.colors.textSecondary,
    fontSize: 13,
    lineHeight: 19,
    textAlign: "center",
    maxWidth: 340,
    opacity: 0.7,
  },
});

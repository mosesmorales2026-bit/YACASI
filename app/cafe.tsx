import { router, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { getCharacterForLearningLanguage } from "../src/data/characters";
import {
  getGuideBehaviorSummary,
  getGuideIntro,
} from "../src/services/character/guide";
import { theme } from "../src/theme/theme";
import { useAuth } from "../src/providers/AuthProvider";

export default function CafeScreen() {
  const params = useLocalSearchParams<{
    native?: string;
    learning?: string;
    goal?: string;
    ability?: string;
    personality?: string;
  }>();
  const { learner, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    // Gate on isAuthenticated (set as soon as a session exists), not on
    // learner (which needs a second async profile fetch to populate) —
    // otherwise a freshly-created account can bounce straight back to
    // sign-up while its profile is still loading.
    if (isLoading || isAuthenticated) return;
    router.replace({
      pathname: "/auth/sign-up",
      params: { ...params, returnTo: "/cafe" },
    });
  }, [isLoading, isAuthenticated]);

  if (isLoading || !learner) {
    return (
      <SafeAreaView style={[styles.screen, styles.centered]}>
        <ActivityIndicator />
      </SafeAreaView>
    );
  }

  const guide = getCharacterForLearningLanguage(params.learning);
  const intro = getGuideIntro(params.learning, params.ability);
  const behavior = getGuideBehaviorSummary(params.personality);

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Text style={styles.backText}>‹</Text>
          </Pressable>

          <View style={styles.locationPill}>
            <Text style={styles.locationText}>☕ CAFÉ</Text>
          </View>
        </View>

        <View style={styles.hero}>
          <View style={styles.avatarOuter}>
            <View style={styles.avatarInner}>
              <Text style={styles.avatarInitial}>{guide.avatarInitial}</Text>
            </View>
          </View>

          <Text style={styles.name}>{guide.name}</Text>
          <Text style={styles.role}>{guide.role}</Text>

          <View style={styles.traitRow}>
            {["Warm", "Natural", "Patient"].map((trait) => (
              <View key={trait} style={styles.traitChip}>
                <Text style={styles.traitText}>{trait}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.messageCard}>
          <Text style={styles.messageEyebrow}>{guide.name.toUpperCase()} SAYS</Text>
          <Text style={styles.message}>{intro}</Text>
        </View>

        <View style={styles.missionCard}>
          <Text style={styles.missionEyebrow}>MISSION 001</Text>
          <Text style={styles.missionTitle}>{params.learning === "en" ? "Meet Alex" : "Meet Sofia"}</Text>
          <Text style={styles.missionCopy}>
            Your goal is simple: greet your guide, tell her your name, and respond
            to a basic introduction.
          </Text>

          <View style={styles.objectiveRow}>
            <Text style={styles.objectiveIcon}>✓</Text>
            <Text style={styles.objectiveText}>Say hello</Text>
          </View>
          <View style={styles.objectiveRow}>
            <Text style={styles.objectiveIcon}>✓</Text>
            <Text style={styles.objectiveText}>Tell your guide your name</Text>
          </View>
          <View style={styles.objectiveRow}>
            <Text style={styles.objectiveIcon}>✓</Text>
            <Text style={styles.objectiveText}>Respond naturally</Text>
          </View>
        </View>

        <View style={styles.styleCard}>
          <Text style={styles.styleLabel}>YOUR TEACHING STYLE</Text>
          <Text style={styles.styleValue}>
            {(params.personality ?? "supportive").replaceAll("_", " ")}
          </Text>
          <Text style={styles.styleCopy}>{behavior}</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Start Mission 001 with Sofia"
          onPress={() =>
            router.push({
              pathname: "/conversation",
              params: {
                ...params,
                character: guide.id,
                mission: "001",
              },
            })
          }
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.primaryButtonPressed,
          ]}
        >
          <Text style={styles.primaryButtonText}>Start conversation</Text>
        </Pressable>

        <Text style={styles.note}>
          Voice and live AI are not connected yet. The next build creates the
          first working conversation interface.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  centered: {
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.xxl,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.surface,
  },
  backText: {
    color: theme.colors.textPrimary,
    fontSize: 32,
    lineHeight: 34,
    marginTop: -2,
  },
  locationPill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.surfaceRaised,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  locationText: {
    color: theme.colors.textSecondary,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
  },
  hero: {
    alignItems: "center",
    marginTop: theme.spacing.xl,
  },
  avatarOuter: {
    width: 146,
    height: 146,
    borderRadius: 73,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.surfaceRaised,
    borderWidth: 1,
    borderColor: theme.colors.accent,
  },
  avatarInner: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.surface,
  },
  avatarInitial: {
    color: theme.colors.textPrimary,
    fontSize: 58,
    fontWeight: "800",
  },
  name: {
    marginTop: theme.spacing.lg,
    color: theme.colors.textPrimary,
    fontSize: 30,
    fontWeight: "800",
  },
  role: {
    marginTop: 4,
    color: theme.colors.textSecondary,
    fontSize: 15,
  },
  traitRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: theme.spacing.md,
  },
  traitChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  traitText: {
    color: theme.colors.textSecondary,
    fontSize: 11,
    fontWeight: "700",
  },
  messageCard: {
    marginTop: theme.spacing.xl,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surfaceRaised,
    borderWidth: 1,
    borderColor: theme.colors.accent,
  },
  messageEyebrow: {
    color: theme.colors.accent,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.1,
  },
  message: {
    marginTop: theme.spacing.sm,
    color: theme.colors.textPrimary,
    fontSize: 22,
    lineHeight: 31,
    fontWeight: "700",
  },
  missionCard: {
    marginTop: theme.spacing.lg,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  missionEyebrow: {
    color: theme.colors.accent,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.1,
  },
  missionTitle: {
    marginTop: 5,
    color: theme.colors.textPrimary,
    fontSize: 22,
    fontWeight: "800",
  },
  missionCopy: {
    marginTop: 7,
    color: theme.colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  objectiveRow: {
    marginTop: theme.spacing.md,
    flexDirection: "row",
    alignItems: "center",
  },
  objectiveIcon: {
    width: 26,
    color: theme.colors.accent,
    fontSize: 15,
    fontWeight: "800",
  },
  objectiveText: {
    color: theme.colors.textPrimary,
    fontSize: 14,
    fontWeight: "700",
  },
  styleCard: {
    marginTop: theme.spacing.lg,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
  },
  styleLabel: {
    color: theme.colors.textSecondary,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },
  styleValue: {
    marginTop: 5,
    color: theme.colors.textPrimary,
    fontSize: 16,
    fontWeight: "800",
    textTransform: "capitalize",
  },
  styleCopy: {
    marginTop: 4,
    color: theme.colors.textSecondary,
    fontSize: 13,
    lineHeight: 18,
  },
  primaryButton: {
    marginTop: theme.spacing.xl,
    minHeight: 60,
    borderRadius: theme.radius.md,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.accent,
  },
  primaryButtonPressed: {
    backgroundColor: theme.colors.accentPressed,
    transform: [{ scale: 0.99 }],
  },
  primaryButtonText: {
    color: theme.colors.textPrimary,
    fontSize: 17,
    fontWeight: "800",
  },
  note: {
    marginTop: theme.spacing.md,
    color: theme.colors.textSecondary,
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
  },
});

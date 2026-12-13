import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { goalCopy } from "../src/features/neighborhood/goalCopy";
import { worldDirection } from "../src/features/neighborhood/worldModel";
import { theme } from "../src/theme/theme";

export default function LearningGoalScreen() {
  const { native, learning } = useLocalSearchParams<{
    native?: string;
    learning?: string;
  }>();
  const direction = worldDirection(native, learning);
  const copy = goalCopy(direction);
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);

  function continueFlow() {
    if (!selectedGoal) return;

    router.push({
      pathname: "/ability",
      params: {
        ...direction,
        goal: selectedGoal,
      },
    });
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={copy.back}
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>‹</Text>
        </Pressable>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: "33%" }]} />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.eyebrow}>{copy.eyebrow}</Text>
        <Text style={styles.title}>{copy.heading}</Text>
        <Text style={styles.subtitle}>
          {copy.body}
        </Text>

        <View style={styles.goalList}>
          {copy.choices.map((goal) => {
            const active = selectedGoal === goal.id;

            return (
              <Pressable
                key={goal.id}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => setSelectedGoal(goal.id)}
                style={({ pressed }) => [
                  styles.goalCard,
                  active && styles.goalCardActive,
                  pressed && styles.goalCardPressed,
                ]}
              >
                <View style={styles.iconWrap}>
                  <Text style={styles.icon}>{goal.icon}</Text>
                </View>

                <View style={styles.goalText}>
                  <Text style={styles.goalTitle}>{goal.title}</Text>
                  <Text style={styles.goalDescription}>{goal.description}</Text>
                </View>

                <View
                  style={[
                    styles.radioOuter,
                    active && styles.radioOuterActive,
                  ]}
                >
                  {active && <View style={styles.radioInner} />}
                </View>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={copy.next}
          disabled={!selectedGoal}
          onPress={continueFlow}
          style={({ pressed }) => [
            styles.primaryButton,
            !selectedGoal && styles.primaryButtonDisabled,
            pressed && selectedGoal && styles.primaryButtonPressed,
          ]}
        >
          <Text
            style={[
              styles.primaryButtonText,
              !selectedGoal && styles.primaryButtonTextDisabled,
            ]}
          >
            {copy.next}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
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
  progressTrack: {
    flex: 1,
    height: 6,
    borderRadius: 999,
    backgroundColor: theme.colors.surface,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: theme.colors.accent,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
    paddingBottom: 140,
  },
  eyebrow: {
    color: theme.colors.accent,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  title: {
    marginTop: theme.spacing.sm,
    color: theme.colors.textPrimary,
    fontSize: 34,
    lineHeight: 40,
    fontWeight: "800",
    maxWidth: 360,
  },
  subtitle: {
    marginTop: theme.spacing.md,
    color: theme.colors.textSecondary,
    fontSize: 16,
    lineHeight: 24,
    maxWidth: 380,
  },
  goalList: {
    marginTop: theme.spacing.xl,
    gap: theme.spacing.sm,
  },
  goalCard: {
    minHeight: 94,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  goalCardActive: {
    borderColor: theme.colors.accent,
    backgroundColor: theme.colors.surfaceRaised,
  },
  goalCardPressed: {
    transform: [{ scale: 0.99 }],
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: theme.colors.surfaceRaised,
    alignItems: "center",
    justifyContent: "center",
    marginRight: theme.spacing.md,
  },
  icon: {
    fontSize: 23,
  },
  goalText: {
    flex: 1,
    paddingRight: theme.spacing.md,
  },
  goalTitle: {
    color: theme.colors.textPrimary,
    fontSize: 17,
    fontWeight: "800",
  },
  goalDescription: {
    marginTop: 4,
    color: theme.colors.textSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: theme.colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  radioOuterActive: {
    borderColor: theme.colors.accent,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: theme.colors.accent,
  },
  footer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
    backgroundColor: theme.colors.background,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  primaryButton: {
    minHeight: 58,
    borderRadius: theme.radius.md,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.accent,
  },
  primaryButtonDisabled: {
    backgroundColor: theme.colors.surfaceRaised,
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
  primaryButtonTextDisabled: {
    color: theme.colors.textSecondary,
  },
});

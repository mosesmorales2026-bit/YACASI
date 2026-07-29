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
import { abilityLevels } from "../src/data/abilities";
import { theme } from "../src/theme/theme";

export default function AbilitySelectionScreen() {
  const { native, learning, goal } = useLocalSearchParams<{
    native?: string;
    learning?: string;
    goal?: string;
  }>();

  const [selectedAbility, setSelectedAbility] = useState<string | null>(null);

  function continueFlow() {
    if (!selectedAbility) return;

    router.push({
      pathname: "/personality",
      params: {
        native: native ?? "en",
        learning: learning ?? "es",
        goal: goal ?? "conversation",
        ability: selectedAbility,
      },
    });
  }

  function testMe() {
    router.push({
      pathname: "/placement",
      params: {
        native: native ?? "en",
        learning: learning ?? "es",
        goal: goal ?? "conversation",
      },
    });
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>‹</Text>
        </Pressable>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: "66%" }]} />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.eyebrow}>STARTING POINT</Text>
        <Text style={styles.title}>How much Spanish can you use today?</Text>
        <Text style={styles.subtitle}>
          Pick the option that feels closest. You can change this later, and
          YACASI will keep adjusting as you improve.
        </Text>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Take a placement test"
          onPress={testMe}
          style={({ pressed }) => [
            styles.testCard,
            pressed && styles.cardPressed,
          ]}
        >
          <View style={styles.testIconWrap}>
            <Text style={styles.testIcon}>🎙️</Text>
          </View>
          <View style={styles.testTextBlock}>
            <Text style={styles.testTitle}>Not sure? Test me.</Text>
            <Text style={styles.testDescription}>
              A short placement conversation will estimate your starting level.
            </Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Pressable>

        <View style={styles.levelList}>
          {abilityLevels.map((level) => {
            const active = selectedAbility === level.id;

            return (
              <Pressable
                key={level.id}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => setSelectedAbility(level.id)}
                style={({ pressed }) => [
                  styles.levelCard,
                  active && styles.levelCardActive,
                  pressed && styles.cardPressed,
                ]}
              >
                <View style={styles.levelTextBlock}>
                  <View style={styles.titleRow}>
                    <Text style={styles.levelTitle}>{level.title}</Text>
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{level.estimatedCefr}</Text>
                    </View>
                  </View>

                  <Text style={styles.levelDescription}>
                    {level.description}
                  </Text>

                  <Text style={styles.supportText}>
                    {level.spanishSupport}
                  </Text>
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
          accessibilityLabel="Continue"
          disabled={!selectedAbility}
          onPress={continueFlow}
          style={({ pressed }) => [
            styles.primaryButton,
            !selectedAbility && styles.primaryButtonDisabled,
            pressed && selectedAbility && styles.primaryButtonPressed,
          ]}
        >
          <Text
            style={[
              styles.primaryButtonText,
              !selectedAbility && styles.primaryButtonTextDisabled,
            ]}
          >
            Continue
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
    maxWidth: 380,
  },
  subtitle: {
    marginTop: theme.spacing.md,
    color: theme.colors.textSecondary,
    fontSize: 16,
    lineHeight: 24,
    maxWidth: 390,
  },
  testCard: {
    marginTop: theme.spacing.xl,
    minHeight: 88,
    flexDirection: "row",
    alignItems: "center",
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surfaceRaised,
    borderWidth: 1,
    borderColor: theme.colors.accent,
  },
  testIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    justifyContent: "center",
    marginRight: theme.spacing.md,
  },
  testIcon: {
    fontSize: 22,
  },
  testTextBlock: {
    flex: 1,
  },
  testTitle: {
    color: theme.colors.textPrimary,
    fontSize: 16,
    fontWeight: "800",
  },
  testDescription: {
    marginTop: 4,
    color: theme.colors.textSecondary,
    fontSize: 13,
    lineHeight: 18,
  },
  chevron: {
    marginLeft: theme.spacing.sm,
    color: theme.colors.accent,
    fontSize: 28,
  },
  levelList: {
    marginTop: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  levelCard: {
    minHeight: 118,
    flexDirection: "row",
    alignItems: "center",
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  levelCardActive: {
    borderColor: theme.colors.accent,
    backgroundColor: theme.colors.surfaceRaised,
  },
  cardPressed: {
    transform: [{ scale: 0.99 }],
  },
  levelTextBlock: {
    flex: 1,
    paddingRight: theme.spacing.md,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
  },
  levelTitle: {
    color: theme.colors.textPrimary,
    fontSize: 16,
    fontWeight: "800",
    flexShrink: 1,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.surfaceRaised,
  },
  badgeText: {
    color: theme.colors.accent,
    fontSize: 11,
    fontWeight: "800",
  },
  levelDescription: {
    marginTop: 6,
    color: theme.colors.textSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
  supportText: {
    marginTop: 8,
    color: theme.colors.accent,
    fontSize: 12,
    fontWeight: "700",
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

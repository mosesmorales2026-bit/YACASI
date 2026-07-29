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
import { learningPersonalities } from "../src/data/personalities";
import { theme } from "../src/theme/theme";

export default function LearningPersonalityScreen() {
  const { native, learning, goal, ability } = useLocalSearchParams<{
    native?: string;
    learning?: string;
    goal?: string;
    ability?: string;
  }>();

  const [selectedPersonality, setSelectedPersonality] = useState<string | null>(
    null
  );

  function continueFlow() {
    if (!selectedPersonality) return;

    router.push({
      pathname: "/world",
      params: {
        native: native ?? "en",
        learning: learning ?? "es",
        goal: goal ?? "conversation",
        ability: ability ?? "few_words",
        personality: selectedPersonality,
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
          <View style={[styles.progressFill, { width: "100%" }]} />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.eyebrow}>TEACHING STYLE</Text>
        <Text style={styles.title}>How should YACASI teach you?</Text>
        <Text style={styles.subtitle}>
          This changes how your AI guide explains mistakes, challenges you, and
          balances English with Spanish.
        </Text>

        <View style={styles.personalityList}>
          {learningPersonalities.map((personality) => {
            const active = selectedPersonality === personality.id;

            return (
              <Pressable
                key={personality.id}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => setSelectedPersonality(personality.id)}
                style={({ pressed }) => [
                  styles.card,
                  active && styles.cardActive,
                  pressed && styles.cardPressed,
                ]}
              >
                <View style={styles.iconWrap}>
                  <Text style={styles.icon}>{personality.icon}</Text>
                </View>

                <View style={styles.textBlock}>
                  <Text style={styles.cardTitle}>{personality.title}</Text>
                  <Text style={styles.cardDescription}>
                    {personality.description}
                  </Text>

                  <View style={styles.metaRow}>
                    <Text style={styles.metaChip}>
                      {personality.correctionStyle.replaceAll("_", " ")}
                    </Text>
                    <Text style={styles.metaChip}>
                      {personality.englishSupport.replaceAll("_", " ")}
                    </Text>
                  </View>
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

        <View style={styles.noteCard}>
          <Text style={styles.noteTitle}>You can change this anytime.</Text>
          <Text style={styles.noteCopy}>
            Your teaching style is a preference—not a permanent difficulty
            setting. YACASI will still adapt to your actual performance.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Enter Spanish World"
          disabled={!selectedPersonality}
          onPress={continueFlow}
          style={({ pressed }) => [
            styles.primaryButton,
            !selectedPersonality && styles.primaryButtonDisabled,
            pressed && selectedPersonality && styles.primaryButtonPressed,
          ]}
        >
          <Text
            style={[
              styles.primaryButtonText,
              !selectedPersonality && styles.primaryButtonTextDisabled,
            ]}
          >
            Enter Spanish World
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
    paddingBottom: 150,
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
  personalityList: {
    marginTop: theme.spacing.xl,
    gap: theme.spacing.sm,
  },
  card: {
    minHeight: 114,
    flexDirection: "row",
    alignItems: "center",
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  cardActive: {
    borderColor: theme.colors.accent,
    backgroundColor: theme.colors.surfaceRaised,
  },
  cardPressed: {
    transform: [{ scale: 0.99 }],
  },
  iconWrap: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: theme.colors.surfaceRaised,
    alignItems: "center",
    justifyContent: "center",
    marginRight: theme.spacing.md,
  },
  icon: {
    fontSize: 23,
  },
  textBlock: {
    flex: 1,
    paddingRight: theme.spacing.sm,
  },
  cardTitle: {
    color: theme.colors.textPrimary,
    fontSize: 17,
    fontWeight: "800",
  },
  cardDescription: {
    marginTop: 4,
    color: theme.colors.textSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 9,
  },
  metaChip: {
    color: theme.colors.accent,
    fontSize: 11,
    fontWeight: "700",
    textTransform: "capitalize",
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
  noteCard: {
    marginTop: theme.spacing.xl,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surfaceRaised,
  },
  noteTitle: {
    color: theme.colors.textPrimary,
    fontSize: 14,
    fontWeight: "800",
  },
  noteCopy: {
    marginTop: 4,
    color: theme.colors.textSecondary,
    fontSize: 13,
    lineHeight: 19,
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

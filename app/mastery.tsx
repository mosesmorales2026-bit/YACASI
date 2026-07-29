import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { calculateAllMastery } from "../src/services/learner/mastery";
import { loadLearnerProfile } from "../src/services/learner/storage";
import { LearnerProfile } from "../src/services/learner/types";
import { theme } from "../src/theme/theme";

function titleCase(value: string) {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default function MasteryScreen() {
  const [profile, setProfile] = useState<LearnerProfile | null>(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;

      async function load() {
        const loaded = await loadLearnerProfile();
        if (active) setProfile(loaded);
      }

      void load();

      return () => {
        active = false;
      };
    }, [])
  );

  const mastery =
    profile?.mastery && profile.mastery.length > 0
      ? profile.mastery
      : calculateAllMastery(profile?.observations ?? []);

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>LANGUAGE MASTERY</Text>
        <Text style={styles.title}>What YACASI can actually prove</Text>
        <Text style={styles.copy}>
          Mastery rises when you succeed independently across different
          situations—not simply by repeating one lesson.
        </Text>

        {mastery.length > 0 ? (
          mastery.map((item) => (
            <View key={item.skill} style={styles.card}>
              <View style={styles.topRow}>
                <View style={styles.textBlock}>
                  <Text style={styles.skill}>
                    {titleCase(item.skill)}
                  </Text>
                  <Text style={styles.level}>
                    {item.level.replace(/_/g, " ")}
                  </Text>
                </View>
                <Text style={styles.score}>{item.score}%</Text>
              </View>

              <View style={styles.track}>
                <View
                  style={[
                    styles.fill,
                    { width: `${Math.max(2, item.score)}%` },
                  ]}
                />
              </View>

              <Text style={styles.rationale}>{item.rationale}</Text>

              <View style={styles.metrics}>
                <View style={styles.metric}>
                  <Text style={styles.metricValue}>
                    {item.successfulContexts}
                  </Text>
                  <Text style={styles.metricLabel}>contexts</Text>
                </View>
                <View style={styles.metric}>
                  <Text style={styles.metricValue}>
                    {item.independentSuccesses}
                  </Text>
                  <Text style={styles.metricLabel}>independent</Text>
                </View>
                <View style={styles.metric}>
                  <Text style={styles.metricValue}>
                    {item.practiceSignals}
                  </Text>
                  <Text style={styles.metricLabel}>practice signals</Text>
                </View>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No mastery evidence yet</Text>
            <Text style={styles.emptyCopy}>
              Complete missions and YACASI will begin comparing your
              performance across contexts.
            </Text>
          </View>
        )}

        <View style={styles.noteCard}>
          <Text style={styles.noteTitle}>Verified is intentionally hard.</Text>
          <Text style={styles.noteCopy}>
            Alpha requires success across at least three different contexts,
            multiple independent successes, no current practice signals, and a
            high evidence score before a skill can reach Verified.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.xxl,
  },
  eyebrow: {
    color: theme.colors.accent,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.1,
  },
  title: {
    marginTop: 6,
    color: theme.colors.textPrimary,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "900",
  },
  copy: {
    marginTop: theme.spacing.md,
    color: theme.colors.textSecondary,
    fontSize: 14,
    lineHeight: 21,
  },
  card: {
    marginTop: theme.spacing.lg,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  textBlock: {
    flex: 1,
  },
  skill: {
    color: theme.colors.textPrimary,
    fontSize: 18,
    fontWeight: "900",
  },
  level: {
    marginTop: 3,
    color: theme.colors.accent,
    fontSize: 10,
    fontWeight: "900",
    textTransform: "uppercase",
    letterSpacing: 0.9,
  },
  score: {
    color: theme.colors.textPrimary,
    fontSize: 24,
    fontWeight: "900",
  },
  track: {
    height: 8,
    marginTop: theme.spacing.md,
    overflow: "hidden",
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.surfaceRaised,
  },
  fill: {
    height: "100%",
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.accent,
  },
  rationale: {
    marginTop: theme.spacing.md,
    color: theme.colors.textSecondary,
    fontSize: 12,
    lineHeight: 18,
  },
  metrics: {
    marginTop: theme.spacing.md,
    flexDirection: "row",
  },
  metric: {
    flex: 1,
    alignItems: "center",
  },
  metricValue: {
    color: theme.colors.textPrimary,
    fontSize: 16,
    fontWeight: "900",
  },
  metricLabel: {
    marginTop: 2,
    color: theme.colors.textSecondary,
    fontSize: 8,
    textAlign: "center",
  },
  emptyCard: {
    marginTop: theme.spacing.xl,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surface,
  },
  emptyTitle: {
    color: theme.colors.textPrimary,
    fontSize: 16,
    fontWeight: "900",
  },
  emptyCopy: {
    marginTop: 6,
    color: theme.colors.textSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
  noteCard: {
    marginTop: theme.spacing.xl,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surfaceRaised,
  },
  noteTitle: {
    color: theme.colors.textPrimary,
    fontSize: 14,
    fontWeight: "900",
  },
  noteCopy: {
    marginTop: 5,
    color: theme.colors.textSecondary,
    fontSize: 12,
    lineHeight: 18,
  },
});

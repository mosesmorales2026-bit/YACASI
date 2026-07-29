import { router, useLocalSearchParams } from "expo-router";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useEffect, useState } from "react";
import { missionCatalog } from "../src/data/missions/catalog";
import { buildGenericConversationReview } from "../src/services/review/genericReview";
import { createGenericLearningObservations } from "../src/services/learning/genericObservations";
import {
  mergeMissionIntoProfile,
  recommendNextPractice,
} from "../src/services/learner/adaptiveProfile";
import {
  loadLearnerProfile,
  saveLearnerProfile,
} from "../src/services/learner/storage";
import { LearnerProfile } from "../src/services/learner/types";
import { theme } from "../src/theme/theme";

type ReviewMessage = {
  role: "sofia" | "learner";
  text: string;
};

function safeNumber(value?: string) {
  const parsed = Number(value ?? "0");
  return Number.isFinite(parsed) ? parsed : 0;
}

function safeTranscript(value?: string): ReviewMessage[] {
  if (!value) return [];

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed)
      ? parsed.filter(
          (item) =>
            item &&
            (item.role === "sofia" || item.role === "learner") &&
            typeof item.text === "string"
        )
      : [];
  } catch {
    return [];
  }
}

export default function ConversationReviewScreen() {
  const params = useLocalSearchParams<{
    missionId?: string;
    learning?: "en" | "es";
    learnerName?: string;
    earnedXp?: string;
    hints?: string;
    translations?: string;
    repeats?: string;
    slows?: string;
    transcript?: string;
  }>();

  const missionId = params.missionId ?? "001-es";
  const learning = params.learning ?? "es";
  const mission = missionCatalog.find((item) => item.id === missionId);

  const messages = safeTranscript(params.transcript);
  const assistance = {
    hints: safeNumber(params.hints),
    translations: safeNumber(params.translations),
    repeats: safeNumber(params.repeats),
    slows: safeNumber(params.slows),
  };

  const review = buildGenericConversationReview({
    missionId,
    learning,
    messages,
    assistance,
  });

  const observations = createGenericLearningObservations(
    missionId,
    review,
    assistance
  );

  const [profile, setProfile] = useState<LearnerProfile | null>(null);

  useEffect(() => {
    let active = true;

    async function updateProfile() {
      const current = await loadLearnerProfile();
      const alreadySaved = current.missionsCompleted.includes(missionId);

      const next = alreadySaved
        ? current
        : mergeMissionIntoProfile(
            current,
            missionId,
            safeNumber(params.earnedXp),
            observations
          );

      if (!alreadySaved) {
        await saveLearnerProfile(next);
      }

      if (active) setProfile(next);
    }

    void updateProfile();

    return () => {
      active = false;
    };
  }, []);

  const recommendations = profile
    ? recommendNextPractice(profile)
    : [];

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>MISSION REVIEW</Text>
        <Text style={styles.title}>
          {mission?.title ?? "Mission complete"}
        </Text>
        <Text style={styles.summary}>{review.summary}</Text>

        <View style={styles.scoreCard}>
          <View>
            <Text style={styles.scoreLabel}>
              MISSION {missionId.slice(0, 3)}
            </Text>
            <Text style={styles.scoreTitle}>
              {mission?.title ?? "Mission"}
            </Text>
          </View>
          <View style={styles.xpBadge}>
            <Text style={styles.xpText}>
              +{params.earnedXp ?? "0"} XP
            </Text>
          </View>
        </View>

        <Text style={styles.section}>WHAT YOU DID WELL</Text>
        <View style={styles.card}>
          {review.strengths.map((item) => (
            <Text key={item} style={styles.bullet}>
              ✓  {item}
            </Text>
          ))}
        </View>

        <Text style={styles.section}>MORE NATURALLY</Text>
        {review.corrections.length > 0 ? (
          review.corrections.map((correction, index) => (
            <View key={`${correction.original}-${index}`} style={styles.card}>
              <Text style={styles.small}>YOU SAID</Text>
              <Text style={styles.body}>{correction.original}</Text>

              <Text
                style={[
                  styles.small,
                  { marginTop: 14, color: theme.colors.accent },
                ]}
              >
                MORE NATURALLY
              </Text>
              <Text style={styles.improved}>{correction.improved}</Text>
              <Text style={styles.explain}>
                {correction.explanation}
              </Text>
            </View>
          ))
        ) : (
          <View style={styles.card}>
            <Text style={styles.body}>
              No simple phrasing correction was detected in this Alpha review.
            </Text>
          </View>
        )}

        <Text style={styles.section}>ASSISTANCE</Text>
        <View style={styles.card}>
          <Text style={styles.body}>{review.assistanceInsight}</Text>
        </View>

        <Text style={styles.section}>PRACTICE NEXT</Text>
        <View style={styles.card}>
          {review.nextPractice.map((item, index) => (
            <Text key={item} style={styles.bullet}>
              {index + 1}.  {item}
            </Text>
          ))}
        </View>

        <Text style={styles.section}>YACASI LEARNED</Text>
        <View style={styles.card}>
          {observations.map((observation) => (
            <View key={observation.id} style={styles.observation}>
              <Text style={styles.small}>
                {observation.skill.replace(/_/g, " ").toUpperCase()}
                {" · "}
                {observation.confidence.toUpperCase()}
              </Text>
              <Text style={styles.body}>{observation.evidence}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.section}>ADAPTIVE PROFILE</Text>
        <View style={styles.card}>
          {profile ? (
            <>
              <Text style={styles.body}>
                Total XP: {profile.totalXp} · Missions completed:{" "}
                {profile.missionsCompleted.length}
              </Text>

              {recommendations.slice(0, 2).map((item) => (
                <View key={item.skill} style={styles.recommendation}>
                  <Text style={styles.small}>
                    {item.skill.replace(/_/g, " ").toUpperCase()}
                  </Text>
                  <Text style={styles.body}>
                    {item.suggestedActivity}
                  </Text>
                </View>
              ))}
            </>
          ) : (
            <Text style={styles.body}>Updating your learner profile…</Text>
          )}
        </View>

        <Text style={styles.section}>TRANSCRIPT</Text>
        <View style={styles.card}>
          {messages.length > 0 ? (
            messages.map((message, index) => (
              <View key={`${message.role}-${index}`} style={styles.transcript}>
                <Text style={styles.small}>
                  {message.role === "sofia" ? "GUIDE" : "YOU"}
                </Text>
                <Text style={styles.body}>{message.text}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.body}>Transcript unavailable.</Text>
          )}
        </View>

        <Pressable
          onPress={() =>
            (missionId.startsWith("006") || missionId.startsWith("010"))
              ? router.replace({
                  pathname: "/unit-progress",
                  params: {
                    learning,
                    celebratedUnit: "First Conversations",
                  },
                })
              : router.replace({
                  pathname: "/home",
                  params: { learning },
                })
          }
          style={styles.button}
        >
          <Text style={styles.buttonText}>
            {(missionId.startsWith("006") || missionId.startsWith("010"))
              ? "See Unit 1 progress"
              : "Continue journey"}
          </Text>
        </Pressable>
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
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 1,
  },
  title: {
    marginTop: 6,
    color: theme.colors.textPrimary,
    fontSize: 32,
    fontWeight: "900",
  },
  summary: {
    marginTop: 10,
    color: theme.colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
  },
  scoreCard: {
    marginTop: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surfaceRaised,
    borderWidth: 1,
    borderColor: theme.colors.accent,
  },
  scoreLabel: {
    color: theme.colors.accent,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1,
  },
  scoreTitle: {
    marginTop: 4,
    color: theme.colors.textPrimary,
    fontSize: 20,
    fontWeight: "900",
  },
  xpBadge: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: theme.colors.surface,
  },
  xpText: {
    color: theme.colors.accent,
    fontSize: 14,
    fontWeight: "900",
  },
  section: {
    marginTop: 24,
    marginBottom: 8,
    color: theme.colors.textSecondary,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1,
  },
  card: {
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: 8,
  },
  bullet: {
    color: theme.colors.textPrimary,
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 6,
  },
  small: {
    color: theme.colors.textSecondary,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.9,
  },
  body: {
    marginTop: 4,
    color: theme.colors.textPrimary,
    fontSize: 14,
    lineHeight: 21,
  },
  improved: {
    marginTop: 5,
    color: theme.colors.textPrimary,
    fontSize: 18,
    fontWeight: "900",
  },
  explain: {
    marginTop: 7,
    color: theme.colors.textSecondary,
    fontSize: 12,
    lineHeight: 18,
  },
  observation: {
    marginBottom: 14,
  },
  recommendation: {
    marginTop: 14,
  },
  transcript: {
    marginBottom: 14,
  },
  button: {
    marginTop: 24,
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.accent,
  },
  buttonText: {
    color: theme.colors.textPrimary,
    fontSize: 16,
    fontWeight: "900",
  },
});

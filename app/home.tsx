import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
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
import { languageConfigs } from "../src/data/languageConfig";
import {
  AdaptiveHomeModel,
  buildAdaptiveHomeModel,
} from "../src/services/home/adaptiveHome";
import { loadLearnerProfile } from "../src/services/learner/storage";
import { useAuth } from "../src/providers/AuthProvider";
import { resolveWorldDirection } from "../src/features/neighborhood/learning";
import { useMissionProgress } from "../src/hooks/useMissionProgress";
import { theme } from "../src/theme/theme";
import { buildWorldProgress } from "../src/services/progress/unitProgress";

export default function HomeScreen() {
  const params = useLocalSearchParams<{
    native?: "en" | "es";
    learning?: "en" | "es";
    goal?: string;
    ability?: string;
    personality?: string;
  }>();

  const { learner } = useAuth();
  const { learning } = resolveWorldDirection(params.native, params.learning, learner ? {native:learner.nativeLanguage, learning:learner.learningLanguage} : undefined);
  const language = languageConfigs[learning];
  const guide = getCharacterForLearningLanguage(learning);

  // Skill/mastery illustration (headline, recommendation copy, skill cards)
  // has no Supabase table backing it — kept local-only, see
  // docs/PHASE2_SUPABASE_PROGRESSION_REPORT.md. XP, mission count, and unit
  // progress below are authoritative from Supabase via useMissionProgress().
  const [model, setModel] = useState<AdaptiveHomeModel>(
    buildAdaptiveHomeModel(null)
  );
  const {
    completedMissionIds,
    totalXp,
    isLoading,
    error,
    refresh: refreshProgress,
  } = useMissionProgress();

  useFocusEffect(
    useCallback(() => {
      let active = true;
      void loadLearnerProfile().then((profile) => {
        if (active) setModel(buildAdaptiveHomeModel(profile));
      });
      void refreshProgress();
      return () => {
        active = false;
      };
    }, [refreshProgress])
  );

  const world = buildWorldProgress(completedMissionIds, learning);
  const unitOne = world.unitProgress[0];
  const unitProgress = {
    completed: unitOne.completedCount,
    total: unitOne.totalMissions,
    percent: unitOne.percent,
    complete: unitOne.complete,
  };
  const missionsCompleted = completedMissionIds.filter((id) =>
    id.endsWith(`-${learning}`)
  ).length;

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.screen, styles.centered]}>
        <ActivityIndicator />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={[styles.screen, styles.centered]}>
        <Text style={styles.errorText} accessibilityRole="alert">{error}</Text>
        <Pressable onPress={() => void refreshProgress()} style={styles.retryButton}>
          <Text style={styles.retryText}>Try again</Text>
        </Pressable>
      </SafeAreaView>
    );
  }


  function openUnitProgress() {
    router.push({
      pathname: "/unit-progress",
      params: { learning },
    });
  }

  function openMastery() {
    router.push({
      pathname: "/mastery",
      params: {
        native: params.native ?? "",
        learning,
      },
    });
  }

  function openMissions() {
    router.push({
      pathname: "/missions",
      params: {
        native: params.native ?? "",
        learning,
        goal: params.goal ?? "",
        ability: params.ability ?? "",
        personality: params.personality ?? "",
      },
    });
  }

  function continueJourney() {
    router.push({
      pathname: "/world",
      params: {
        native: params.native ?? "",
        learning,
        goal: params.goal ?? "",
        ability: params.ability ?? "",
        personality: params.personality ?? "",
      },
    });
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topRow}>
          <View>
            <Text style={styles.brand}>YACASI</Text>
            <Text style={styles.worldLabel}>
              {language.emoji} {language.worldName}
            </Text>
          </View>

          <View style={styles.xpBadge}>
            <Text style={styles.xpValue}>{totalXp}</Text>
            <Text style={styles.xpLabel}>XP</Text>
          </View>
        </View>

        <Text style={styles.headline}>{model.headline}</Text>

        <View style={styles.progressCard}>
          <View style={styles.progressTop}>
            <View>
              <Text style={styles.cardEyebrow}>YOUR PROGRESS</Text>
              <Text style={styles.progressValue}>
                {model.overallProgress}%
              </Text>
            </View>
            <View style={styles.missionCount}>
              <Text style={styles.missionNumber}>
                {missionsCompleted}
              </Text>
              <Text style={styles.missionLabel}>missions</Text>
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${Math.max(2, model.overallProgress)}%` },
              ]}
            />
          </View>

          <Text style={styles.progressNote}>
            Progress reflects the skills YACASI has observed so far, not the
            percentage of the entire language you have mastered.
          </Text>
        </View>

        <Text style={styles.sectionLabel}>UNIT PROGRESS</Text>
        <Pressable
          onPress={openUnitProgress}
          style={({ pressed }) => [
            styles.unitProgressCard,
            unitProgress.complete && styles.unitCompleteCard,
            pressed && styles.pressed,
          ]}
        >
          <View style={styles.unitProgressTop}>
            <View>
              <Text style={styles.unitEyebrow}>UNIT 1</Text>
              <Text style={styles.unitProgressTitle}>
                First Conversations
              </Text>
            </View>
            <Text style={styles.unitPercent}>{unitProgress.percent}%</Text>
          </View>

          <View style={styles.unitTrack}>
            <View
              style={[
                styles.unitFill,
                { width: `${Math.max(2, unitProgress.percent)}%` },
              ]}
            />
          </View>

          <Text style={styles.unitProgressCopy}>
            {unitProgress.completed}/{unitProgress.total} missions complete
            {unitProgress.complete ? " · Unit 2 path unlocked" : ""}
          </Text>
        </Pressable>

        <Text style={styles.sectionLabel}>RECOMMENDED FOR YOU</Text>
        <Pressable
          onPress={openMissions}
          style={({ pressed }) => [
            styles.recommendationCard,
            pressed && styles.pressed,
          ]}
        >
          <View style={styles.guideAvatar}>
            <Text style={styles.guideInitial}>{guide.avatarInitial}</Text>
          </View>
          <View style={styles.recommendationText}>
            <Text style={styles.recommendationTitle}>
              {model.recommendationTitle}
            </Text>
            <Text style={styles.recommendationReason}>
              {model.recommendationReason}
            </Text>
            <Text style={styles.practiceLink}>Choose mission ›</Text>
          </View>
        </Pressable>

        <Text style={styles.sectionLabel}>SKILLS YACASI IS TRACKING</Text>
        {model.skillCards.length > 0 ? (
          <View style={styles.skillsCard}>
            {model.skillCards.map((skill, index) => (
              <View
                key={skill.label}
                style={[
                  styles.skillRow,
                  index === model.skillCards.length - 1 &&
                    styles.skillRowLast,
                ]}
              >
                <View style={styles.skillText}>
                  <Text style={styles.skillLabel}>{skill.label}</Text>
                  <Text style={styles.skillStatus}>
                    {skill.status.replace(/_/g, " ")}
                  </Text>
                </View>
                <Text style={styles.skillConfidence}>
                  {skill.confidence}%
                </Text>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No skill history yet</Text>
            <Text style={styles.emptyCopy}>
              Your dashboard will adapt after your first conversation.
            </Text>
          </View>
        )}

        <Text style={styles.sectionLabel}>MASTERY</Text>
        <Pressable
          onPress={openMastery}
          style={({ pressed }) => [
            styles.worldCard,
            pressed && styles.pressed,
          ]}
        >
          <View>
            <Text style={styles.worldTitle}>Cross-mission evidence</Text>
            <Text style={styles.worldCopy}>
              See which skills are emerging, developing, strong, or verified.
            </Text>
          </View>
          <Text style={styles.worldArrow}>›</Text>
        </Pressable>

        <Text style={styles.sectionLabel}>YOUR WORLD</Text>
        <Pressable
          onPress={continueJourney}
          style={({ pressed }) => [
            styles.worldCard,
            pressed && styles.pressed,
          ]}
        >
          <View>
            <Text style={styles.worldTitle}>{language.worldName}</Text>
            <Text style={styles.worldCopy}>
              Continue exploring conversations, missions, and real-life
              situations.
            </Text>
          </View>
          <Text style={styles.worldArrow}>›</Text>
        </Pressable>

        <View style={styles.alphaNote}>
          <Text style={styles.alphaText}>
            Alpha note: YACASI only raises skill confidence from observed
            evidence. One successful mission does not equal mastery.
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
  centered: {
    alignItems: "center",
    justifyContent: "center",
    padding: theme.spacing.lg,
    gap: 16,
  },
  errorText: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    textAlign: "center",
  },
  retryButton: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  retryText: {
    color: theme.colors.textPrimary,
    fontSize: 14,
    fontWeight: "700",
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
  brand: {
    color: theme.colors.accent,
    fontSize: 18,
    fontWeight: "900",
    letterSpacing: 2.5,
  },
  worldLabel: {
    marginTop: 5,
    color: theme.colors.textSecondary,
    fontSize: 12,
  },
  xpBadge: {
    minWidth: 64,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: "center",
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  xpValue: {
    color: theme.colors.textPrimary,
    fontSize: 16,
    fontWeight: "900",
  },
  xpLabel: {
    marginTop: 1,
    color: theme.colors.accent,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1,
  },
  headline: {
    marginTop: theme.spacing.xl,
    color: theme.colors.textPrimary,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "900",
  },
  progressCard: {
    marginTop: theme.spacing.lg,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surfaceRaised,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  progressTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  cardEyebrow: {
    color: theme.colors.textSecondary,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1,
  },
  progressValue: {
    marginTop: 5,
    color: theme.colors.textPrimary,
    fontSize: 40,
    fontWeight: "900",
  },
  missionCount: {
    alignItems: "center",
  },
  missionNumber: {
    color: theme.colors.accent,
    fontSize: 24,
    fontWeight: "900",
  },
  missionLabel: {
    color: theme.colors.textSecondary,
    fontSize: 10,
  },
  progressTrack: {
    height: 9,
    marginTop: theme.spacing.md,
    overflow: "hidden",
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.surface,
  },
  progressFill: {
    height: "100%",
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.accent,
  },
  progressNote: {
    marginTop: theme.spacing.sm,
    color: theme.colors.textSecondary,
    fontSize: 10,
    lineHeight: 15,
  },
  sectionLabel: {
    marginTop: theme.spacing.xl,
    marginBottom: theme.spacing.sm,
    color: theme.colors.textSecondary,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.1,
  },
  unitProgressCard:{
    padding:theme.spacing.lg,
    borderRadius:theme.radius.lg,
    backgroundColor:theme.colors.surface,
    borderWidth:1,
    borderColor:theme.colors.border,
  },
  unitCompleteCard:{borderColor:theme.colors.accent},
  unitProgressTop:{flexDirection:"row",alignItems:"center",justifyContent:"space-between"},
  unitEyebrow:{color:theme.colors.accent,fontSize:9,fontWeight:"900",letterSpacing:1},
  unitProgressTitle:{marginTop:4,color:theme.colors.textPrimary,fontSize:18,fontWeight:"900"},
  unitPercent:{color:theme.colors.accent,fontSize:21,fontWeight:"900"},
  unitTrack:{height:8,marginTop:15,borderRadius:999,overflow:"hidden",backgroundColor:theme.colors.surfaceRaised},
  unitFill:{height:"100%",borderRadius:999,backgroundColor:theme.colors.accent},
  unitProgressCopy:{marginTop:9,color:theme.colors.textSecondary,fontSize:11},
  recommendationCard: {
    flexDirection: "row",
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.accent,
  },
  guideAvatar: {
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 26,
    backgroundColor: theme.colors.surfaceRaised,
  },
  guideInitial: {
    color: theme.colors.accent,
    fontSize: 22,
    fontWeight: "900",
  },
  recommendationText: {
    flex: 1,
    marginLeft: theme.spacing.md,
  },
  recommendationTitle: {
    color: theme.colors.textPrimary,
    fontSize: 18,
    fontWeight: "900",
  },
  recommendationReason: {
    marginTop: 5,
    color: theme.colors.textSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
  practiceLink: {
    marginTop: 9,
    color: theme.colors.accent,
    fontSize: 12,
    fontWeight: "900",
  },
  skillsCard: {
    overflow: "hidden",
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  skillRow: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  skillRowLast: {
    borderBottomWidth: 0,
  },
  skillText: {
    flex: 1,
  },
  skillLabel: {
    color: theme.colors.textPrimary,
    fontSize: 14,
    fontWeight: "800",
  },
  skillStatus: {
    marginTop: 3,
    color: theme.colors.textSecondary,
    fontSize: 10,
    textTransform: "capitalize",
  },
  skillConfidence: {
    color: theme.colors.accent,
    fontSize: 14,
    fontWeight: "900",
  },
  emptyCard: {
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  emptyTitle: {
    color: theme.colors.textPrimary,
    fontSize: 16,
    fontWeight: "800",
  },
  emptyCopy: {
    marginTop: 5,
    color: theme.colors.textSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
  worldCard: {
    minHeight: 86,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  worldTitle: {
    color: theme.colors.textPrimary,
    fontSize: 17,
    fontWeight: "900",
  },
  worldCopy: {
    maxWidth: 260,
    marginTop: 4,
    color: theme.colors.textSecondary,
    fontSize: 12,
    lineHeight: 17,
  },
  worldArrow: {
    color: theme.colors.accent,
    fontSize: 32,
  },
  pressed: {
    opacity: 0.78,
  },
  alphaNote: {
    marginTop: theme.spacing.xl,
    padding: theme.spacing.md,
  },
  alphaText: {
    color: theme.colors.textSecondary,
    fontSize: 10,
    lineHeight: 15,
    textAlign: "center",
  },
});

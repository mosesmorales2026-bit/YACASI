import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback } from "react";
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { languageConfigs } from "../src/data/languageConfig";
import { missionUnits } from "../src/data/missions/catalog";
import { useAuth } from "../src/providers/AuthProvider";
import { useMissionProgress } from "../src/hooks/useMissionProgress";
import {
  MissionRecommendation,
  recommendMissionsFromProgress,
} from "../src/services/missions/supabaseMissionSelection";
import { theme } from "../src/theme/theme";
import { hasScenarioForMission } from "../src/services/scenario/registry";
import { buildWorldProgress } from "../src/services/progress/unitProgress";

export default function MissionsScreen() {
  const params = useLocalSearchParams<{
    native?: "en" | "es";
    learning?: "en" | "es";
    goal?: string;
    ability?: string;
    personality?: string;
  }>();

  const learning = params.learning ?? "es";
  const language = languageConfigs[learning];
  const { learner } = useAuth();
  const { completedMissionIds, isLoading, error, refresh } = useMissionProgress();

  useFocusEffect(
    useCallback(() => {
      void refresh();
    }, [refresh])
  );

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
        <Pressable onPress={() => void refresh()} style={styles.retryButton}>
          <Text style={styles.retryText}>Try again</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const recommendations = recommendMissionsFromProgress(
    learning,
    completedMissionIds,
    learner?.currentMissionSequence ?? 1
  );
  const worldProgress = buildWorldProgress(completedMissionIds, learning);

  function openMission(item: MissionRecommendation) {
    if (!item.unlocked) return;

    if (hasScenarioForMission(item.mission.id)) {
      router.push({
        pathname: "/scenario-mission",
        params: {
          native: params.native ?? "",
          learning,
          goal: params.goal ?? "",
          ability: params.ability ?? "",
          personality: params.personality ?? "",
          missionId: item.mission.id,
        },
      });
      return;
    }

    if (item.mission.id.startsWith("001-")) {
      router.push({
        pathname: "/cafe",
        params: {
          native: params.native ?? "",
          learning,
          goal: params.goal ?? "",
          ability: params.ability ?? "",
          personality: params.personality ?? "",
          missionId: item.mission.id,
        },
      });
      return;
    }

    if (item.mission.id.startsWith("002-")) {
      router.push({
        pathname: "/coffee-mission",
        params: {
          native: params.native ?? "",
          learning,
          goal: params.goal ?? "",
          ability: params.ability ?? "",
          personality: params.personality ?? "",
          missionId: item.mission.id,
        },
      });
      return;
    }

    if (item.mission.id.startsWith("003-")) {
      router.push({
        pathname: "/friend-mission",
        params: {
          native: params.native ?? "",
          learning,
          goal: params.goal ?? "",
          ability: params.ability ?? "",
          personality: params.personality ?? "",
          missionId: item.mission.id,
        },
      });
      return;
    }

    router.push({
      pathname: "/mission-preview",
      params: {
        native: params.native ?? "",
        learning,
        goal: params.goal ?? "",
        ability: params.ability ?? "",
        personality: params.personality ?? "",
        missionId: item.mission.id,
      },
    });
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.brand}>YACASI</Text>
        <Text style={styles.eyebrow}>
          {language.emoji} {language.worldName.toUpperCase()}
        </Text>
        <Text style={styles.title}>Missions</Text>
        <Text style={styles.copy}>
          YACASI ranks missions using what it has learned about your skills.
          You can still choose another unlocked mission.
        </Text>

        {missionUnits.map((unit) => {
          const unitMissions = recommendations
            .filter((item) => item.mission.unit === unit.id)
            .sort((a, b) => a.mission.sequence - b.mission.sequence);
          const progress = worldProgress.unitProgress.find(
            (candidate) => candidate.unit === unit.id
          );

          return (
            <View key={unit.id} style={styles.unit}>
              <View style={styles.unitHeader}>
                <View style={styles.unitNumber}>
                  <Text style={styles.unitNumberText}>{unit.sequence}</Text>
                </View>
                <View style={styles.unitText}>
                  <Text style={styles.unitTitle}>{unit.id}</Text>
                  <Text style={styles.unitRange}>{unit.missionRange}</Text>
                </View>
              </View>

              <Text style={styles.unitDescription}>{unit.description}</Text>

              <View style={styles.unitProgressRow}>
                <View style={styles.unitProgressTrack}>
                  <View
                    style={[
                      styles.unitProgressFill,
                      { width: `${Math.max(2, progress?.percent ?? 0)}%` },
                    ]}
                  />
                </View>
                <Text style={styles.unitProgressText}>
                  {progress?.completedCount ?? 0}/{progress?.totalMissions ?? 6}
                </Text>
              </View>

              {unitMissions.map((item) => {
                const isPlanned = item.mission.status === "planned";
                const isRecommended =
                  recommendations.findIndex(
                    (candidate) => candidate.mission.id === item.mission.id
                  ) === 0 && item.unlocked;

                return (
                  <Pressable
                    key={item.mission.id}
                    disabled={!item.unlocked}
                    onPress={() => openMission(item)}
                    style={({ pressed }) => [
                      styles.card,
                      isRecommended && styles.recommendedCard,
                      !item.unlocked && styles.lockedCard,
                      pressed && styles.pressed,
                    ]}
                  >
                    <View style={styles.cardTop}>
                      <View style={styles.numberBadge}>
                        <Text style={styles.numberText}>
                          {item.mission.id.slice(0, 3)}
                        </Text>
                      </View>

                      <View style={styles.cardText}>
                        <View style={styles.titleRow}>
                          <Text style={styles.missionTitle}>
                            {item.mission.title}
                          </Text>
                          <Text style={styles.lock}>
                            {isPlanned
                              ? "PLANNED"
                              : item.unlocked
                              ? "PLAY"
                              : "LOCKED"}
                          </Text>
                        </View>
                        <Text style={styles.meta}>
                          {item.mission.location} · {item.mission.level} · ~
                          {item.mission.estimatedMinutes} min
                        </Text>
                      </View>
                    </View>

                    <Text style={styles.description}>
                      {item.mission.description}
                    </Text>

                    {isRecommended && (
                      <View style={styles.recommendedBadge}>
                        <Text style={styles.recommendedText}>
                          RECOMMENDED FOR YOU
                        </Text>
                      </View>
                    )}

                    <Text style={styles.reason}>
                      {isPlanned
                        ? "Included in the A1 roadmap. Conversation build is scheduled for a future task."
                        : item.unlocked
                        ? item.reason
                        : "Complete the prerequisite mission to unlock this."}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen:{flex:1,backgroundColor:theme.colors.background},
  centered:{alignItems:"center",justifyContent:"center",padding:theme.spacing.lg,gap:16},
  errorText:{color:theme.colors.textSecondary,fontSize:14,textAlign:"center"},
  retryButton:{borderWidth:1,borderColor:theme.colors.border,borderRadius:theme.radius.md,paddingVertical:12,paddingHorizontal:24},
  retryText:{color:theme.colors.textPrimary,fontSize:14,fontWeight:"700"},
  content:{padding:theme.spacing.lg,paddingBottom:theme.spacing.xxl},
  brand:{color:theme.colors.accent,fontSize:17,fontWeight:"900",letterSpacing:2.5},
  eyebrow:{marginTop:theme.spacing.xl,color:theme.colors.textSecondary,fontSize:10,fontWeight:"900",letterSpacing:1},
  title:{marginTop:5,color:theme.colors.textPrimary,fontSize:34,fontWeight:"900"},
  copy:{marginTop:8,marginBottom:theme.spacing.lg,color:theme.colors.textSecondary,fontSize:14,lineHeight:21},
  unit:{marginBottom:theme.spacing.xl},
  unitHeader:{flexDirection:"row",alignItems:"center",marginBottom:6},
  unitNumber:{width:34,height:34,alignItems:"center",justifyContent:"center",borderRadius:17,backgroundColor:theme.colors.surfaceRaised},
  unitNumberText:{color:theme.colors.accent,fontSize:13,fontWeight:"900"},
  unitText:{flex:1,marginLeft:10},
  unitTitle:{color:theme.colors.textPrimary,fontSize:19,fontWeight:"900"},
  unitRange:{marginTop:1,color:theme.colors.textSecondary,fontSize:9,fontWeight:"800",letterSpacing:0.8},
  unitDescription:{marginBottom:10,color:theme.colors.textSecondary,fontSize:12,lineHeight:18},
  unitProgressRow:{flexDirection:"row",alignItems:"center",marginBottom:12},
  unitProgressTrack:{flex:1,height:6,borderRadius:999,overflow:"hidden",backgroundColor:theme.colors.surfaceRaised},
  unitProgressFill:{height:"100%",borderRadius:999,backgroundColor:theme.colors.accent},
  unitProgressText:{minWidth:34,marginLeft:9,color:theme.colors.textSecondary,fontSize:10,fontWeight:"900",textAlign:"right"},
  card:{marginBottom:12,padding:theme.spacing.lg,borderRadius:theme.radius.lg,backgroundColor:theme.colors.surface,borderWidth:1,borderColor:theme.colors.border},
  recommendedCard:{borderColor:theme.colors.accent},
  lockedCard:{opacity:0.48},
  pressed:{opacity:0.75},
  cardTop:{flexDirection:"row",alignItems:"center"},
  numberBadge:{width:44,height:44,alignItems:"center",justifyContent:"center",borderRadius:22,backgroundColor:theme.colors.surfaceRaised},
  numberText:{color:theme.colors.accent,fontSize:12,fontWeight:"900"},
  cardText:{flex:1,marginLeft:12},
  titleRow:{flexDirection:"row",alignItems:"center",justifyContent:"space-between"},
  missionTitle:{color:theme.colors.textPrimary,fontSize:18,fontWeight:"900"},
  lock:{color:theme.colors.textSecondary,fontSize:8,fontWeight:"900",letterSpacing:1},
  meta:{marginTop:3,color:theme.colors.textSecondary,fontSize:10},
  description:{marginTop:14,color:theme.colors.textPrimary,fontSize:13,lineHeight:19},
  recommendedBadge:{alignSelf:"flex-start",marginTop:12,paddingHorizontal:8,paddingVertical:5,borderRadius:999,backgroundColor:theme.colors.surfaceRaised},
  recommendedText:{color:theme.colors.accent,fontSize:8,fontWeight:"900",letterSpacing:0.8},
  reason:{marginTop:10,color:theme.colors.textSecondary,fontSize:11,lineHeight:16},
});

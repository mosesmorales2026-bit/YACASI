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
import { useMissionProgress } from "../src/hooks/useMissionProgress";
import { buildWorldProgress } from "../src/services/progress/unitProgress";
import { theme } from "../src/theme/theme";

export default function UnitProgressScreen() {
  const params = useLocalSearchParams<{
    learning?: "en" | "es";
    celebratedUnit?: string;
  }>();

  const learning = params.learning ?? "es";
  const language = languageConfigs[learning];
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

  const progress = buildWorldProgress(completedMissionIds, learning);
  const unitOne = progress.unitProgress[0];
  const unitTwo = progress.unitProgress[1];
  const celebrating =
    params.celebratedUnit === unitOne.unit || unitOne.complete;

  function openMissions() {
    router.replace({
      pathname: "/missions",
      params: { learning },
    });
  }

  function openHome() {
    router.replace({
      pathname: "/home",
      params: { learning },
    });
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.brand}>YACASI</Text>
        <Text style={styles.eyebrow}>
          {language.emoji} {language.worldName.toUpperCase()}
        </Text>

        <Text style={styles.title}>
          {celebrating ? "Unit 1 complete" : "World progress"}
        </Text>

        <Text style={styles.copy}>
          {celebrating
            ? "You finished all six First Conversations missions. That means you completed the unit—not that you mastered the entire language."
            : "Progress tracks completed missions and observed skills inside each unit."}
        </Text>

        <View style={[styles.heroCard, celebrating && styles.completeCard]}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.cardEyebrow}>UNIT 1</Text>
              <Text style={styles.heroTitle}>First Conversations</Text>
            </View>
            <Text style={styles.percent}>{unitOne.percent}%</Text>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${Math.max(2, unitOne.percent)}%` },
              ]}
            />
          </View>

          <Text style={styles.count}>
            {unitOne.completedCount} of {unitOne.totalMissions} missions complete
          </Text>

          {unitOne.complete && (
            <View style={styles.completeBadge}>
              <Text style={styles.completeBadgeText}>UNIT COMPLETED</Text>
            </View>
          )}
        </View>

        <Text style={styles.section}>NEXT DESTINATION</Text>
        <View style={styles.nextCard}>
          <View style={styles.unitNumber}>
            <Text style={styles.unitNumberText}>2</Text>
          </View>
          <View style={styles.nextText}>
            <Text style={styles.nextTitle}>Food & Service</Text>
            <Text style={styles.nextCopy}>
              Ordering food, asking about ingredients, fixing mistakes, and paying.
            </Text>
            <Text style={styles.status}>
              {unitTwo.accessible
                ? "UNIT 2 COMPLETE · UNIT 3 UNLOCKED"
                : "COMPLETE UNIT 1 TO UNLOCK"}
            </Text>
          </View>
        </View>

        <View style={styles.truthCard}>
          <Text style={styles.truthTitle}>What “unlocked” means</Text>
          <Text style={styles.truthCopy}>
            You completed the core Food & Service journey: ordering breakfast,
            asking about ingredients, fixing a wrong order, and paying the bill.
            Unit 3 — Shopping & Everyday Errands — is now unlocked on the roadmap.
          </Text>
        </View>

        <Text style={styles.section}>WORLD TOTAL</Text>
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Missions completed</Text>
            <Text style={styles.summaryValue}>
              {progress.completedMissionCount}/{progress.totalMissionCount}
            </Text>
          </View>
          <View style={[styles.summaryRow, styles.lastRow]}>
            <Text style={styles.summaryLabel}>Units completed</Text>
            <Text style={styles.summaryValue}>
              {progress.completedUnitCount}/{progress.totalUnitCount}
            </Text>
          </View>
        </View>

        <Pressable onPress={openMissions} style={styles.primaryButton}>
          <Text style={styles.primaryText}>View mission roadmap</Text>
        </Pressable>

        <Pressable onPress={openHome} style={styles.secondaryButton}>
          <Text style={styles.secondaryText}>Return home</Text>
        </Pressable>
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
  brand:{color:theme.colors.accent,fontSize:18,fontWeight:"900",letterSpacing:2.5},
  eyebrow:{marginTop:theme.spacing.xl,color:theme.colors.textSecondary,fontSize:10,fontWeight:"900",letterSpacing:1},
  title:{marginTop:6,color:theme.colors.textPrimary,fontSize:34,fontWeight:"900"},
  copy:{marginTop:10,color:theme.colors.textSecondary,fontSize:15,lineHeight:22},
  heroCard:{marginTop:theme.spacing.xl,padding:theme.spacing.lg,borderRadius:theme.radius.lg,backgroundColor:theme.colors.surface,borderWidth:1,borderColor:theme.colors.border},
  completeCard:{borderColor:theme.colors.accent},
  heroTop:{flexDirection:"row",alignItems:"center",justifyContent:"space-between"},
  cardEyebrow:{color:theme.colors.accent,fontSize:9,fontWeight:"900",letterSpacing:1},
  heroTitle:{marginTop:4,color:theme.colors.textPrimary,fontSize:21,fontWeight:"900"},
  percent:{color:theme.colors.accent,fontSize:25,fontWeight:"900"},
  progressTrack:{height:9,marginTop:18,borderRadius:999,overflow:"hidden",backgroundColor:theme.colors.surfaceRaised},
  progressFill:{height:"100%",borderRadius:999,backgroundColor:theme.colors.accent},
  count:{marginTop:10,color:theme.colors.textSecondary,fontSize:12},
  completeBadge:{alignSelf:"flex-start",marginTop:14,paddingHorizontal:10,paddingVertical:6,borderRadius:999,backgroundColor:theme.colors.surfaceRaised},
  completeBadgeText:{color:theme.colors.accent,fontSize:9,fontWeight:"900",letterSpacing:1},
  section:{marginTop:24,marginBottom:8,color:theme.colors.textSecondary,fontSize:10,fontWeight:"900",letterSpacing:1},
  nextCard:{flexDirection:"row",padding:theme.spacing.lg,borderRadius:theme.radius.lg,backgroundColor:theme.colors.surface,borderWidth:1,borderColor:theme.colors.border},
  unitNumber:{width:44,height:44,alignItems:"center",justifyContent:"center",borderRadius:22,backgroundColor:theme.colors.surfaceRaised},
  unitNumberText:{color:theme.colors.accent,fontSize:15,fontWeight:"900"},
  nextText:{flex:1,marginLeft:13},
  nextTitle:{color:theme.colors.textPrimary,fontSize:19,fontWeight:"900"},
  nextCopy:{marginTop:5,color:theme.colors.textSecondary,fontSize:13,lineHeight:19},
  status:{marginTop:10,color:theme.colors.accent,fontSize:8,fontWeight:"900",letterSpacing:0.8},
  truthCard:{marginTop:12,padding:theme.spacing.md,borderRadius:theme.radius.md,backgroundColor:theme.colors.surfaceRaised},
  truthTitle:{color:theme.colors.textPrimary,fontSize:13,fontWeight:"900"},
  truthCopy:{marginTop:5,color:theme.colors.textSecondary,fontSize:12,lineHeight:18},
  summaryCard:{borderRadius:theme.radius.md,overflow:"hidden",backgroundColor:theme.colors.surface,borderWidth:1,borderColor:theme.colors.border},
  summaryRow:{minHeight:50,flexDirection:"row",alignItems:"center",justifyContent:"space-between",paddingHorizontal:theme.spacing.md,borderBottomWidth:1,borderBottomColor:theme.colors.border},
  lastRow:{borderBottomWidth:0},
  summaryLabel:{color:theme.colors.textSecondary,fontSize:13},
  summaryValue:{color:theme.colors.accent,fontSize:15,fontWeight:"900"},
  primaryButton:{marginTop:theme.spacing.xl,minHeight:56,alignItems:"center",justifyContent:"center",borderRadius:theme.radius.md,backgroundColor:theme.colors.accent},
  primaryText:{color:theme.colors.textPrimary,fontSize:16,fontWeight:"900"},
  secondaryButton:{marginTop:10,minHeight:50,alignItems:"center",justifyContent:"center"},
  secondaryText:{color:theme.colors.textSecondary,fontSize:14,fontWeight:"800"},
});

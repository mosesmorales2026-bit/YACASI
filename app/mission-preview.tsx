import { router, useLocalSearchParams } from "expo-router";
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { missionCatalog } from "../src/data/missions/catalog";
import { theme } from "../src/theme/theme";

export default function MissionPreviewScreen() {
  const params = useLocalSearchParams<{ missionId?: string }>();
  const mission = missionCatalog.find((item) => item.id === params.missionId);

  if (!mission) {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={styles.content}>
          <Text style={styles.title}>Mission unavailable</Text>
          <Pressable onPress={() => router.back()} style={styles.button}>
            <Text style={styles.buttonText}>Go back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>MISSION {mission.id.slice(0, 3)}</Text>
        <Text style={styles.title}>{mission.title}</Text>
        <Text style={styles.meta}>
          {mission.location} · {mission.level} · ~{mission.estimatedMinutes} min
        </Text>
        <Text style={styles.copy}>{mission.description}</Text>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>SKILL FOCUS</Text>
          {mission.skillFocus.map((skill) => (
            <Text key={skill} style={styles.skill}>
              • {skill.replace(/_/g, " ")}
            </Text>
          ))}
        </View>

        <View style={styles.alphaCard}>
          <Text style={styles.alphaTitle}>Mission shell ready</Text>
          <Text style={styles.alphaCopy}>
            This mission is now part of YACASI's adaptive catalog. Its full
            interactive conversation will be implemented in the next mission
            content build rather than faking a completed lesson.
          </Text>
        </View>

        <Pressable onPress={() => router.back()} style={styles.button}>
          <Text style={styles.buttonText}>Back to missions</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen:{flex:1,backgroundColor:theme.colors.background},
  content:{flex:1,padding:theme.spacing.lg,paddingTop:theme.spacing.xxl},
  eyebrow:{color:theme.colors.accent,fontSize:11,fontWeight:"900",letterSpacing:1},
  title:{marginTop:8,color:theme.colors.textPrimary,fontSize:34,fontWeight:"900"},
  meta:{marginTop:7,color:theme.colors.textSecondary,fontSize:12},
  copy:{marginTop:theme.spacing.lg,color:theme.colors.textPrimary,fontSize:16,lineHeight:24},
  card:{marginTop:theme.spacing.xl,padding:theme.spacing.lg,borderRadius:theme.radius.lg,backgroundColor:theme.colors.surface,borderWidth:1,borderColor:theme.colors.border},
  cardLabel:{color:theme.colors.textSecondary,fontSize:10,fontWeight:"900",letterSpacing:1},
  skill:{marginTop:9,color:theme.colors.textPrimary,fontSize:14,textTransform:"capitalize"},
  alphaCard:{marginTop:theme.spacing.lg,padding:theme.spacing.lg,borderRadius:theme.radius.lg,backgroundColor:theme.colors.surfaceRaised},
  alphaTitle:{color:theme.colors.textPrimary,fontSize:15,fontWeight:"900"},
  alphaCopy:{marginTop:6,color:theme.colors.textSecondary,fontSize:12,lineHeight:18},
  button:{marginTop:"auto",minHeight:56,alignItems:"center",justifyContent:"center",borderRadius:theme.radius.md,backgroundColor:theme.colors.accent},
  buttonText:{color:theme.colors.textPrimary,fontSize:15,fontWeight:"900"},
});

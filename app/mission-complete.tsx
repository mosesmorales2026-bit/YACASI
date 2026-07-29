import { router, useLocalSearchParams } from "expo-router";
import { Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { theme } from "../src/theme/theme";

export default function MissionCompleteScreen() {
  const { learnerName, earnedXp, hints, translations, repeats, slows, transcript, missionId, learning } =
    useLocalSearchParams<{
      learnerName?: string; earnedXp?: string; hints?: string;
      translations?: string; repeats?: string; slows?: string; transcript?: string; missionId?: string; learning?: string;
    }>();

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>MISSION {(missionId ?? "001").slice(0,3)} COMPLETE</Text>
        <Text style={styles.title}>Nice work{learnerName ? `, ${learnerName}` : ""}.</Text>
        <Text style={styles.copy}>
          {missionId?.startsWith("006")
            ? "You made an invitation, chose a day and time, and confirmed the plan."
            : missionId?.startsWith("005")
            ? "You exchanged and confirmed phone-number information."
            : missionId?.startsWith("004")
            ? "You asked for a location, understood directions, and confirmed the route."
            : missionId?.startsWith("003")
            ? "You introduced yourself in a new social context and kept the conversation two-sided."
            : missionId?.startsWith("002")
            ? "You ordered a drink, handled follow-up questions, and completed the café interaction."
            : "You completed your introduction conversation and reached the mission goal."}
        </Text>

        <View style={styles.summaryCard}>
          {[
            ["XP earned", earnedXp ?? "0"],
            ["Hints", hints ?? "0"],
            ["Translations", translations ?? "0"],
            ["Repeats", repeats ?? "0"],
            ["Slow replays", slows ?? "0"],
          ].map(([label, value], index) => (
            <View key={label} style={[styles.summaryRow, index === 4 && styles.last]}>
              <Text style={styles.label}>{label}</Text>
              <Text style={styles.value}>{value}</Text>
            </View>
          ))}
        </View>

        <Pressable
          onPress={() => router.push({
            pathname: "/conversation-review",
            params: {
              learnerName: learnerName ?? "",
              earnedXp: earnedXp ?? "0",
              hints: hints ?? "0",
              translations: translations ?? "0",
              repeats: repeats ?? "0",
              slows: slows ?? "0",
              transcript: transcript ?? "[]",
              missionId: missionId ?? "001",
              learning: learning ?? "es",
            }
          })}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Review conversation</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen:{flex:1,backgroundColor:theme.colors.background},
  content:{flex:1,justifyContent:"center",padding:theme.spacing.lg},
  eyebrow:{color:theme.colors.accent,fontSize:11,fontWeight:"800",letterSpacing:1},
  title:{marginTop:8,color:theme.colors.textPrimary,fontSize:34,fontWeight:"800"},
  copy:{marginTop:theme.spacing.md,color:theme.colors.textSecondary,fontSize:16,lineHeight:24},
  summaryCard:{marginTop:theme.spacing.xl,borderRadius:theme.radius.md,backgroundColor:theme.colors.surface,borderWidth:1,borderColor:theme.colors.border,overflow:"hidden"},
  summaryRow:{minHeight:48,flexDirection:"row",justifyContent:"space-between",alignItems:"center",paddingHorizontal:theme.spacing.md,borderBottomWidth:1,borderBottomColor:theme.colors.border},
  last:{borderBottomWidth:0},
  label:{color:theme.colors.textSecondary,fontSize:13},
  value:{color:theme.colors.accent,fontSize:14,fontWeight:"800"},
  button:{marginTop:theme.spacing.xl,minHeight:56,borderRadius:theme.radius.md,alignItems:"center",justifyContent:"center",backgroundColor:theme.colors.accent},
  buttonText:{color:theme.colors.textPrimary,fontSize:16,fontWeight:"800"},
});

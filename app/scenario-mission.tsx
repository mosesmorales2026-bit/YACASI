import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { getScenarioByMissionId } from "../src/services/scenario/registry";
import {
  createScenarioState,
  getScenarioOpening,
  runScenarioTurn,
} from "../src/services/scenario/engine";
import { ScenarioState } from "../src/services/scenario/types";
import { theme } from "../src/theme/theme";
import { useMissionCompletion } from "../src/hooks/useMissionCompletion";
import { useRequireAuth } from "../src/hooks/useRequireAuth";

type Message = {
  role: "scenario" | "learner";
  text: string;
};

function speakerLabel(value?: string) {
  return (value ?? "guide").toUpperCase();
}

export default function ScenarioMissionScreen() {
  const params = useLocalSearchParams<{
    native?: "en" | "es";
    learning?: "en" | "es";
    goal?: string;
    ability?: string;
    personality?: string;
    missionId?: string;
  }>();

  const learning = params.learning ?? "es";
  const missionId = params.missionId ?? `004-${learning}`;
  const scenario = getScenarioByMissionId(missionId);
  const { isBlocked } = useRequireAuth(
    "/scenario-mission",
    { ...params, missionId }
  );

  // All hooks must run unconditionally on every render — the "no scenario"
  // case is handled after, not via an early return before these (an early
  // return here would violate the Rules of Hooks the moment `scenario`
  // differs across renders of the same mounted screen).
  const opening = useMemo(
    () => (scenario ? getScenarioOpening(scenario, learning) : ""),
    [scenario, learning]
  );

  const [messages, setMessages] = useState<Message[]>([
    { role: "scenario", text: opening },
  ]);
  const [scenarioState, setScenarioState] = useState<ScenarioState | null>(
    scenario ? createScenarioState(scenario, learning) : null
  );
  const [input, setInput] = useState("");
  const { finishMission, isSaving, error: saveError } = useMissionCompletion();
  const [isSaved, setIsSaved] = useState(false);

  function buildParams(finalMessages: Message[], finalState: ScenarioState) {
    return {
      learnerName: "",
      earnedXp: String(scenario!.xp),
      hints: "0",
      translations: "0",
      repeats: "0",
      slows: "0",
      transcript: JSON.stringify(
        finalMessages.map((message) => ({
          role: message.role === "scenario" ? "sofia" : "learner",
          text: message.text,
        }))
      ),
      missionId,
      learning,
      evidenceTags: JSON.stringify(finalState.evidenceTags),
    };
  }

  useEffect(() => {
    if (!scenarioState?.completed || isSaved || isSaving) return;
    void finishMission({ missionId, xpAwarded: scenario!.xp }).then((result) => {
      if (result) {
        setIsSaved(true);
        router.replace({ pathname: "/mission-complete", params: buildParams(messages, scenarioState) });
      }
    });
  }, [scenarioState?.completed, isSaved, isSaving, missionId]);

  if (isBlocked) {
    return (
      <SafeAreaView style={[styles.screen, styles.saveArea]}>
        <ActivityIndicator />
      </SafeAreaView>
    );
  }

  if (!scenario || !scenarioState) {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={styles.errorCard}>
          <Text style={styles.errorTitle}>Scenario unavailable</Text>
          <Text style={styles.errorCopy}>
            This mission does not have a registered scenario yet.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  function send() {
    const trimmed = input.trim();
    if (!trimmed || !scenario || scenarioState?.completed) return;

    const result = runScenarioTurn(
      scenario,
      learning,
      trimmed,
      scenarioState!
    );

    const nextMessages: Message[] = [
      ...messages,
      { role: "learner", text: trimmed },
      { role: "scenario", text: result.reply },
    ];

    setMessages(nextMessages);
    setScenarioState(result.nextState);
    setInput("");
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>
            MISSION {scenario.missionIdPrefix}
          </Text>
          <Text style={styles.title}>{scenario.title}</Text>
        </View>

        <View style={styles.badge}>
          <Text style={styles.badgeValue}>
            {scenarioState.completedObjectiveIds.length}/
            {scenario.objectiveCount}
          </Text>
          <Text style={styles.badgeLabel}>GOALS</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.messages}>
        {messages.map((message, index) => (
          <View
            key={`${message.role}-${index}`}
            style={[
              styles.message,
              message.role === "learner"
                ? styles.learnerMessage
                : styles.scenarioMessage,
            ]}
          >
            <Text style={styles.speaker}>
              {message.role === "learner"
                ? "YOU"
                : speakerLabel(scenario.speaker)}
            </Text>
            <Text style={styles.messageText}>{message.text}</Text>
          </View>
        ))}
      </ScrollView>

      {scenarioState.completed ? (
        <View style={styles.saveArea}>
          {saveError ? (
            <>
              <Text style={styles.saveErrorText}>{saveError}</Text>
              <Pressable
                style={styles.sendButton}
                onPress={() =>
                  void finishMission({ missionId, xpAwarded: scenario.xp }).then((result) => {
                    if (result) {
                      setIsSaved(true);
                      router.replace({ pathname: "/mission-complete", params: buildParams(messages, scenarioState) });
                    }
                  })
                }
              >
                <Text style={styles.sendText}>↻</Text>
              </Pressable>
            </>
          ) : (
            <>
              <ActivityIndicator />
              <Text style={styles.saveText}>Saving your progress…</Text>
            </>
          )}
        </View>
      ) : (
        <View style={styles.inputArea}>
          <TextInput
            value={input}
            onChangeText={setInput}
            onSubmitEditing={send}
            placeholder={scenario.variants[learning].inputPlaceholder}
            placeholderTextColor={theme.colors.textSecondary}
            style={styles.input}
          />
          <Pressable
            onPress={send}
            disabled={!input.trim()}
            style={styles.sendButton}
          >
            <Text style={styles.sendText}>↑</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen:{flex:1,backgroundColor:theme.colors.background},
  header:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",padding:theme.spacing.lg,borderBottomWidth:1,borderBottomColor:theme.colors.border},
  eyebrow:{color:theme.colors.accent,fontSize:10,fontWeight:"900",letterSpacing:1},
  title:{marginTop:3,color:theme.colors.textPrimary,fontSize:20,fontWeight:"900"},
  badge:{alignItems:"center",paddingHorizontal:12,paddingVertical:7,borderRadius:999,backgroundColor:theme.colors.surface},
  badgeValue:{color:theme.colors.accent,fontSize:14,fontWeight:"900"},
  badgeLabel:{color:theme.colors.textSecondary,fontSize:7,fontWeight:"900",letterSpacing:1},
  messages:{padding:theme.spacing.lg,paddingBottom:theme.spacing.xxl},
  message:{maxWidth:"86%",marginBottom:14,padding:14,borderRadius:theme.radius.lg},
  scenarioMessage:{alignSelf:"flex-start",backgroundColor:theme.colors.surface},
  learnerMessage:{alignSelf:"flex-end",backgroundColor:theme.colors.surfaceRaised},
  speaker:{color:theme.colors.accent,fontSize:8,fontWeight:"900",letterSpacing:1},
  messageText:{marginTop:5,color:theme.colors.textPrimary,fontSize:15,lineHeight:22},
  inputArea:{flexDirection:"row",alignItems:"center",padding:theme.spacing.md,borderTopWidth:1,borderTopColor:theme.colors.border},
  saveArea:{flexDirection:"row",alignItems:"center",justifyContent:"center",gap:10,padding:theme.spacing.lg,borderTopWidth:1,borderTopColor:theme.colors.border},
  saveText:{color:theme.colors.textSecondary,fontSize:13},
  saveErrorText:{flex:1,color:theme.colors.textSecondary,fontSize:13},
  input:{flex:1,minHeight:50,paddingHorizontal:16,borderRadius:theme.radius.pill,backgroundColor:theme.colors.surface,color:theme.colors.textPrimary,fontSize:15},
  sendButton:{width:48,height:48,marginLeft:8,alignItems:"center",justifyContent:"center",borderRadius:24,backgroundColor:theme.colors.accent},
  sendText:{color:theme.colors.textPrimary,fontSize:22,fontWeight:"900"},
  errorCard:{margin:theme.spacing.lg,padding:theme.spacing.lg,borderRadius:theme.radius.lg,backgroundColor:theme.colors.surface},
  errorTitle:{color:theme.colors.textPrimary,fontSize:18,fontWeight:"900"},
  errorCopy:{marginTop:8,color:theme.colors.textSecondary,fontSize:13,lineHeight:19},
});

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
import {
  createMission002State,
  getMission002Opening,
  Mission002State,
  respondToMission002,
} from "../src/services/conversation/mission002";
import { theme } from "../src/theme/theme";
import { useMissionCompletion } from "../src/hooks/useMissionCompletion";
import { useRequireAuth } from "../src/hooks/useRequireAuth";

const MISSION_XP = 125;

type Message = {
  role: "barista" | "learner";
  text: string;
};

export default function CoffeeMissionScreen() {
  const params = useLocalSearchParams<{
    native?: "en" | "es";
    learning?: "en" | "es";
    goal?: string;
    ability?: string;
    personality?: string;
    missionId?: string;
  }>();

  const learning = params.learning ?? "es";
  const { isBlocked } = useRequireAuth("/coffee-mission", params);
  const opening = useMemo(() => getMission002Opening(learning), [learning]);

  const [messages, setMessages] = useState<Message[]>([
    { role: "barista", text: opening },
  ]);
  const [missionState, setMissionState] = useState<Mission002State>(
    createMission002State()
  );
  const [input, setInput] = useState("");
  const missionId = params.missionId ?? `002-${learning}`;
  const { finishMission, isSaving, error: saveError } = useMissionCompletion();
  const [isSaved, setIsSaved] = useState(false);

  function buildParams() {
    return {
      learnerName: "",
      earnedXp: String(MISSION_XP),
      hints: "0",
      translations: "0",
      repeats: "0",
      slows: "0",
      transcript: JSON.stringify(
        messages.map((message) => ({
          role: message.role === "barista" ? "sofia" : "learner",
          text: message.text,
        }))
      ),
      missionId,
      learning,
    };
  }

  useEffect(() => {
    if (!missionState.completed || isSaved || isSaving) return;
    void finishMission({ missionId, xpAwarded: MISSION_XP }).then((result) => {
      if (result) {
        setIsSaved(true);
        router.replace({ pathname: "/mission-complete", params: buildParams() });
      }
    });
  }, [missionState.completed, isSaved, isSaving, missionId]);

  if (isBlocked) {
    return (
      <SafeAreaView style={[styles.screen, styles.saveArea]}>
        <ActivityIndicator />
      </SafeAreaView>
    );
  }

  function send() {
    const trimmed = input.trim();
    if (!trimmed || missionState.completed) return;

    const result = respondToMission002(trimmed, missionState, learning);
    const nextMessages: Message[] = [
      ...messages,
      { role: "learner", text: trimmed },
      { role: "barista", text: result.reply },
    ];

    setMessages(nextMessages);
    setMissionState(result.nextState);
    setInput("");
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>MISSION 002</Text>
          <Text style={styles.title}>Order a Coffee</Text>
        </View>
        <View style={styles.objectiveBadge}>
          <Text style={styles.objectiveValue}>
            {missionState.completedObjectiveIds.length}/4
          </Text>
          <Text style={styles.objectiveLabel}>GOALS</Text>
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
                : styles.baristaMessage,
            ]}
          >
            <Text style={styles.speaker}>
              {message.role === "learner" ? "YOU" : "BARISTA"}
            </Text>
            <Text style={styles.messageText}>{message.text}</Text>
          </View>
        ))}
      </ScrollView>

      {missionState.completed ? (
        <View style={styles.saveArea}>
          {saveError ? (
            <>
              <Text style={styles.saveErrorText}>{saveError}</Text>
              <Pressable
                style={styles.sendButton}
                onPress={() =>
                  void finishMission({ missionId, xpAwarded: MISSION_XP }).then((result) => {
                    if (result) {
                      setIsSaved(true);
                      router.replace({ pathname: "/mission-complete", params: buildParams() });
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
            placeholder={
              learning === "es"
                ? "Responde en español…"
                : "Answer in English…"
            }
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
  objectiveBadge:{alignItems:"center",paddingHorizontal:12,paddingVertical:7,borderRadius:999,backgroundColor:theme.colors.surface},
  objectiveValue:{color:theme.colors.accent,fontSize:14,fontWeight:"900"},
  objectiveLabel:{color:theme.colors.textSecondary,fontSize:7,fontWeight:"900",letterSpacing:1},
  messages:{padding:theme.spacing.lg,paddingBottom:theme.spacing.xxl},
  message:{maxWidth:"86%",marginBottom:14,padding:14,borderRadius:theme.radius.lg},
  baristaMessage:{alignSelf:"flex-start",backgroundColor:theme.colors.surface},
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
});

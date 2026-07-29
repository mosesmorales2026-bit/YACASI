import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  createMission003State,
  getMission003Opening,
  Mission003State,
  respondToMission003,
} from "../src/services/conversation/mission003";
import { theme } from "../src/theme/theme";

type Message = {
  role: "friend" | "learner";
  text: string;
};

export default function FriendMissionScreen() {
  const params = useLocalSearchParams<{
    native?: "en" | "es";
    learning?: "en" | "es";
    goal?: string;
    ability?: string;
    personality?: string;
    missionId?: string;
  }>();

  const learning = params.learning ?? "es";
  const opening = useMemo(() => getMission003Opening(learning), [learning]);

  const [messages, setMessages] = useState<Message[]>([
    { role: "friend", text: opening },
  ]);
  const [missionState, setMissionState] = useState<Mission003State>(
    createMission003State()
  );
  const [input, setInput] = useState("");

  function send() {
    const trimmed = input.trim();
    if (!trimmed || missionState.completed) return;

    const result = respondToMission003(trimmed, missionState, learning);

    const nextMessages: Message[] = [
      ...messages,
      { role: "learner", text: trimmed },
      { role: "friend", text: result.reply },
    ];

    setMessages(nextMessages);
    setMissionState(result.nextState);
    setInput("");

    if (result.nextState.completed) {
      setTimeout(() => {
        router.replace({
          pathname: "/mission-complete",
          params: {
            learnerName: "",
            earnedXp: "125",
            hints: "0",
            translations: "0",
            repeats: "0",
            slows: "0",
            transcript: JSON.stringify(
              nextMessages.map((message) => ({
                role: message.role === "friend" ? "sofia" : "learner",
                text: message.text,
              }))
            ),
            missionId: params.missionId ?? `003-${learning}`,
            learning,
          },
        });
      }, 650);
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>MISSION 003</Text>
          <Text style={styles.title}>Meet a Friend</Text>
        </View>

        <View style={styles.badge}>
          <Text style={styles.badgeValue}>
            {missionState.completedObjectiveIds.length}/3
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
                : styles.friendMessage,
            ]}
          >
            <Text style={styles.speaker}>
              {message.role === "learner" ? "YOU" : "FRIEND"}
            </Text>
            <Text style={styles.messageText}>{message.text}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputArea}>
        <TextInput
          value={input}
          onChangeText={setInput}
          onSubmitEditing={send}
          editable={!missionState.completed}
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
          disabled={!input.trim() || missionState.completed}
          style={styles.sendButton}
        >
          <Text style={styles.sendText}>↑</Text>
        </Pressable>
      </View>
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
  friendMessage:{alignSelf:"flex-start",backgroundColor:theme.colors.surface},
  learnerMessage:{alignSelf:"flex-end",backgroundColor:theme.colors.surfaceRaised},
  speaker:{color:theme.colors.accent,fontSize:8,fontWeight:"900",letterSpacing:1},
  messageText:{marginTop:5,color:theme.colors.textPrimary,fontSize:15,lineHeight:22},
  inputArea:{flexDirection:"row",alignItems:"center",padding:theme.spacing.md,borderTopWidth:1,borderTopColor:theme.colors.border},
  input:{flex:1,minHeight:50,paddingHorizontal:16,borderRadius:theme.radius.pill,backgroundColor:theme.colors.surface,color:theme.colors.textPrimary,fontSize:15},
  sendButton:{width:48,height:48,marginLeft:8,alignItems:"center",justifyContent:"center",borderRadius:24,backgroundColor:theme.colors.accent},
  sendText:{color:theme.colors.textPrimary,fontSize:22,fontWeight:"900"},
});

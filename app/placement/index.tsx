import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  SafeAreaView,
  Text,
  TextInput,
  View,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { placementQuestionBank } from "../../src/data/placement/questionBank";
import { useRequireAuth } from "../../src/hooks/useRequireAuth";
import { usePlacementTest } from "../../src/hooks/usePlacementTest";
import { scoreOpenResponse } from "../../src/services/placement/evidenceBuilder";

export default function PlacementTestScreen() {
  const params = useLocalSearchParams<{
    native?: string;
    learning?: string;
    goal?: string;
    ability?: string;
    personality?: string;
  }>();
  const { learner, isBlocked } = useRequireAuth("/placement", params);
  const { session, isLoading, error, start, answer, finish } = usePlacementTest();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [finishError, setFinishError] = useState<string | null>(null);
  const q = useMemo(
    () => placementQuestionBank[session?.currentStep ?? 0],
    [session?.currentStep]
  );

  if (isBlocked || isLoading) {
    return (
      <SafeAreaView style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator />
      </SafeAreaView>
    );
  }

  async function startTest() {
    try {
      await start();
    } catch (cause) {
      Alert.alert(
        "Couldn't start placement test",
        cause instanceof Error ? cause.message : "Please try again."
      );
    }
  }

  if (!session) {
    return (
      <SafeAreaView style={{ flex: 1, padding: 24, justifyContent: "center", gap: 18 }}>
        <Text style={{ fontSize: 32, fontWeight: "700" }}>Find your starting level</Text>
        <Text>
          Complete five short activities so YACASI can recommend the right starting mission.
        </Text>
        {error ? <Text>{error}</Text> : null}
        <Pressable
          onPress={startTest}
          style={{ borderWidth: 1, borderRadius: 12, padding: 16 }}
        >
          <Text style={{ textAlign: "center" }}>Start placement test</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  if (session.status === "completed") {
    return (
      <SafeAreaView style={{ flex: 1, padding: 24, justifyContent: "center", gap: 14 }}>
        <Text style={{ fontSize: 32, fontWeight: "700" }}>Your level: {session.resultLevel}</Text>
        <Text>Placement score: {session.resultScore}</Text>
        <Text>
          Recommended starting mission: {String(session.startingMissionSequence).padStart(3, "0")}
        </Text>
        <Pressable
          onPress={() => router.replace("/(tabs)")}
          style={{ borderWidth: 1, borderRadius: 12, padding: 16 }}
        >
          <Text style={{ textAlign: "center" }}>Go to dashboard</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  if (!q) {
    return (
      <SafeAreaView style={{ flex: 1, padding: 24, justifyContent: "center", gap: 14 }}>
        {finishError ? <Text>{finishError}</Text> : null}
        <Pressable
          disabled={busy}
          onPress={async () => {
            setBusy(true);
            setFinishError(null);
            try {
              await finish();
            } catch (cause) {
              setFinishError(
                cause instanceof Error ? cause.message : "Could not calculate your result. Please try again."
              );
            } finally {
              setBusy(false);
            }
          }}
          style={{ borderWidth: 1, borderRadius: 12, padding: 16 }}
        >
          {busy ? <ActivityIndicator /> : <Text style={{ textAlign: "center" }}>See my result</Text>}
        </Pressable>
      </SafeAreaView>
    );
  }

  const lang = learner?.nativeLanguage ?? "en";

  return (
    <SafeAreaView style={{ flex: 1, padding: 24, justifyContent: "center", gap: 18 }}>
      <Text>
        Question {session.currentStep + 1} of {session.totalSteps}
      </Text>
      <Text style={{ fontSize: 28, fontWeight: "700" }}>{q.prompt[lang]}</Text>
      {q.responseType === "multiple_choice" ? (
        <View style={{ gap: 12 }}>
          {q.choices?.map((c) => (
            <Pressable
              key={c.id}
              onPress={() =>
                answer({
                  questionId: q.id,
                  category: q.category,
                  rawScore: c.score,
                  maxScore: q.maxScore,
                })
              }
              style={{ borderWidth: 1, borderRadius: 12, padding: 16 }}
            >
              <Text>{c.label[lang]}</Text>
            </Pressable>
          ))}
        </View>
      ) : (
        <View style={{ gap: 12 }}>
          <TextInput
            multiline
            placeholder="Type or transcribe your answer"
            value={text}
            onChangeText={setText}
            style={{ borderWidth: 1, borderRadius: 12, padding: 14, minHeight: 120 }}
          />
          <Pressable
            onPress={async () => {
              const s = scoreOpenResponse(text, [
                "appointment",
                "school",
                "work",
                "problem",
                "solution",
                "because",
              ]);
              await answer({
                questionId: q.id,
                category: q.category,
                rawScore: Math.round((s / 100) * q.maxScore),
                maxScore: q.maxScore,
                responseText: text,
              });
              setText("");
            }}
            style={{ borderWidth: 1, borderRadius: 12, padding: 16 }}
          >
            <Text style={{ textAlign: "center" }}>Submit answer</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

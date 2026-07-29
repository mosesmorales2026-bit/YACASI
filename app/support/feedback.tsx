import React, { useMemo, useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
} from "react-native";
import Constants from "expo-constants";
import { useAuth } from "../../src/providers/AuthProvider";
import { submitLearnerFeedback } from "../../src/services/support/supportOrchestrator";

export default function FeedbackScreen() {
  const { learner } = useAuth();
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const anonymousId = useMemo(
    () => `feedback-${Date.now()}`,
    []
  );

  async function submit() {
    if (!learner || !message.trim()) return;

    await submitLearnerFeedback({
      learnerId: learner.id,
      anonymousId,
      appVersion:
        Constants.expoConfig?.version ??
        Constants.nativeAppVersion ??
        "unknown",
      category: "other",
      rating,
      message,
    });

    setMessage("");
    setSubmitted(true);
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{
          padding: 24,
          gap: 18,
        }}
      >
        <Text style={{ fontSize: 32, fontWeight: "700" }}>
          Share Feedback
        </Text>

        <Text>Rating: {rating}/5</Text>

        <Pressable
          onPress={() =>
            setRating((current) =>
              current === 5 ? 1 : current + 1
            )
          }
          style={{
            borderWidth: 1,
            borderRadius: 12,
            padding: 14,
          }}
        >
          <Text style={{ textAlign: "center" }}>
            Change rating
          </Text>
        </Pressable>

        <TextInput
          multiline
          value={message}
          onChangeText={setMessage}
          placeholder="What should we improve?"
          style={{
            borderWidth: 1,
            borderRadius: 12,
            minHeight: 150,
            padding: 14,
            textAlignVertical: "top",
          }}
        />

        <Pressable
          onPress={submit}
          style={{
            borderWidth: 1,
            borderRadius: 12,
            padding: 14,
          }}
        >
          <Text style={{ textAlign: "center" }}>
            Submit feedback
          </Text>
        </Pressable>

        {submitted ? (
          <Text>Thank you for your feedback.</Text>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

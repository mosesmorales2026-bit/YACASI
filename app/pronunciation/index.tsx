import React, { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSpeechPractice } from "../../src/hooks/useSpeechPractice";

export default function PronunciationPracticeScreen() {
  const {
    assessment,
    transcription,
    isRecording,
    isLoading,
    error,
    start,
    stop,
  } = useSpeechPractice();

  const [referenceText, setReferenceText] = useState(
    "I need to renew my license."
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{
          padding: 24,
          gap: 18,
        }}
      >
        <Text style={{ fontSize: 32, fontWeight: "700" }}>
          Pronunciation Practice
        </Text>

        <Text>
          Read the sentence aloud, then review your transcript
          and pronunciation feedback.
        </Text>

        <TextInput
          multiline
          value={referenceText}
          onChangeText={setReferenceText}
          style={{
            borderWidth: 1,
            borderRadius: 14,
            padding: 16,
            minHeight: 90,
          }}
        />

        {error ? (
          <Text accessibilityRole="alert">{error}</Text>
        ) : null}

        <Pressable
          disabled={isLoading}
          onPress={() =>
            isRecording
              ? stop(referenceText)
              : start()
          }
          style={{
            borderWidth: 1,
            borderRadius: 14,
            padding: 16,
            alignItems: "center",
          }}
        >
          {isLoading ? (
            <ActivityIndicator />
          ) : (
            <Text>
              {isRecording
                ? "Stop and score"
                : "Start recording"}
            </Text>
          )}
        </Pressable>

        {transcription ? (
          <View
            style={{
              borderWidth: 1,
              borderRadius: 16,
              padding: 16,
              gap: 8,
            }}
          >
            <Text style={{ fontWeight: "700" }}>
              Transcript
            </Text>
            <Text>{transcription.transcript}</Text>
            <Text>
              Confidence:{" "}
              {Math.round(transcription.confidence * 100)}%
            </Text>
          </View>
        ) : null}

        {assessment ? (
          <View style={{ gap: 14 }}>
            <Text style={{ fontSize: 26, fontWeight: "700" }}>
              Score: {assessment.overallScore}
            </Text>
            <Text>
              Strongest area: {assessment.strongestArea}
            </Text>
            <Text>
              Focus area: {assessment.focusArea}
            </Text>

            {assessment.metrics.map((metric) => (
              <View
                key={metric.name}
                style={{
                  borderWidth: 1,
                  borderRadius: 14,
                  padding: 14,
                  gap: 5,
                }}
              >
                <Text style={{ fontWeight: "700" }}>
                  {metric.name}: {metric.score}
                </Text>
                <Text>{metric.feedback.en}</Text>
                <Text>{metric.feedback.es}</Text>
              </View>
            ))}
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

import React, { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  Text,
  View,
} from "react-native";
import { useAuth } from "../../src/providers/AuthProvider";
import { useVocabularyReview } from "../../src/hooks/useVocabularyReview";
import { recordVocabularyReview } from "../../src/services/vocabulary/reviewSession";
import { RecallRating } from "../../src/services/vocabulary/spacedRepetition";

export default function VocabularyReviewScreen() {
  const { learner } = useAuth();
  const { items, isLoading, error, refresh } = useVocabularyReview();
  const [showAnswer, setShowAnswer] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const current = items[0];

  async function rate(rating: RecallRating) {
    if (!learner || !current) return;
    setSubmitting(true);
    try {
      await recordVocabularyReview(
        learner.id,
        current.entry.id,
        current.mastery,
        rating
      );
      setShowAnswer(false);
      await refresh();
    } finally {
      setSubmitting(false);
    }
  }

  if (isLoading) {
    return (
      <SafeAreaView style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={{ flex: 1, padding: 24, justifyContent: "center" }}>
        <Text accessibilityRole="alert">{error}</Text>
      </SafeAreaView>
    );
  }

  if (!current) {
    return (
      <SafeAreaView style={{ flex: 1, padding: 24, justifyContent: "center" }}>
        <Text style={{ fontSize: 28, fontWeight: "700" }}>Review complete</Text>
        <Text>You are caught up for now.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, padding: 24, justifyContent: "center", gap: 18 }}>
      <Text style={{ fontSize: 14 }}>Vocabulary review</Text>

      <View style={{ borderWidth: 1, borderRadius: 20, padding: 24, gap: 14 }}>
        <Text style={{ fontSize: 34, fontWeight: "700" }}>
          {current.entry.term}
        </Text>

        {showAnswer ? (
          <>
            <Text style={{ fontSize: 22 }}>{current.entry.translation}</Text>
            <Text>{current.entry.definition}</Text>
            <Text style={{ fontStyle: "italic" }}>{current.entry.example}</Text>
          </>
        ) : (
          <Pressable
            onPress={() => setShowAnswer(true)}
            style={{ borderWidth: 1, borderRadius: 12, padding: 14 }}
          >
            <Text style={{ textAlign: "center" }}>Show answer</Text>
          </Pressable>
        )}
      </View>

      {showAnswer ? (
        <View style={{ gap: 10 }}>
          <Text>How well did you remember it?</Text>
          <View style={{ flexDirection: "row", gap: 8 }}>
            {[1, 3, 4, 5].map((rating) => (
              <Pressable
                key={rating}
                disabled={submitting}
                onPress={() => rate(rating as RecallRating)}
                style={{ flex: 1, borderWidth: 1, borderRadius: 10, padding: 12 }}
              >
                <Text style={{ textAlign: "center" }}>{rating}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

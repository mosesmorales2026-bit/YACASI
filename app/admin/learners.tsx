import React, { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  LearnerAdminSummary,
} from "../../src/domain/admin";
import {
  searchLearners,
} from "../../src/admin/adminRepository";

export default function LearnerSearchScreen() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<
    LearnerAdminSummary[]
  >([]);
  const [loading, setLoading] = useState(false);

  async function runSearch() {
    setLoading(true);
    try {
      setResults(await searchLearners(query));
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{
          padding: 24,
          gap: 14,
        }}
      >
        <Text
          accessibilityRole="header"
          style={{ fontSize: 30, fontWeight: "700" }}
        >
          Learner Search
        </Text>

        <TextInput
          accessibilityLabel="Search learners"
          placeholder="Email, learner ID, or display name"
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
          style={{
            minHeight: 48,
            borderWidth: 1,
            borderRadius: 12,
            paddingHorizontal: 14,
          }}
        />

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Search"
          disabled={loading || query.trim().length < 2}
          onPress={runSearch}
          style={{
            minHeight: 44,
            borderWidth: 1,
            borderRadius: 12,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text>{loading ? "Searching…" : "Search"}</Text>
        </Pressable>

        {results.map((learner) => (
          <View
            key={learner.learnerId}
            style={{
              borderWidth: 1,
              borderRadius: 14,
              padding: 16,
              gap: 4,
            }}
          >
            <Text style={{ fontWeight: "700" }}>
              {learner.displayName ||
                learner.email}
            </Text>
            <Text>{learner.email}</Text>
            <Text>
              Level: {learner.level} · XP:{" "}
              {learner.xp}
            </Text>
            <Text>
              Tier: {learner.subscriptionTier} ·{" "}
              {learner.entitlementStatus}
            </Text>
            <Text>
              Missions:{" "}
              {learner.completedMissionCount}
            </Text>
            <Text>
              Support cases:{" "}
              {learner.supportCaseCount}
            </Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

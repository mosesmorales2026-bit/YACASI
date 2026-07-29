import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "react-native";
import { ProductHealthSummary } from "../../src/domain/analytics";
import { getProductHealthSummary } from "../../src/services/analytics/analyticsDashboardRepository";

function percent(value: number): string {
  return `${Math.round(value * 100)}%`;
}

export default function AnalyticsDashboardScreen() {
  const [summary, setSummary] =
    useState<ProductHealthSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const end = new Date();
    const start = new Date(
      end.getTime() - 30 * 24 * 60 * 60 * 1000
    );

    getProductHealthSummary(
      start.toISOString(),
      end.toISOString()
    )
      .then(setSummary)
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading || !summary) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ActivityIndicator />
      </SafeAreaView>
    );
  }

  const metrics = [
    ["Active learners", summary.activeLearners],
    ["New learners", summary.newLearners],
    [
      "Onboarding completion",
      percent(summary.onboardingCompletionRate),
    ],
    [
      "Placement completion",
      percent(summary.placementCompletionRate),
    ],
    [
      "Mission completion",
      percent(summary.missionStartToCompleteRate),
    ],
    [
      "Daily practice completion",
      percent(summary.dailyPracticeCompletionRate),
    ],
    [
      "7-day retention",
      percent(summary.sevenDayRetentionRate),
    ],
    [
      "AI conversation completion",
      percent(summary.aiConversationCompletionRate),
    ],
    [
      "Pronunciation completion",
      percent(summary.pronunciationCompletionRate),
    ],
    [
      "Paywall conversion",
      percent(summary.paywallConversionRate),
    ],
    [
      "Offline sync success",
      percent(summary.offlineSyncSuccessRate),
    ],
  ];

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{
          padding: 24,
          gap: 14,
        }}
      >
        <Text style={{ fontSize: 32, fontWeight: "700" }}>
          Product Health
        </Text>
        <Text>Rolling 30-day summary</Text>

        {metrics.map(([label, value]) => (
          <View
            key={String(label)}
            style={{
              borderWidth: 1,
              borderRadius: 14,
              padding: 16,
              gap: 6,
            }}
          >
            <Text>{label}</Text>
            <Text
              style={{
                fontSize: 26,
                fontWeight: "700",
              }}
            >
              {String(value)}
            </Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "react-native";
import {
  BusinessKpiSnapshot,
} from "../../src/domain/admin";
import {
  getLatestKpiSnapshot,
} from "../../src/admin/adminRepository";

function percentage(value: number) {
  return `${(value * 100).toFixed(1)}%`;
}

function money(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

export default function AdminKpiScreen() {
  const [snapshot, setSnapshot] =
    useState<BusinessKpiSnapshot | null>(null);

  useEffect(() => {
    getLatestKpiSnapshot().then(setSnapshot);
  }, []);

  if (!snapshot) {
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <Text style={{ padding: 24 }}>
          No KPI snapshot is available.
        </Text>
      </SafeAreaView>
    );
  }

  const metrics = [
    ["DAU", snapshot.dau.toLocaleString("en-US")],
    ["MAU", snapshot.mau.toLocaleString("en-US")],
    [
      "Free-to-paid",
      percentage(
        snapshot.freeToPaidConversionRate
      ),
    ],
    [
      "MRR",
      money(snapshot.monthlyRecurringRevenue),
    ],
    [
      "Day-7 retention",
      percentage(snapshot.day7RetentionRate),
    ],
    [
      "Day-30 retention",
      percentage(snapshot.day30RetentionRate),
    ],
    [
      "Paid churn",
      percentage(snapshot.paidMonthlyChurnRate),
    ],
    [
      "Mission completion",
      percentage(snapshot.missionCompletionRate),
    ],
    [
      "Crash-free sessions",
      percentage(snapshot.crashFreeSessionRate),
    ],
    [
      "AI cost",
      money(snapshot.aiCostUsd),
    ],
    [
      "Speech cost",
      money(snapshot.speechCostUsd),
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
        <Text
          accessibilityRole="header"
          style={{ fontSize: 30, fontWeight: "700" }}
        >
          Business KPIs
        </Text>

        <Text>Snapshot: {snapshot.date}</Text>

        {metrics.map(([label, value]) => (
          <View
            key={label}
            style={{
              borderWidth: 1,
              borderRadius: 14,
              padding: 16,
            }}
          >
            <Text>{label}</Text>
            <Text
              style={{
                fontSize: 24,
                fontWeight: "700",
              }}
            >
              {value}
            </Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

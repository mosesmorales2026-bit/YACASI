import React from "react";
import {
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "react-native";

const summary = {
  version: "1.0.0-beta.1",
  decision: "NO-GO",
  automatedFoundationPassed: true,
  externalBetaReady: false,
  reasons: [
    "Production integrations are incomplete.",
    "Physical-device QA has not been completed.",
    "Store screenshots and graphics are not ready.",
    "Privacy and support URLs are not deployed.",
    "Load testing has not been executed.",
  ],
};

export default function ReleaseReadinessScreen() {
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
          style={{
            fontSize: 30,
            fontWeight: "700",
          }}
        >
          Beta Release Readiness
        </Text>

        <View
          style={{
            borderWidth: 1,
            borderRadius: 14,
            padding: 16,
            gap: 4,
          }}
        >
          <Text>{summary.version}</Text>
          <Text
            style={{
              fontSize: 26,
              fontWeight: "700",
            }}
          >
            {summary.decision}
          </Text>
          <Text>
            Automated foundation:{" "}
            {summary.automatedFoundationPassed
              ? "passed"
              : "failed"}
          </Text>
          <Text>
            External beta ready:{" "}
            {summary.externalBetaReady
              ? "yes"
              : "no"}
          </Text>
        </View>

        {summary.reasons.map((reason) => (
          <View
            key={reason}
            style={{
              borderWidth: 1,
              borderRadius: 12,
              padding: 14,
            }}
          >
            <Text>{reason}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

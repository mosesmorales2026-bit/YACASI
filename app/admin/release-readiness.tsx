import React, { useMemo } from "react";
import {
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "react-native";
import { loadRuntimeEnvironment } from "../../src/config/environment";
import { evaluateReleaseReadiness } from "../../src/services/release/releaseReadiness";

export default function ReleaseReadinessScreen() {
  const report = useMemo(() => {
    const environment = loadRuntimeEnvironment();

    return evaluateReleaseReadiness({
      environment,
      migrationsApplied: false,
      termsUrlConfigured: false,
      privacyUrlConfigured: false,
      supportUrlConfigured: false,
      accountDeletionOperational: false,
      subscriptionProductsConfigured: false,
      speechProviderOperational:
        environment.speechProvider === "production",
      pushCredentialsConfigured: false,
      crashReportingOperational:
        environment.crashReportingEnabled,
      accessibilityReviewComplete: false,
      localizationReviewComplete: false,
      iosMetadataComplete: false,
      androidMetadataComplete: false,
    });
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{
          padding: 24,
          gap: 14,
        }}
      >
        <Text style={{ fontSize: 32, fontWeight: "700" }}>
          Release Readiness
        </Text>

        <Text>
          Environment: {report.environment}
        </Text>
        <Text>Version: {report.version}</Text>
        <Text>
          Status: {report.ready ? "Ready" : "Blocked"}
        </Text>
        <Text>
          Failed required gates:{" "}
          {report.failedRequiredGateCount}
        </Text>

        {report.gates.map((gate) => (
          <View
            key={gate.id}
            style={{
              borderWidth: 1,
              borderRadius: 14,
              padding: 16,
              gap: 6,
            }}
          >
            <Text style={{ fontWeight: "700" }}>
              {gate.passed ? "PASS" : "BLOCKED"} —{" "}
              {gate.title}
            </Text>
            <Text>
              {gate.required ? "Required" : "Optional"}
            </Text>
            {gate.details ? (
              <Text>{gate.details}</Text>
            ) : null}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

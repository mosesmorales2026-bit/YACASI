import React from "react";
import {
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "react-native";

const checks = [
  {
    name: "Core learning",
    status: "available",
  },
  {
    name: "Progress sync",
    status: "pending production test",
  },
  {
    name: "AI tutor",
    status: "pending production test",
  },
  {
    name: "Speech feedback",
    status: "pending production test",
  },
  {
    name: "Subscriptions",
    status: "pending sandbox test",
  },
];

export default function ReliabilityStatusScreen() {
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
          Service Status
        </Text>

        <Text>
          This internal view shows release-readiness
          status. It does not represent live production
          monitoring until observability is deployed.
        </Text>

        {checks.map((check) => (
          <View
            key={check.name}
            style={{
              borderWidth: 1,
              borderRadius: 14,
              padding: 16,
              gap: 4,
            }}
          >
            <Text
              style={{
                fontWeight: "700",
              }}
            >
              {check.name}
            </Text>
            <Text>{check.status}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

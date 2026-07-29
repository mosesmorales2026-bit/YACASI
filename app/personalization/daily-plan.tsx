import React from "react";
import {
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "react-native";

const preview = [
  {
    title: "Vocabulary review",
    reason:
      "Three words are due for spaced review.",
    minutes: 4,
  },
  {
    title: "Pronunciation practice",
    reason:
      "Focus on a recurring sound contrast.",
    minutes: 6,
  },
  {
    title: "Practical mission",
    reason:
      "Continue the current real-life learning path.",
    minutes: 8,
  },
];

export default function DailyPlanScreen() {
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
          Today’s Practice
        </Text>

        <Text>
          This plan balances due reviews, current
          weaknesses, and the next useful mission.
        </Text>

        {preview.map((item) => (
          <View
            key={item.title}
            style={{
              borderWidth: 1,
              borderRadius: 14,
              padding: 16,
              gap: 4,
            }}
          >
            <Text
              style={{
                fontSize: 19,
                fontWeight: "700",
              }}
            >
              {item.title}
            </Text>
            <Text>{item.reason}</Text>
            <Text>{item.minutes} minutes</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

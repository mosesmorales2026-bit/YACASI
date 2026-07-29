import React from "react";
import {
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "react-native";

const preview = {
  level: 6,
  totalXp: 780,
  currentLevelXp: 110,
  nextLevelXp: 250,
  currentStreak: 9,
  longestStreak: 18,
  freezeBalance: 1,
};

export default function ProgressScreen() {
  const levelPercent = Math.round(
    (preview.currentLevelXp /
      preview.nextLevelXp) *
      100
  );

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
          Progress
        </Text>

        <View
          style={{
            borderWidth: 1,
            borderRadius: 14,
            padding: 16,
            gap: 4,
          }}
        >
          <Text>Level {preview.level}</Text>
          <Text>
            {preview.totalXp} total XP
          </Text>
          <Text>
            {levelPercent}% to the next level
          </Text>
        </View>

        <View
          style={{
            borderWidth: 1,
            borderRadius: 14,
            padding: 16,
            gap: 4,
          }}
        >
          <Text>
            Current streak:{" "}
            {preview.currentStreak} days
          </Text>
          <Text>
            Longest streak:{" "}
            {preview.longestStreak} days
          </Text>
          <Text>
            Streak freezes:{" "}
            {preview.freezeBalance}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

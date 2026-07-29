import React from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "react-native";

const challenges = [
  {
    id: "weekly-practice",
    title: "Practice 60 minutes",
    description:
      "Complete 60 focused practice minutes this week.",
    progress: 35,
    target: 60,
  },
  {
    id: "speak-five",
    title: "Speak five times",
    description:
      "Complete five conversation or pronunciation sessions.",
    progress: 2,
    target: 5,
  },
];

export default function ChallengesScreen() {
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
          Challenges
        </Text>

        <Text>
          Challenges are optional and should support
          learning—not pressure or shame.
        </Text>

        {challenges.map((challenge) => (
          <View
            key={challenge.id}
            style={{
              borderWidth: 1,
              borderRadius: 14,
              padding: 16,
              gap: 6,
            }}
          >
            <Text
              style={{
                fontSize: 19,
                fontWeight: "700",
              }}
            >
              {challenge.title}
            </Text>
            <Text>{challenge.description}</Text>
            <Text>
              {challenge.progress} of{" "}
              {challenge.target}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Join ${challenge.title}`}
              style={{
                minHeight: 44,
                borderWidth: 1,
                borderRadius: 12,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text>Join challenge</Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

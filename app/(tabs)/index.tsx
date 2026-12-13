import React, { useCallback } from "react";
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "react-native";
import { router, useFocusEffect } from "expo-router";
import { useDashboard } from "../../src/hooks/useDashboard";
import { useAuth } from "../../src/providers/AuthProvider";

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <View style={{ flex: 1, minWidth: 140, borderWidth: 1, borderRadius: 16, padding: 16, gap: 6 }}>
      <Text style={{ fontSize: 13 }}>{label}</Text>
      <Text style={{ fontSize: 28, fontWeight: "700" }}>{value}</Text>
    </View>
  );
}

export default function DashboardScreen() {
  const { data, isLoading, error, refresh } = useDashboard();
  const { learner } = useAuth();
  const play = learner?.nativeLanguage === "es" ? "Explorar el mundo" : "Explore the world";

  useFocusEffect(
    useCallback(() => {
      void refresh();
    }, [refresh])
  );

  if (isLoading) {
    return (
      <SafeAreaView style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator />
      </SafeAreaView>
    );
  }

  if (!data || error) {
    return (
      <SafeAreaView style={{ flex: 1, padding: 24, justifyContent: "center", gap: 16 }}>
        <Text accessibilityRole="alert">{error ?? "Dashboard data is unavailable."}</Text>
        <Pressable onPress={refresh} style={{ borderWidth: 1, borderRadius: 12, padding: 14 }}>
          <Text>Try again</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 20 }}>
        <View style={{ gap: 6 }}>
          <Text style={{ fontSize: 14 }}>Welcome back,</Text>
          <Text style={{ fontSize: 32, fontWeight: "700" }}>{data.displayName}</Text>
        </View>
        <Pressable accessibilityRole="button" onPress={() => router.push("/world")}
          style={{ backgroundColor: "#F4C38B", borderRadius: 12, padding: 15, alignItems: "center" }}>
          <Text style={{ color: "#262F28", fontWeight: "800" }}>{play}</Text>
        </Pressable>

        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
          <StatCard label="Total XP" value={data.totalXp} />
          <StatCard label="Current streak" value={`${data.currentStreak} days`} />
          <StatCard label="Missions complete" value={`${data.completedMissions}/70`} />
          <StatCard label="Average score" value={`${data.averageScore}%`} />
        </View>

        <View style={{ borderWidth: 1, borderRadius: 16, padding: 18, gap: 12 }}>
          <Text style={{ fontSize: 20, fontWeight: "700" }}>Your progress</Text>
          <Text>{data.completionPercent}% of the core curriculum complete</Text>
          <Text>Longest streak: {data.longestStreak} days</Text>
          <Text>Current mission: {String(data.currentMissionSequence).padStart(3, "0")}</Text>
          <Pressable
            onPress={() => router.push("/missions")}
            style={{ borderWidth: 1, borderRadius: 12, padding: 14, alignItems: "center" }}
          >
            <Text>Continue learning</Text>
          </Pressable>
        </View>

        <View style={{ gap: 12 }}>
          <Text style={{ fontSize: 20, fontWeight: "700" }}>Recent achievements</Text>
          {data.recentAchievements.length ? (
            data.recentAchievements.map((achievement) => (
              <View key={achievement.id} style={{ borderWidth: 1, borderRadius: 14, padding: 14 }}>
                <Text style={{ fontWeight: "700" }}>{achievement.title}</Text>
                <Text>{new Date(achievement.unlockedAt).toLocaleDateString()}</Text>
              </View>
            ))
          ) : (
            <Text>Complete your first mission to unlock an achievement.</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

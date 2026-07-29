import React from "react";
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useOfflineManager } from "../../src/hooks/useOfflineManager";

export default function OfflineSettingsScreen() {
  const {
    status,
    cachedMissions,
    isLoading,
    refresh,
    removeMission,
    clearAll,
  } = useOfflineManager();

  if (isLoading && !status) {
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

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{
          padding: 24,
          gap: 16,
        }}
      >
        <Text style={{ fontSize: 32, fontWeight: "700" }}>
          Offline Learning
        </Text>

        <View
          style={{
            borderWidth: 1,
            borderRadius: 14,
            padding: 16,
            gap: 6,
          }}
        >
          <Text>
            Network: {status?.isOnline ? "Online" : "Offline"}
          </Text>
          <Text>
            Downloaded missions:{" "}
            {status?.cachedMissionCount ?? 0}
          </Text>
          <Text>
            Pending sync:{" "}
            {status?.pendingSyncCount ?? 0}
          </Text>
          <Text>
            Failed or conflicted:{" "}
            {status?.failedSyncCount ?? 0}
          </Text>
          <Text>
            Last sync:{" "}
            {status?.lastSuccessfulSyncAt ?? "Not yet"}
          </Text>
        </View>

        <Pressable
          onPress={refresh}
          style={{
            borderWidth: 1,
            borderRadius: 12,
            padding: 14,
          }}
        >
          <Text style={{ textAlign: "center" }}>
            Refresh status
          </Text>
        </Pressable>

        {cachedMissions.map((mission) => (
          <View
            key={mission.missionId}
            style={{
              borderWidth: 1,
              borderRadius: 14,
              padding: 16,
              gap: 8,
            }}
          >
            <Text style={{ fontWeight: "700" }}>
              Mission{" "}
              {String(mission.sequence).padStart(3, "0")}
            </Text>
            <Text>Version: {mission.version}</Text>
            <Text>
              Downloaded: {mission.downloadedAt}
            </Text>
            <Pressable
              onPress={() =>
                removeMission(mission.missionId)
              }
              style={{
                borderWidth: 1,
                borderRadius: 10,
                padding: 10,
              }}
            >
              <Text style={{ textAlign: "center" }}>
                Remove download
              </Text>
            </Pressable>
          </View>
        ))}

        {cachedMissions.length ? (
          <Pressable
            onPress={clearAll}
            style={{
              borderWidth: 1,
              borderRadius: 12,
              padding: 14,
            }}
          >
            <Text style={{ textAlign: "center" }}>
              Remove all downloads
            </Text>
          </Pressable>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

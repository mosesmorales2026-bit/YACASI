import React from "react";
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  Switch,
  Text,
  View,
} from "react-native";
import { useNotificationPreferences } from "../../src/hooks/useNotificationPreferences";

export default function NotificationSettingsScreen() {
  const {
    preferences,
    isLoading,
    error,
    save,
  } = useNotificationPreferences();

  if (isLoading && !preferences) {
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

  if (!preferences) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          padding: 24,
          justifyContent: "center",
        }}
      >
        <Text accessibilityRole="alert">
          {error ?? "Notification settings are unavailable."}
        </Text>
      </SafeAreaView>
    );
  }

  const currentPreferences = preferences;

  async function update(
    patch: Partial<Omit<typeof currentPreferences, "learnerId">>
  ) {
    await save({
      ...currentPreferences,
      ...patch,
    });
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{
          padding: 24,
          gap: 18,
        }}
      >
        <Text style={{ fontSize: 32, fontWeight: "700" }}>
          Notifications
        </Text>

        <SettingRow
          label="Enable notifications"
          value={preferences.enabled}
          onChange={(value) =>
            update({ enabled: value })
          }
        />

        <SettingRow
          label="Daily practice reminder"
          value={preferences.dailyPracticeEnabled}
          onChange={(value) =>
            update({ dailyPracticeEnabled: value })
          }
        />

        <SettingRow
          label="Streak protection reminder"
          value={preferences.streakRiskEnabled}
          onChange={(value) =>
            update({ streakRiskEnabled: value })
          }
        />

        <SettingRow
          label="Vocabulary review reminders"
          value={preferences.reviewDueEnabled}
          onChange={(value) =>
            update({ reviewDueEnabled: value })
          }
        />

        <SettingRow
          label="Weekly progress summary"
          value={preferences.weeklyProgressEnabled}
          onChange={(value) =>
            update({ weeklyProgressEnabled: value })
          }
        />

        <View
          style={{
            borderWidth: 1,
            borderRadius: 14,
            padding: 16,
            gap: 8,
          }}
        >
          <Text style={{ fontWeight: "700" }}>
            Daily reminder time
          </Text>
          <Text>
            {String(preferences.dailyPracticeHour).padStart(2, "0")}:
            {String(preferences.dailyPracticeMinute).padStart(2, "0")}
          </Text>

          <View
            style={{
              flexDirection: "row",
              gap: 10,
            }}
          >
            <Pressable
              onPress={() =>
                update({
                  dailyPracticeHour:
                    Math.max(
                      0,
                      preferences.dailyPracticeHour - 1
                    ),
                })
              }
              style={{
                borderWidth: 1,
                borderRadius: 10,
                padding: 12,
              }}
            >
              <Text>Earlier</Text>
            </Pressable>

            <Pressable
              onPress={() =>
                update({
                  dailyPracticeHour:
                    Math.min(
                      23,
                      preferences.dailyPracticeHour + 1
                    ),
                })
              }
              style={{
                borderWidth: 1,
                borderRadius: 10,
                padding: 12,
              }}
            >
              <Text>Later</Text>
            </Pressable>
          </View>
        </View>

        <SettingRow
          label="Quiet hours"
          value={preferences.quietHours.enabled}
          onChange={(value) =>
            save({
              ...preferences,
              quietHours: {
                ...preferences.quietHours,
                enabled: value,
              },
            })
          }
        />

        <Text>
          Quiet hours: {preferences.quietHours.startHour}:00–
          {preferences.quietHours.endHour}:00
        </Text>

        {error ? (
          <Text accessibilityRole="alert">{error}</Text>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

function SettingRow(props: {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <View
      style={{
        borderWidth: 1,
        borderRadius: 14,
        padding: 16,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Text style={{ flex: 1 }}>{props.label}</Text>
      <Switch
        value={props.value}
        onValueChange={props.onChange}
      />
    </View>
  );
}

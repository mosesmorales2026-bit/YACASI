import React, { useEffect, useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  Switch,
  Text,
  View,
} from "react-native";
import {
  defaultMemoryControls,
  MemoryControlPreferences,
} from "../../src/personalization/memoryControls";

export default function MemorySettingsScreen() {
  const [controls, setControls] =
    useState<MemoryControlPreferences>(
      defaultMemoryControls
    );

  useEffect(() => {
    // Replace with persisted learner settings.
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{
          padding: 24,
          gap: 18,
        }}
      >
        <Text
          accessibilityRole="header"
          style={{
            fontSize: 30,
            fontWeight: "700",
          }}
        >
          Tutor Memory
        </Text>

        <Text>
          Control what YACASI remembers to personalize
          future practice. Restricted personal information
          is never stored as tutor memory.
        </Text>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text>Use long-term tutor memory</Text>
          <Switch
            accessibilityLabel="Use long-term tutor memory"
            value={controls.memoryEnabled}
            onValueChange={(memoryEnabled) =>
              setControls({
                ...controls,
                memoryEnabled,
              })
            }
          />
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text>Save conversation summaries</Text>
          <Switch
            accessibilityLabel="Save conversation summaries"
            value={controls.allowConversationSummaries}
            onValueChange={(
              allowConversationSummaries
            ) =>
              setControls({
                ...controls,
                allowConversationSummaries,
              })
            }
          />
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text>Track learning weaknesses</Text>
          <Switch
            accessibilityLabel="Track learning weaknesses"
            value={controls.allowWeaknessTracking}
            onValueChange={(
              allowWeaknessTracking
            ) =>
              setControls({
                ...controls,
                allowWeaknessTracking,
              })
            }
          />
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Export tutor memory"
          style={{
            minHeight: 44,
            borderWidth: 1,
            borderRadius: 12,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text>Export my tutor memory</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Delete tutor memory"
          style={{
            minHeight: 44,
            borderWidth: 1,
            borderRadius: 12,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text>Delete all tutor memory</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

import React from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  Switch,
  Text,
  View,
} from "react-native";

export default function AccountabilityScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{
          padding: 24,
          gap: 16,
        }}
      >
        <Text
          accessibilityRole="header"
          style={{
            fontSize: 30,
            fontWeight: "700",
          }}
        >
          Accountability
        </Text>

        <Text>
          Create or join an invite-only group using
          aliases. Email addresses and private learning
          details are never shown to other members.
        </Text>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text>Share my current streak</Text>
          <Switch
            accessibilityLabel="Share my current streak"
            value={false}
            onValueChange={() => {}}
          />
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text>Share weekly progress</Text>
          <Switch
            accessibilityLabel="Share weekly progress"
            value={false}
            onValueChange={() => {}}
          />
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Create accountability group"
          style={{
            minHeight: 44,
            borderWidth: 1,
            borderRadius: 12,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text>Create invite-only group</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

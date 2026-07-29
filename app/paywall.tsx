import React from "react";
import { Pressable, SafeAreaView, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { AccessDecision } from "../src/domain/subscription";
import { paywallDescription, paywallTitle } from "../src/services/subscription/paywallCopy";

export default function PaywallScreen() {
  const params = useLocalSearchParams<{ reason?: AccessDecision["reason"] }>();
  const decision: AccessDecision = {
    allowed: false,
    reason: params.reason ?? "entitlement_required",
    upgradeRecommended: true,
  };

  return (
    <SafeAreaView style={{ flex: 1, padding: 24, justifyContent: "center" }}>
      <View style={{ borderWidth: 1, borderRadius: 20, padding: 24, gap: 16 }}>
        <Text style={{ fontSize: 28, fontWeight: "700" }}>
          {paywallTitle(decision)}
        </Text>
        <Text>{paywallDescription(decision)}</Text>

        <Pressable
          onPress={() => router.replace("/upgrade")}
          style={{ borderWidth: 1, borderRadius: 12, padding: 14 }}
        >
          <Text style={{ textAlign: "center" }}>View YACASI Pro</Text>
        </Pressable>

        <Pressable onPress={() => router.back()}>
          <Text style={{ textAlign: "center" }}>Not now</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

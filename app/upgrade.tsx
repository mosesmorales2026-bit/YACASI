import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "react-native";
import { router } from "expo-router";
import { subscriptionPlans } from "../src/config/subscriptionPlans";
import { useAuth } from "../src/providers/AuthProvider";
import { BillingInterval } from "../src/services/subscription/billingProvider";
import { mockBillingProvider } from "../src/services/subscription/mockBillingProvider";

export default function UpgradeScreen() {
  const { learner, refreshLearner } = useAuth();
  const [interval, setInterval] = useState<BillingInterval>("annual");
  const [submitting, setSubmitting] = useState(false);

  const pro = subscriptionPlans.find((plan) => plan.id === "pro");
  if (!pro) return null;

  async function purchase() {
    if (!learner) return;
    setSubmitting(true);

    try {
      const result = await mockBillingProvider.purchase(
        learner.id,
        "pro",
        interval
      );

      if (result.success) {
        await refreshLearner();
        Alert.alert("Welcome to YACASI Pro", "Your premium features are now unlocked.");
        router.back();
      }
    } catch {
      Alert.alert("Purchase unavailable", "Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const price =
    interval === "annual"
      ? `$${pro.annualPriceUsd.toFixed(2)} per year`
      : `$${pro.monthlyPriceUsd.toFixed(2)} per month`;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 24, gap: 20 }}>
        <View style={{ gap: 8 }}>
          <Text style={{ fontSize: 34, fontWeight: "700" }}>Upgrade to YACASI Pro</Text>
          <Text>Practice without daily limits and unlock advanced coaching.</Text>
        </View>

        <View style={{ flexDirection: "row", gap: 12 }}>
          <Pressable
            onPress={() => setInterval("monthly")}
            style={{ flex: 1, borderWidth: 1, borderRadius: 12, padding: 14 }}
          >
            <Text style={{ textAlign: "center" }}>Monthly</Text>
          </Pressable>
          <Pressable
            onPress={() => setInterval("annual")}
            style={{ flex: 1, borderWidth: 1, borderRadius: 12, padding: 14 }}
          >
            <Text style={{ textAlign: "center" }}>Annual</Text>
          </Pressable>
        </View>

        <View style={{ borderWidth: 1, borderRadius: 18, padding: 20, gap: 14 }}>
          <Text style={{ fontSize: 24, fontWeight: "700" }}>{pro.name}</Text>
          <Text style={{ fontSize: 20 }}>{price}</Text>
          {pro.features.map((feature) => (
            <Text key={feature}>✓ {feature}</Text>
          ))}
        </View>

        <Pressable
          disabled={submitting}
          onPress={purchase}
          style={{ borderWidth: 1, borderRadius: 14, padding: 16, alignItems: "center" }}
        >
          {submitting ? <ActivityIndicator /> : <Text>Start YACASI Pro</Text>}
        </Pressable>

        <Text style={{ fontSize: 12 }}>
          This Alpha package uses a mock billing provider. Replace it with RevenueCat,
          Stripe, or the selected production billing provider before public release.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

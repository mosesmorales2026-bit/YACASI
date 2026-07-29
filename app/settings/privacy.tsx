import React from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  Switch,
  Text,
  View,
} from "react-native";
import { useAnalyticsConsent } from "../../src/hooks/useAnalyticsConsent";

export default function PrivacySettingsScreen() {
  const {
    consent,
    isLoading,
    save,
  } = useAnalyticsConsent();

  if (isLoading && !consent) {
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

  if (!consent) return null;

  const currentConsent = consent;

  async function update(
    patch: Partial<Omit<typeof currentConsent, "learnerId">>
  ) {
    await save({
      ...currentConsent,
      ...patch,
    });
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
          Privacy and Analytics
        </Text>

        <Text>
          Choose which data YACASI can use to improve
          learning and product reliability.
        </Text>

        <ConsentRow
          label="Product analytics"
          description="Helps identify crashes, drop-off points, and feature usage."
          value={consent.productAnalyticsEnabled}
          onChange={(value) =>
            update({
              productAnalyticsEnabled: value,
            })
          }
        />

        <ConsentRow
          label="Learning analytics"
          description="Measures mission completion, practice consistency, and learning outcomes."
          value={consent.learningAnalyticsEnabled}
          onChange={(value) =>
            update({
              learningAnalyticsEnabled: value,
            })
          }
        />

        <ConsentRow
          label="Personalization"
          description="Uses learning history to improve recommendations."
          value={consent.personalizationEnabled}
          onChange={(value) =>
            update({
              personalizationEnabled: value,
            })
          }
        />
      </ScrollView>
    </SafeAreaView>
  );
}

function ConsentRow(props: {
  label: string;
  description: string;
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <View
      style={{
        borderWidth: 1,
        borderRadius: 14,
        padding: 16,
        gap: 8,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <Text
          style={{
            fontWeight: "700",
            flex: 1,
          }}
        >
          {props.label}
        </Text>
        <Switch
          value={props.value}
          onValueChange={props.onChange}
        />
      </View>
      <Text>{props.description}</Text>
    </View>
  );
}

import React from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  Switch,
  View,
} from "react-native";
import { AccessibleButton } from "../../src/components/ui/AccessibleButton";
import { AccessibleText } from "../../src/components/ui/AccessibleText";
import { designTokens } from "../../src/design/tokens";
import { useAccessibility } from "../../src/providers/AccessibilityProvider";

export default function AccessibilitySettingsScreen() {
  const {
    preferences,
    updatePreferences,
  } = useAccessibility();

  if (!preferences) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ActivityIndicator
          accessibilityLabel="Loading accessibility settings"
        />
      </SafeAreaView>
    );
  }

  const currentPreferences = preferences;

  async function update(
    patch: Partial<Omit<typeof currentPreferences, "learnerId">>
  ) {
    await updatePreferences({
      ...currentPreferences,
      ...patch,
    });
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{
          padding: designTokens.spacing.xl,
          gap: designTokens.spacing.lg,
        }}
      >
        <AccessibleText
          size="display"
          weight="700"
          accessibilityRole="header"
        >
          Accessibility
        </AccessibleText>

        <View
          style={{
            borderWidth: 1,
            borderColor: designTokens.colors.border,
            borderRadius: designTokens.radius.lg,
            padding: designTokens.spacing.lg,
            gap: designTokens.spacing.md,
          }}
        >
          <AccessibleText weight="700">
            Text size: {Math.round(preferences.textScale * 100)}%
          </AccessibleText>

          <AccessibleButton
            label="Increase text size"
            hint="Raises text size by ten percent"
            variant="secondary"
            onPress={() =>
              update({
                textScale: Math.min(
                  1.6,
                  preferences.textScale + 0.1
                ),
              })
            }
          />

          <AccessibleButton
            label="Decrease text size"
            hint="Lowers text size by ten percent"
            variant="secondary"
            onPress={() =>
              update({
                textScale: Math.max(
                  0.9,
                  preferences.textScale - 0.1
                ),
              })
            }
          />
        </View>

        <PreferenceToggle
          label="Reduce motion"
          value={preferences.reduceMotion}
          onChange={(value) =>
            update({ reduceMotion: value })
          }
        />

        <PreferenceToggle
          label="High contrast"
          value={preferences.highContrast}
          onChange={(value) =>
            update({ highContrast: value })
          }
        />

        <PreferenceToggle
          label="Screen reader hints"
          value={preferences.screenReaderHints}
          onChange={(value) =>
            update({ screenReaderHints: value })
          }
        />

        <AccessibleText weight="700">
          Preferred language
        </AccessibleText>

        <View
          style={{
            flexDirection: "row",
            gap: designTokens.spacing.md,
          }}
        >
          <View style={{ flex: 1 }}>
            <AccessibleButton
              label="English"
              variant={
                preferences.preferredLocale === "en"
                  ? "primary"
                  : "secondary"
              }
              onPress={() =>
                update({ preferredLocale: "en" })
              }
            />
          </View>
          <View style={{ flex: 1 }}>
            <AccessibleButton
              label="Español"
              variant={
                preferences.preferredLocale === "es"
                  ? "primary"
                  : "secondary"
              }
              onPress={() =>
                update({ preferredLocale: "es" })
              }
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function PreferenceToggle(props: {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <View
      accessible
      accessibilityRole="switch"
      accessibilityLabel={props.label}
      accessibilityState={{
        checked: props.value,
      }}
      style={{
        minHeight: designTokens.touchTarget.minimum,
        borderWidth: 1,
        borderColor: designTokens.colors.border,
        borderRadius: designTokens.radius.md,
        padding: designTokens.spacing.lg,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: designTokens.spacing.md,
      }}
    >
      <AccessibleText style={{ flex: 1 }}>
        {props.label}
      </AccessibleText>
      <Switch
        value={props.value}
        onValueChange={props.onChange}
      />
    </View>
  );
}

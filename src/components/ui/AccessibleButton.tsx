import React from "react";
import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  ViewStyle,
} from "react-native";
import { designTokens } from "../../design/tokens";
import { AccessibleText } from "./AccessibleText";

export function AccessibleButton(
  props: PressableProps & {
    label: string;
    hint?: string;
    loading?: boolean;
    variant?: "primary" | "secondary" | "danger";
  }
) {
  const {
    label,
    hint,
    loading,
    variant = "primary",
    disabled,
    style,
    ...rest
  } = props;

  const background =
    variant === "primary"
      ? designTokens.colors.primary
      : variant === "danger"
        ? designTokens.colors.danger
        : designTokens.colors.surface;

  const foreground =
    variant === "secondary"
      ? designTokens.colors.textPrimary
      : designTokens.colors.primaryText;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={hint}
      accessibilityState={{
        disabled: Boolean(disabled),
        busy: Boolean(loading),
      }}
      disabled={disabled || loading}
      {...rest}
      style={({ pressed }) => [
        {
          minHeight: designTokens.touchTarget.minimum,
          borderRadius: designTokens.radius.md,
          paddingHorizontal: designTokens.spacing.lg,
          paddingVertical: designTokens.spacing.md,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: disabled
            ? designTokens.colors.disabled
            : background,
          borderWidth: variant === "secondary" ? 1 : 0,
          borderColor: designTokens.colors.border,
          opacity: pressed ? 0.8 : 1,
        } as ViewStyle,
        typeof style === "function"
          ? style({ pressed })
          : style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          accessibilityLabel={`${label}, loading`}
        />
      ) : (
        <AccessibleText
          weight="700"
          style={{
            color: disabled
              ? designTokens.colors.disabledText
              : foreground,
          }}
        >
          {label}
        </AccessibleText>
      )}
    </Pressable>
  );
}

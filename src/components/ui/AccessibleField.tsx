import React from "react";
import {
  TextInput,
  TextInputProps,
  View,
} from "react-native";
import { designTokens } from "../../design/tokens";
import { AccessibleText } from "./AccessibleText";

export function AccessibleField(
  props: TextInputProps & {
    label: string;
    error?: string;
    hint?: string;
  }
) {
  const {
    label,
    error,
    hint,
    style,
    ...rest
  } = props;

  return (
    <View style={{ gap: designTokens.spacing.sm }}>
      <AccessibleText weight="700">
        {label}
      </AccessibleText>

      <TextInput
        accessibilityLabel={label}
        accessibilityHint={hint}
        accessibilityState={{
          invalid: Boolean(error),
        }}
        allowFontScaling
        {...rest}
        style={[
          {
            minHeight: designTokens.touchTarget.minimum,
            borderWidth: 1,
            borderColor: error
              ? designTokens.colors.danger
              : designTokens.colors.border,
            borderRadius: designTokens.radius.md,
            padding: designTokens.spacing.md,
            color: designTokens.colors.textPrimary,
            backgroundColor:
              designTokens.colors.background,
          },
          style,
        ]}
      />

      {error ? (
        <AccessibleText
          accessibilityRole="alert"
          style={{
            color: designTokens.colors.danger,
          }}
        >
          {error}
        </AccessibleText>
      ) : null}
    </View>
  );
}

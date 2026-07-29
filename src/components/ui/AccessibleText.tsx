import React from "react";
import {
  Text,
  TextProps,
  TextStyle,
} from "react-native";
import { designTokens } from "../../design/tokens";
import { useAccessibility } from "../../providers/AccessibilityProvider";

export function AccessibleText(
  props: TextProps & {
    size?: keyof typeof designTokens.typography;
    weight?: TextStyle["fontWeight"];
  }
) {
  const {
    size = "body",
    weight,
    style,
    ...rest
  } = props;
  const { scaledFontSize } = useAccessibility();

  return (
    <Text
      allowFontScaling
      maxFontSizeMultiplier={2}
      {...rest}
      style={[
        {
          color: designTokens.colors.textPrimary,
          fontSize: scaledFontSize(
            designTokens.typography[size]
          ),
          lineHeight: Math.round(
            scaledFontSize(
              designTokens.typography[size]
            ) * 1.35
          ),
          fontWeight: weight,
        },
        style,
      ]}
    />
  );
}

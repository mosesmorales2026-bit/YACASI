import React from "react";
import {
  Pressable,
  SafeAreaView,
  Text,
  View,
} from "react-native";
import { captureCrash } from "../../services/release/crashReporter";

interface State {
  hasError: boolean;
}

export class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  state: State = {
    hasError: false,
  };

  static getDerivedStateFromError(): State {
    return {
      hasError: true,
    };
  }

  componentDidCatch(
    error: Error,
    errorInfo: React.ErrorInfo
  ) {
    captureCrash({
      error,
      context: {
        componentStack:
          errorInfo.componentStack?.slice(0, 6000) ??
          null,
      },
    });
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <SafeAreaView style={{ flex: 1 }}>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            padding: 24,
            gap: 16,
          }}
        >
          <Text
            accessibilityRole="header"
            style={{
              fontSize: 28,
              fontWeight: "700",
            }}
          >
            Something went wrong
          </Text>

          <Text>
            YACASI recorded the error without including
            passwords, payment details, speech recordings,
            or conversation messages.
          </Text>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Try again"
            onPress={() =>
              this.setState({ hasError: false })
            }
            style={{
              minHeight: 44,
              borderWidth: 1,
              borderRadius: 12,
              padding: 14,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text>Try again</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }
}

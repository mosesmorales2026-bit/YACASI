import { router } from "expo-router";
import React, { useState } from "react";
import { ActivityIndicator, Pressable, SafeAreaView, Text, TextInput, View } from "react-native";
import { friendlyAuthError } from "../../src/services/auth/errorMessages";
import { supabaseAuthProvider } from "../../src/services/auth/supabaseAuthProvider";
import { validateEmail } from "../../src/services/auth/validation";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit() {
    if (!validateEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await supabaseAuthProvider.resetPassword(email);
      setSent(true);
    } catch (cause) {
      setError(friendlyAuthError(cause));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, padding: 24, justifyContent: "center", gap: 16 }}>
      <View style={{ gap: 8 }}>
        <Text style={{ fontSize: 32, fontWeight: "700" }}>Reset your password</Text>
        <Text>We'll email you a link to choose a new password.</Text>
      </View>

      {sent ? (
        <Text accessibilityRole="alert">
          If an account exists for that email, a reset link is on its way.
        </Text>
      ) : (
        <>
          <TextInput
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            style={{ borderWidth: 1, borderRadius: 12, padding: 14 }}
          />

          {error ? <Text accessibilityRole="alert">{error}</Text> : null}

          <Pressable
            accessibilityRole="button"
            disabled={submitting}
            onPress={submit}
            style={{ padding: 16, borderRadius: 12, alignItems: "center", borderWidth: 1 }}
          >
            {submitting ? <ActivityIndicator /> : <Text>Send reset link</Text>}
          </Pressable>
        </>
      )}

      <Pressable onPress={() => router.replace("/auth/sign-in")}>
        <Text>Back to sign in</Text>
      </Pressable>
    </SafeAreaView>
  );
}

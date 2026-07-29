import { router } from "expo-router";
import React, { useState } from "react";
import { ActivityIndicator, Pressable, SafeAreaView, Text, TextInput, View } from "react-native";
import { friendlyAuthError } from "../../src/services/auth/errorMessages";
import { supabaseAuthProvider } from "../../src/services/auth/supabaseAuthProvider";
import { validateSignUp } from "../../src/services/auth/validation";

export default function SignUpScreen() {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit() {
    const validation = validateSignUp(email, password, displayName);
    if (!validation.valid) {
      setError(Object.values(validation.errors)[0]);
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await supabaseAuthProvider.signUp(
        { email, password },
        {
          displayName,
          nativeLanguage: "es",
          learningLanguage: "en",
        }
      );
      router.replace("/");
    } catch (cause) {
      setError(friendlyAuthError(cause));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, padding: 24, justifyContent: "center", gap: 16 }}>
      <View style={{ gap: 8 }}>
        <Text style={{ fontSize: 32, fontWeight: "700" }}>Create your account</Text>
        <Text>Your progress will be saved across devices.</Text>
      </View>

      <TextInput
        autoComplete="name"
        placeholder="Name"
        value={displayName}
        onChangeText={setDisplayName}
        style={{ borderWidth: 1, borderRadius: 12, padding: 14 }}
      />
      <TextInput
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, borderRadius: 12, padding: 14 }}
      />
      <TextInput
        autoCapitalize="none"
        autoComplete="new-password"
        secureTextEntry
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, borderRadius: 12, padding: 14 }}
      />

      {error ? <Text accessibilityRole="alert">{error}</Text> : null}

      <Pressable
        accessibilityRole="button"
        disabled={submitting}
        onPress={submit}
        style={{ padding: 16, borderRadius: 12, alignItems: "center", borderWidth: 1 }}
      >
        {submitting ? <ActivityIndicator /> : <Text>Create account</Text>}
      </Pressable>

      <Pressable onPress={() => router.replace("/auth/sign-in")}>
        <Text>Already have an account? Sign in</Text>
      </Pressable>
    </SafeAreaView>
  );
}

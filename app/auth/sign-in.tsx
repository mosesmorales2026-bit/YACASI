import { router } from "expo-router";
import React, { useState } from "react";
import { ActivityIndicator, Pressable, SafeAreaView, Text, TextInput, View } from "react-native";
import { supabaseAuthProvider } from "../../src/services/auth/supabaseAuthProvider";
import { friendlyAuthError } from "../../src/services/auth/errorMessages";
import { validateSignIn } from "../../src/services/auth/validation";

export default function SignInScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit() {
    const validation = validateSignIn(email, password);
    if (!validation.valid) {
      setError(Object.values(validation.errors)[0]);
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await supabaseAuthProvider.signIn({ email, password });
      router.replace("/(tabs)");
    } catch (cause) {
      setError(friendlyAuthError(cause));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, padding: 24, justifyContent: "center", gap: 16 }}>
      <View style={{ gap: 8 }}>
        <Text style={{ fontSize: 32, fontWeight: "700" }}>Welcome back</Text>
        <Text>Continue your YACASI learning journey.</Text>
      </View>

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
        autoComplete="password"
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
        {submitting ? <ActivityIndicator /> : <Text>Sign in</Text>}
      </Pressable>

      <Pressable onPress={() => router.push("/auth/sign-up")}>
        <Text>Create an account</Text>
      </Pressable>

      <Pressable onPress={() => router.push("/auth/forgot-password")}>
        <Text>Forgot password?</Text>
      </Pressable>
    </SafeAreaView>
  );
}

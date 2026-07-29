import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  SafeAreaView,
  Text,
  TextInput,
  View,
} from "react-native";
import { router } from "expo-router";
import { useAiConversation } from "../../src/hooks/useAiConversation";

export default function AiConversationScreen() {
  const {
    session,
    messages,
    corrections,
    isLoading,
    error,
    start,
    send,
    finish,
  } = useAiConversation();
  const [text, setText] = useState("");

  useEffect(() => {
    if (!session && !isLoading && !error) {
      start().catch(() => undefined);
    }
  }, [session, isLoading, error, start]);

  async function submit() {
    const value = text.trim();
    if (!value) return;
    setText("");
    await send(value);
  }

  async function complete() {
    await finish();
  }

  if (!session && isLoading) {
    return (
      <SafeAreaView style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator />
      </SafeAreaView>
    );
  }

  if (!session && error) {
    return (
      <SafeAreaView style={{ flex: 1, padding: 24, justifyContent: "center", gap: 16 }}>
        <Text accessibilityRole="alert">{error}</Text>
        <Pressable
          onPress={() => router.replace({
            pathname: "/paywall",
            params: { reason: error },
          })}
          style={{ borderWidth: 1, borderRadius: 12, padding: 14 }}
        >
          <Text style={{ textAlign: "center" }}>View access options</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  if (session?.status === "completed") {
    return (
      <SafeAreaView style={{ flex: 1, padding: 24, justifyContent: "center", gap: 14 }}>
        <Text style={{ fontSize: 32, fontWeight: "700" }}>Conversation complete</Text>
        <Text>{session.summary}</Text>
        <Text>Score: {session.overallScore}</Text>
        <Text>Corrections reviewed: {corrections.length}</Text>
        <Pressable
          onPress={() => router.replace("/(tabs)")}
          style={{ borderWidth: 1, borderRadius: 12, padding: 16 }}
        >
          <Text style={{ textAlign: "center" }}>Return to dashboard</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 28, fontWeight: "700", marginBottom: 12 }}>
        AI Conversation
      </Text>

      <FlatList
        style={{ flex: 1 }}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              borderWidth: 1,
              borderRadius: 14,
              padding: 14,
              marginBottom: 10,
              alignSelf: item.role === "learner" ? "flex-end" : "flex-start",
              maxWidth: "88%",
            }}
          >
            <Text>{item.content}</Text>
          </View>
        )}
      />

      {corrections.length ? (
        <View style={{ borderWidth: 1, borderRadius: 12, padding: 12, marginBottom: 10 }}>
          <Text style={{ fontWeight: "700" }}>Latest correction</Text>
          <Text>{corrections[corrections.length - 1].correctedText}</Text>
          <Text>{corrections[corrections.length - 1].explanation.en}</Text>
        </View>
      ) : null}

      <View style={{ flexDirection: "row", gap: 8 }}>
        <TextInput
          multiline
          placeholder="Type what you would say"
          value={text}
          onChangeText={setText}
          style={{ flex: 1, borderWidth: 1, borderRadius: 12, padding: 12 }}
        />
        <Pressable
          disabled={isLoading}
          onPress={submit}
          style={{ borderWidth: 1, borderRadius: 12, padding: 14, justifyContent: "center" }}
        >
          <Text>Send</Text>
        </Pressable>
      </View>

      <Pressable
        disabled={isLoading || messages.length < 2}
        onPress={complete}
        style={{ borderWidth: 1, borderRadius: 12, padding: 14, marginTop: 10 }}
      >
        {isLoading ? (
          <ActivityIndicator />
        ) : (
          <Text style={{ textAlign: "center" }}>Finish conversation</Text>
        )}
      </Pressable>
    </SafeAreaView>
  );
}

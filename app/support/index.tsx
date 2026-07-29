import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import Constants from "expo-constants";
import { supportFaq } from "../../src/data/support/faq";
import { SupportTicketType } from "../../src/domain/support";
import { useSupportCenter } from "../../src/hooks/useSupportCenter";

export default function SupportCenterScreen() {
  const {
    tickets,
    isLoading,
    submitTicket,
  } = useSupportCenter();

  const [type, setType] =
    useState<SupportTicketType>("general_question");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [includeDiagnostics, setIncludeDiagnostics] =
    useState(true);
  const [submitted, setSubmitted] = useState(false);

  const appVersion =
    Constants.expoConfig?.version ??
    Constants.nativeAppVersion ??
    "unknown";

  const anonymousId = useMemo(
    () => `support-${Date.now()}`,
    []
  );

  async function submit() {
    if (!subject.trim() || !message.trim()) return;

    await submitTicket({
      anonymousId,
      appVersion,
      type,
      subject,
      message,
      includeDiagnostics,
    });

    setSubject("");
    setMessage("");
    setSubmitted(true);
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{
          padding: 24,
          gap: 18,
        }}
      >
        <Text style={{ fontSize: 32, fontWeight: "700" }}>
          Support Center
        </Text>

        <Text style={{ fontSize: 22, fontWeight: "700" }}>
          Frequently asked questions
        </Text>

        {supportFaq.map((item) => (
          <View
            key={item.id}
            style={{
              borderWidth: 1,
              borderRadius: 14,
              padding: 16,
              gap: 8,
            }}
          >
            <Text style={{ fontWeight: "700" }}>
              {item.question.en}
            </Text>
            <Text>{item.answer.en}</Text>
            <Text style={{ fontWeight: "700" }}>
              {item.question.es}
            </Text>
            <Text>{item.answer.es}</Text>
          </View>
        ))}

        <Text style={{ fontSize: 22, fontWeight: "700" }}>
          Contact support
        </Text>

        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          {(
            [
              "general_question",
              "billing",
              "technical_issue",
              "content_feedback",
              "bug_report",
            ] as SupportTicketType[]
          ).map((option) => (
            <Pressable
              key={option}
              onPress={() => setType(option)}
              style={{
                borderWidth: type === option ? 2 : 1,
                borderRadius: 12,
                padding: 10,
              }}
            >
              <Text>{option.replaceAll("_", " ")}</Text>
            </Pressable>
          ))}
        </View>

        <TextInput
          placeholder="Subject"
          value={subject}
          onChangeText={setSubject}
          style={{
            borderWidth: 1,
            borderRadius: 12,
            padding: 14,
          }}
        />

        <TextInput
          multiline
          placeholder="Describe what happened"
          value={message}
          onChangeText={setMessage}
          style={{
            borderWidth: 1,
            borderRadius: 12,
            padding: 14,
            minHeight: 130,
            textAlignVertical: "top",
          }}
        />

        <View
          style={{
            borderWidth: 1,
            borderRadius: 12,
            padding: 14,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: "700" }}>
              Include diagnostics
            </Text>
            <Text>
              Sends app version, device type, network status,
              and sync counts. It does not include speech or
              conversation text.
            </Text>
          </View>
          <Switch
            value={includeDiagnostics}
            onValueChange={setIncludeDiagnostics}
          />
        </View>

        <Pressable
          disabled={isLoading}
          onPress={submit}
          style={{
            borderWidth: 1,
            borderRadius: 12,
            padding: 15,
          }}
        >
          {isLoading ? (
            <ActivityIndicator />
          ) : (
            <Text style={{ textAlign: "center" }}>
              Submit request
            </Text>
          )}
        </Pressable>

        {submitted ? (
          <Text>
            Your request was submitted successfully.
          </Text>
        ) : null}

        <Text style={{ fontSize: 22, fontWeight: "700" }}>
          Previous requests
        </Text>

        {tickets.map((ticket) => (
          <View
            key={ticket.id}
            style={{
              borderWidth: 1,
              borderRadius: 14,
              padding: 16,
              gap: 6,
            }}
          >
            <Text style={{ fontWeight: "700" }}>
              {ticket.subject}
            </Text>
            <Text>Status: {ticket.status}</Text>
            <Text>{ticket.message}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

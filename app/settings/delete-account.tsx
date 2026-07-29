import React, { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSupportCenter } from "../../src/hooks/useSupportCenter";

export default function DeleteAccountScreen() {
  const {
    deletionRequest,
    isLoading,
    requestDeletion,
    cancelDeletion,
  } = useSupportCenter();

  const [reason, setReason] = useState("");
  const [confirmation, setConfirmation] = useState("");

  const active =
    deletionRequest &&
    !["completed", "canceled", "failed"].includes(
      deletionRequest.status
    );

  async function submit() {
    if (confirmation.trim().toUpperCase() !== "DELETE") {
      return;
    }
    await requestDeletion(reason);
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
          Delete Account
        </Text>

        <View
          style={{
            borderWidth: 1,
            borderRadius: 14,
            padding: 16,
            gap: 8,
          }}
        >
          <Text style={{ fontWeight: "700" }}>
            This request affects:
          </Text>
          <Text>• profile and progress</Text>
          <Text>• vocabulary and practice history</Text>
          <Text>• conversations and speech assessments</Text>
          <Text>• subscriptions linked to YACASI records</Text>
          <Text>
            Store subscriptions may still need to be canceled
            through Apple or Google.
          </Text>
        </View>

        {active ? (
          <View
            style={{
              borderWidth: 1,
              borderRadius: 14,
              padding: 16,
              gap: 10,
            }}
          >
            <Text style={{ fontWeight: "700" }}>
              Deletion status: {deletionRequest.status}
            </Text>
            <Text>
              Requested: {deletionRequest.requestedAt}
            </Text>
            {deletionRequest.scheduledFor ? (
              <Text>
                Scheduled: {deletionRequest.scheduledFor}
              </Text>
            ) : null}

            <Pressable
              onPress={cancelDeletion}
              style={{
                borderWidth: 1,
                borderRadius: 12,
                padding: 14,
              }}
            >
              <Text style={{ textAlign: "center" }}>
                Cancel deletion request
              </Text>
            </Pressable>
          </View>
        ) : (
          <>
            <TextInput
              multiline
              placeholder="Optional reason"
              value={reason}
              onChangeText={setReason}
              style={{
                borderWidth: 1,
                borderRadius: 12,
                minHeight: 100,
                padding: 14,
                textAlignVertical: "top",
              }}
            />

            <Text>
              Type DELETE to confirm your request.
            </Text>

            <TextInput
              value={confirmation}
              onChangeText={setConfirmation}
              autoCapitalize="characters"
              placeholder="DELETE"
              style={{
                borderWidth: 1,
                borderRadius: 12,
                padding: 14,
              }}
            />

            <Pressable
              disabled={
                isLoading ||
                confirmation.trim().toUpperCase() !==
                  "DELETE"
              }
              onPress={submit}
              style={{
                borderWidth: 1,
                borderRadius: 12,
                padding: 14,
                opacity:
                  confirmation.trim().toUpperCase() ===
                  "DELETE"
                    ? 1
                    : 0.5,
              }}
            >
              {isLoading ? (
                <ActivityIndicator />
              ) : (
                <Text style={{ textAlign: "center" }}>
                  Request account deletion
                </Text>
              )}
            </Pressable>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

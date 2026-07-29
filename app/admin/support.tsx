import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "react-native";
import {
  SupportCase,
} from "../../src/domain/admin";
import {
  listSupportCases,
} from "../../src/admin/adminRepository";

export default function SupportConsoleScreen() {
  const [cases, setCases] = useState<SupportCase[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    listSupportCases()
      .then(setCases)
      .catch((reason) =>
        setError(
          reason instanceof Error
            ? reason.message
            : String(reason)
        )
      );
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{
          padding: 24,
          gap: 14,
        }}
      >
        <Text
          accessibilityRole="header"
          style={{ fontSize: 30, fontWeight: "700" }}
        >
          Support Console
        </Text>

        {error ? <Text>{error}</Text> : null}

        {cases.map((supportCase) => (
          <View
            key={supportCase.id}
            style={{
              borderWidth: 1,
              borderRadius: 14,
              padding: 16,
              gap: 5,
            }}
          >
            <Text style={{ fontWeight: "700" }}>
              {supportCase.subject}
            </Text>
            <Text>
              {supportCase.priority.toUpperCase()} ·{" "}
              {supportCase.status}
            </Text>
            <Text>
              Category: {supportCase.category}
            </Text>
            <Text>
              Updated: {supportCase.updatedAt}
            </Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

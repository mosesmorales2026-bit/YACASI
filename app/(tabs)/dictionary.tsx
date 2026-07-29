import React, { useMemo, useState } from "react";
import {
  FlatList,
  SafeAreaView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useAuth } from "../../src/providers/AuthProvider";
import { searchVocabulary } from "../../src/services/vocabulary/dictionaryRepository";

export default function DictionaryScreen() {
  const { learner } = useAuth();
  const [query, setQuery] = useState("");
  const language = learner?.learningLanguage ?? "en";

  const entries = useMemo(
    () => searchVocabulary(query, language),
    [query, language]
  );

  return (
    <SafeAreaView style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 30, fontWeight: "700", marginBottom: 12 }}>
        Dictionary
      </Text>

      <TextInput
        accessibilityLabel="Search vocabulary"
        placeholder="Search words, definitions, or topics"
        value={query}
        onChangeText={setQuery}
        style={{
          borderWidth: 1,
          borderRadius: 12,
          padding: 14,
          marginBottom: 16,
        }}
      />

      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              borderWidth: 1,
              borderRadius: 14,
              padding: 16,
              marginBottom: 12,
              gap: 6,
            }}
          >
            <Text style={{ fontSize: 20, fontWeight: "700" }}>
              {item.term}
            </Text>
            <Text>{item.translation}</Text>
            <Text>{item.definition}</Text>
            <Text style={{ fontStyle: "italic" }}>{item.example}</Text>
            <Text>{item.cefrLevel} · {item.tags.join(", ")}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

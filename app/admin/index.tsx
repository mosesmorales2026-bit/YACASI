import React from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";

const sections = [
  {
    title: "Learner Search",
    route: "/admin/learners",
    description:
      "Find learners and review account, progress, entitlement, support, and deletion status.",
  },
  {
    title: "Support Console",
    route: "/admin/support",
    description:
      "Review, assign, document, and resolve learner support cases.",
  },
  {
    title: "Business KPIs",
    route: "/admin/kpis",
    description:
      "Review activation, engagement, retention, revenue, quality, and operating costs.",
  },
  {
    title: "Release Readiness",
    route: "/admin/release-readiness",
    description:
      "Review unresolved production and store-submission gates.",
  },
];

export default function AdminHomeScreen() {
  const router = useRouter();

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
          style={{
            fontSize: 32,
            fontWeight: "700",
          }}
        >
          YACASI Operations
        </Text>

        <Text>
          Administrative access must be role-based,
          audited, and limited to the minimum learner
          information needed for the task.
        </Text>

        {sections.map((section) => (
          <Pressable
            key={section.route}
            accessibilityRole="button"
            accessibilityLabel={section.title}
            onPress={() =>
              router.push(section.route as never)
            }
            style={{
              borderWidth: 1,
              borderRadius: 14,
              padding: 18,
              minHeight: 88,
              gap: 6,
            }}
          >
            <Text
              style={{
                fontSize: 20,
                fontWeight: "700",
              }}
            >
              {section.title}
            </Text>
            <Text>{section.description}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

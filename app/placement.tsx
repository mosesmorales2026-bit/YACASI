import { router, useLocalSearchParams } from "expo-router";
import { Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { theme } from "../src/theme/theme";

export default function PlacementPlaceholder() {
  const params = useLocalSearchParams();

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>COMING IN A LATER BUILD</Text>
        <Text style={styles.title}>Placement Conversation</Text>
        <Text style={styles.copy}>
          This will become a short AI conversation that estimates the learner’s
          starting level. For now, choose a level manually.
        </Text>

        <Pressable
          accessibilityRole="button"
          onPress={() =>
            router.replace({
              pathname: "/ability",
              params,
            })
          }
          style={styles.button}
        >
          <Text style={styles.buttonText}>Choose manually</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    padding: theme.spacing.lg,
  },
  eyebrow: {
    color: theme.colors.accent,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
  },
  title: {
    marginTop: theme.spacing.sm,
    color: theme.colors.textPrimary,
    fontSize: 32,
    fontWeight: "800",
  },
  copy: {
    marginTop: theme.spacing.md,
    color: theme.colors.textSecondary,
    fontSize: 16,
    lineHeight: 24,
  },
  button: {
    marginTop: theme.spacing.xl,
    minHeight: 56,
    borderRadius: theme.radius.md,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.surfaceRaised,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  buttonText: {
    color: theme.colors.textPrimary,
    fontSize: 16,
    fontWeight: "800",
  },
});

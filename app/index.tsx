import { router } from "expo-router";
import { useEffect } from "react";
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { theme } from "../src/theme/theme";
import { useAuth } from "../src/providers/AuthProvider";
import { resolveAuthDestination } from "../src/services/navigation/authRedirect";

export default function WelcomeScreen() {
  const { isAuthenticated, learner, isLoading } = useAuth();
  const destination = resolveAuthDestination({
    isLoading,
    hasSession: isAuthenticated,
    hasProfile: Boolean(learner),
  });

  useEffect(() => {
    if (destination) router.replace(destination);
  }, [destination]);

  if (isLoading || destination) {
    return (
      <SafeAreaView style={[styles.screen, styles.loadingScreen]}>
        <ActivityIndicator />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <View style={styles.brandBlock}>
          <Text style={styles.wordmark}>YACASI</Text>
          <Text style={styles.tagline}>You’re closer than you think.</Text>
        </View>

        <View style={styles.hero}>
          <View style={styles.orbit}>
            <View style={[styles.dot, styles.dotOne]} />
            <View style={[styles.dot, styles.dotTwo]} />
            <View style={[styles.dot, styles.dotThree]} />
            <Text style={styles.heroMark}>Y</Text>
          </View>

          <Text style={styles.heroTitle}>Learn by speaking.</Text>
          <Text style={styles.heroCopy}>
            Step into real conversations, build confidence, and grow your
            world in Spanish or English, one mission at a time.
          </Text>
        </View>

        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Start your YACASI journey"
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.primaryButtonPressed,
            ]}
            onPress={() => router.push("/language")}
          >
            <Text style={styles.primaryButtonText}>Start your journey</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Sign in"
            style={styles.signInButton}
            onPress={() => router.push("/auth/sign-in")}
          >
            <Text style={styles.signInText}>
              Already have an account? <Text style={styles.signInLink}>Sign in</Text>
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  loadingScreen: {
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.lg,
  },
  brandBlock: {
    alignItems: "center",
  },
  wordmark: {
    color: theme.colors.textPrimary,
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: 5,
  },
  tagline: {
    marginTop: theme.spacing.sm,
    color: theme.colors.textSecondary,
    fontSize: 15,
  },
  hero: {
    alignItems: "center",
  },
  orbit: {
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: theme.spacing.xl,
  },
  heroMark: {
    color: theme.colors.textPrimary,
    fontSize: 70,
    fontWeight: "800",
  },
  dot: {
    position: "absolute",
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: theme.colors.accent,
  },
  dotOne: { top: 18, right: 34 },
  dotTwo: { left: 16, bottom: 48 },
  dotThree: { right: 18, bottom: 24 },
  heroTitle: {
    color: theme.colors.textPrimary,
    fontSize: 32,
    lineHeight: 38,
    fontWeight: "800",
    textAlign: "center",
  },
  heroCopy: {
    marginTop: theme.spacing.md,
    color: theme.colors.textSecondary,
    fontSize: 17,
    lineHeight: 25,
    textAlign: "center",
    maxWidth: 340,
  },
  actions: {
    gap: theme.spacing.md,
  },
  primaryButton: {
    minHeight: 58,
    borderRadius: theme.radius.md,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.accent,
    paddingHorizontal: theme.spacing.lg,
  },
  primaryButtonPressed: {
    backgroundColor: theme.colors.accentPressed,
    transform: [{ scale: 0.99 }],
  },
  primaryButtonText: {
    color: theme.colors.textPrimary,
    fontSize: 17,
    fontWeight: "700",
  },
  signInButton: {
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  signInText: {
    color: theme.colors.textSecondary,
    fontSize: 14,
  },
  signInLink: {
    color: theme.colors.textPrimary,
    fontWeight: "700",
  },
});

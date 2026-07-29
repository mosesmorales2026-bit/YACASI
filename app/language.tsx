import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { languages, LanguageOption } from "../src/data/languages";
import { theme } from "../src/theme/theme";

type Step = "learning" | "support";

export default function LanguageScreen() {
  const [step, setStep] = useState<Step>("learning");
  const [learningLanguage, setLearningLanguage] =
    useState<LanguageOption | null>(null);

  const learningOptions = useMemo(
    () => languages.filter((language) => language.enabledAsLearning),
    []
  );

  const comingSoon = useMemo(
    () => languages.filter((language) => !language.enabledAsLearning),
    []
  );

  const supportOptions = useMemo(
    () =>
      languages.filter(
        (language) =>
          language.enabledAsNative &&
          language.code !== learningLanguage?.code
      ),
    [learningLanguage]
  );

  function chooseLearning(language: LanguageOption) {
    setLearningLanguage(language);
    setStep("support");
  }

  function chooseSupport(language: LanguageOption) {
    if (!learningLanguage) return;

    router.push({
      pathname: "/goal",
      params: {
        native: language.code,
        learning: learningLanguage.code,
      },
    });
  }

  if (step === "support" && learningLanguage) {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={styles.header}>
          <Pressable onPress={() => setStep("learning")} style={styles.back}>
            <Text style={styles.backText}>‹</Text>
          </Pressable>
          <Text style={styles.brand}>YACASI</Text>
        </View>

        <View style={styles.supportContent}>
          <Text style={styles.supportTitle}>
            {learningLanguage.nativeName}
          </Text>
          <Text style={styles.supportCopy}>
            Choose the language YACASI should use to help you.
          </Text>

          <View style={styles.supportList}>
            {supportOptions.map((language) => (
              <Pressable
                key={language.code}
                onPress={() => chooseSupport(language)}
                style={({ pressed }) => [
                  styles.languageCard,
                  pressed && styles.languageCardPressed,
                ]}
              >
                <Text style={styles.flag}>{language.emoji}</Text>
                <View style={styles.languageText}>
                  <Text style={styles.languageName}>{language.nativeName}</Text>
                  {language.name !== language.nativeName && (
                    <Text style={styles.languageEnglish}>{language.name}</Text>
                  )}
                </View>
                <Text style={styles.chevron}>›</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.brandHeader}>
        <Text style={styles.brand}>YACASI</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {learningOptions.map((language) => (
          <Pressable
            key={language.code}
            onPress={() => chooseLearning(language)}
            style={({ pressed }) => [
              styles.languageCard,
              styles.activeCard,
              pressed && styles.languageCardPressed,
            ]}
          >
            <Text style={styles.flag}>{language.emoji}</Text>
            <View style={styles.languageText}>
              <Text style={styles.languageName}>{language.nativeName}</Text>
              {language.name !== language.nativeName && (
                <Text style={styles.languageEnglish}>{language.name}</Text>
              )}
            </View>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
        ))}

        {comingSoon.map((language) => (
          <View key={language.code} style={[styles.languageCard, styles.soonCard]}>
            <Text style={styles.flag}>{language.emoji}</Text>
            <View style={styles.languageText}>
              <Text style={[styles.languageName, styles.soonText]}>
                {language.nativeName}
              </Text>
              <Text style={styles.comingSoon}>COMING SOON</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  brandHeader: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  header: {
    minHeight: 64,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: theme.spacing.lg,
  },
  back: {
    width: 40,
    height: 40,
    justifyContent: "center",
  },
  backText: {
    color: theme.colors.textPrimary,
    fontSize: 34,
    lineHeight: 36,
  },
  brand: {
    color: theme.colors.accent,
    fontSize: 18,
    fontWeight: "900",
    letterSpacing: 2.5,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xxl,
  },
  languageCard: {
    minHeight: 78,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    paddingHorizontal: 18,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  activeCard: {
    minHeight: 86,
  },
  languageCardPressed: {
    backgroundColor: theme.colors.surfaceRaised,
  },
  soonCard: {
    opacity: 0.52,
  },
  flag: {
    width: 48,
    fontSize: 30,
  },
  languageText: {
    flex: 1,
  },
  languageName: {
    color: theme.colors.textPrimary,
    fontSize: 19,
    fontWeight: "800",
  },
  languageEnglish: {
    marginTop: 3,
    color: theme.colors.textSecondary,
    fontSize: 12,
  },
  chevron: {
    color: theme.colors.accent,
    fontSize: 30,
    fontWeight: "300",
  },
  comingSoon: {
    marginTop: 4,
    color: theme.colors.textSecondary,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },
  soonText: {
    color: theme.colors.textSecondary,
  },
  supportContent: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
  },
  supportTitle: {
    color: theme.colors.textPrimary,
    fontSize: 34,
    fontWeight: "900",
  },
  supportCopy: {
    marginTop: 8,
    color: theme.colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
  },
  supportList: {
    marginTop: theme.spacing.xl,
  },
});

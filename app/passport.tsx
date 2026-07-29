import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import { theme } from "../src/theme/theme";

export default function Placeholder() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.title}>Language Passport</Text>
        <Text style={styles.copy}>Your proficiency record will be built after the learning engine foundation.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  content: { flex: 1, justifyContent: "center", padding: theme.spacing.lg },
  title: { color: theme.colors.textPrimary, fontSize: 30, fontWeight: "800" },
  copy: { marginTop: theme.spacing.md, color: theme.colors.textSecondary, fontSize: 16, lineHeight: 24 },
});

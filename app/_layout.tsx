import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { AppProviders } from "../src/providers/AppProviders";
import { ConfigurationGate } from "../src/providers/ConfigurationGate";

export default function RootLayout() {
  return (
    <ConfigurationGate>
      <AppProviders>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false }} />
      </AppProviders>
    </ConfigurationGate>
  );
}

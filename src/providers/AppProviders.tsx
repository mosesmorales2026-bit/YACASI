import React, { PropsWithChildren } from "react";
import { AuthProvider } from "./AuthProvider";
import { AccessibilityProvider } from "./AccessibilityProvider";

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <AuthProvider>
      <AccessibilityProvider>{children}</AccessibilityProvider>
    </AuthProvider>
  );
}

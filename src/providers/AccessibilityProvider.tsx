import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { AccessibilityPreferences } from "../domain/accessibility";
import { useAuth } from "./AuthProvider";
import {
  defaultAccessibilityPreferences,
  getAccessibilityPreferences,
  saveAccessibilityPreferences,
} from "../services/accessibility/accessibilityRepository";
import { setActiveLocale } from "../localization/i18n";

interface AccessibilityContextValue {
  preferences: AccessibilityPreferences | null;
  updatePreferences: (
    next: AccessibilityPreferences
  ) => Promise<void>;
  scaledFontSize: (base: number) => number;
}

const AccessibilityContext =
  createContext<AccessibilityContextValue | null>(null);

export function AccessibilityProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { learner } = useAuth();
  const [preferences, setPreferences] =
    useState<AccessibilityPreferences | null>(null);

  useEffect(() => {
    if (!learner) {
      setPreferences(null);
      return;
    }

    getAccessibilityPreferences(learner.id)
      .then((next) => {
        setPreferences(next);
        setActiveLocale(next.preferredLocale);
      })
      .catch(() => {
        const fallback =
          defaultAccessibilityPreferences(learner.id);
        setPreferences(fallback);
        setActiveLocale(fallback.preferredLocale);
      });
  }, [learner]);

  const value = useMemo(
    () => ({
      preferences,
      updatePreferences: async (
        next: AccessibilityPreferences
      ) => {
        const saved =
          await saveAccessibilityPreferences(next);
        setPreferences(saved);
        setActiveLocale(saved.preferredLocale);
      },
      scaledFontSize: (base: number) =>
        Math.round(base * (preferences?.textScale ?? 1)),
    }),
    [preferences]
  );

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const value = useContext(AccessibilityContext);
  if (!value) {
    throw new Error(
      "useAccessibility must be used inside AccessibilityProvider."
    );
  }
  return value;
}

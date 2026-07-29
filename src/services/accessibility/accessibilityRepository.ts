import { AccessibilityPreferences } from "../../domain/accessibility";
import { supabase } from "../supabase/client";

export function defaultAccessibilityPreferences(
  learnerId: string
): AccessibilityPreferences {
  return {
    learnerId,
    textScale: 1,
    reduceMotion: false,
    highContrast: false,
    screenReaderHints: true,
    preferredLocale: "en",
  };
}

export async function getAccessibilityPreferences(
  learnerId: string
): Promise<AccessibilityPreferences> {
  const { data, error } = await supabase
    .from("accessibility_preferences")
    .select("*")
    .eq("learner_id", learnerId)
    .maybeSingle();

  if (error) throw error;
  if (!data) {
    return defaultAccessibilityPreferences(learnerId);
  }

  return {
    learnerId: data.learner_id,
    textScale: Number(data.text_scale),
    reduceMotion: data.reduce_motion,
    highContrast: data.high_contrast,
    screenReaderHints: data.screen_reader_hints,
    preferredLocale: data.preferred_locale,
    updatedAt: data.updated_at,
  };
}

export async function saveAccessibilityPreferences(
  preferences: AccessibilityPreferences
): Promise<AccessibilityPreferences> {
  const { data, error } = await supabase
    .from("accessibility_preferences")
    .upsert(
      {
        learner_id: preferences.learnerId,
        text_scale: preferences.textScale,
        reduce_motion: preferences.reduceMotion,
        high_contrast: preferences.highContrast,
        screen_reader_hints:
          preferences.screenReaderHints,
        preferred_locale:
          preferences.preferredLocale,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "learner_id" }
    )
    .select("*")
    .single();

  if (error) throw error;

  return {
    learnerId: data.learner_id,
    textScale: Number(data.text_scale),
    reduceMotion: data.reduce_motion,
    highContrast: data.high_contrast,
    screenReaderHints: data.screen_reader_hints,
    preferredLocale: data.preferred_locale,
    updatedAt: data.updated_at,
  };
}

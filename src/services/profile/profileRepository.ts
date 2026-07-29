import { LearnerProfile } from "../../domain/product";
import { supabase } from "../supabase/client";
import {
  CreateLearnerProfileInput,
  LearnerProfileRow,
  UpdateLearnerProfileInput,
  mapProfileRow,
} from "./types";

export async function getLearnerProfile(userId: string): Promise<LearnerProfile | null> {
  const { data, error } = await supabase
    .from("learner_profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle<LearnerProfileRow>();

  if (error) throw error;
  return data ? mapProfileRow(data) : null;
}

export async function createLearnerProfile(
  input: CreateLearnerProfileInput
): Promise<LearnerProfile> {
  const payload = {
    id: input.id,
    display_name: input.displayName.trim(),
    native_language: input.nativeLanguage,
    learning_language: input.learningLanguage,
    estimated_level: input.estimatedLevel ?? "A1",
    current_mission_sequence: input.currentMissionSequence ?? 1,
  };

  const { data, error } = await supabase
    .from("learner_profiles")
    .insert(payload)
    .select("*")
    .single<LearnerProfileRow>();

  if (error) throw error;
  return mapProfileRow(data);
}

export async function upsertLearnerProfile(
  input: CreateLearnerProfileInput
): Promise<LearnerProfile> {
  const payload = {
    id: input.id,
    display_name: input.displayName.trim(),
    native_language: input.nativeLanguage,
    learning_language: input.learningLanguage,
    estimated_level: input.estimatedLevel ?? "A1",
    current_mission_sequence: input.currentMissionSequence ?? 1,
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from("learner_profiles")
    .upsert(payload, { onConflict: "id" })
    .select("*")
    .single<LearnerProfileRow>();

  if (error) throw error;
  return mapProfileRow(data);
}

export async function updateLearnerProfile(
  userId: string,
  input: UpdateLearnerProfileInput
): Promise<LearnerProfile> {
  const payload: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
  };

  if (input.displayName !== undefined) payload.display_name = input.displayName.trim();
  if (input.nativeLanguage !== undefined) payload.native_language = input.nativeLanguage;
  if (input.learningLanguage !== undefined) payload.learning_language = input.learningLanguage;
  if (input.estimatedLevel !== undefined) payload.estimated_level = input.estimatedLevel;
  if (input.currentMissionSequence !== undefined) {
    payload.current_mission_sequence = input.currentMissionSequence;
  }

  const { data, error } = await supabase
    .from("learner_profiles")
    .update(payload)
    .eq("id", userId)
    .select("*")
    .single<LearnerProfileRow>();

  if (error) throw error;
  return mapProfileRow(data);
}

import { LearnerProfile } from "../../domain/product";
import { getLearnerProfile, upsertLearnerProfile } from "../profile/profileRepository";
import { supabase } from "../supabase/client";
import { AuthCredentials, AuthProvider, AuthSession } from "./types";

function requireUserId(userId: string | undefined): string {
  if (!userId) throw new Error("Authentication succeeded without a user ID.");
  return userId;
}

async function toAuthSession(): Promise<AuthSession | null> {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  if (!data.session) return null;

  const learner = await getLearnerProfile(data.session.user.id);
  if (!learner) return null;

  return {
    accessToken: data.session.access_token,
    refreshToken: data.session.refresh_token,
    expiresAt: data.session.expires_at,
    learner,
  };
}

export const supabaseAuthProvider: AuthProvider = {
  async signUp(credentials, profile) {
    const { data, error } = await supabase.auth.signUp({
      email: credentials.email.trim().toLowerCase(),
      password: credentials.password,
      options: {
        data: {
          display_name: profile.displayName,
          native_language: profile.nativeLanguage,
          learning_language: profile.learningLanguage,
        },
      },
    });

    if (error) throw error;
    const userId = requireUserId(data.user?.id);

    // The DB trigger (handle_new_user) creates the profile row synchronously
    // on signUp, so this almost always just reads it back. upsert (not
    // insert) here purely as a safety net against a race where the trigger
    // hasn't landed yet — it must never fail with a duplicate-key error.
    const learner: LearnerProfile =
      (await getLearnerProfile(userId)) ??
      (await upsertLearnerProfile({
        id: userId,
        displayName: profile.displayName,
        nativeLanguage: profile.nativeLanguage,
        learningLanguage: profile.learningLanguage,
      }));

    if (!data.session) {
      return {
        accessToken: "",
        learner,
      };
    }

    return {
      accessToken: data.session.access_token,
      refreshToken: data.session.refresh_token,
      expiresAt: data.session.expires_at,
      learner,
    };
  },

  async signIn(credentials: AuthCredentials) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: credentials.email.trim().toLowerCase(),
      password: credentials.password,
    });

    if (error) throw error;
    const learner = await getLearnerProfile(data.user.id);
    if (!learner) {
      throw new Error("Learner profile is missing. Complete onboarding to continue.");
    }

    return {
      accessToken: data.session.access_token,
      refreshToken: data.session.refresh_token,
      expiresAt: data.session.expires_at,
      learner,
    };
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  getSession: toAuthSession,

  async resetPassword(email: string) {
    const { error } = await supabase.auth.resetPasswordForEmail(
      email.trim().toLowerCase()
    );
    if (error) throw error;
  },
};

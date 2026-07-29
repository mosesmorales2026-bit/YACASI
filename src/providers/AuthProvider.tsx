import { Session } from "@supabase/supabase-js";
import React, {
  PropsWithChildren,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { LearnerProfile } from "../domain/product";
import { getLearnerProfile } from "../services/profile/profileRepository";
import { supabase } from "../services/supabase/client";

interface AuthContextValue {
  session: Session | null;
  learner: LearnerProfile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  refreshLearner: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<Session | null>(null);
  const [learner, setLearner] = useState<LearnerProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadLearner = useCallback(async (activeSession: Session | null) => {
    if (!activeSession) {
      setLearner(null);
      return;
    }
    setLearner(await getLearnerProfile(activeSession.user.id));
  }, []);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(async ({ data, error }) => {
      if (!mounted) return;
      if (error) {
        setSession(null);
        setLearner(null);
        setIsLoading(false);
        return;
      }

      setSession(data.session);
      try {
        await loadLearner(data.session);
      } finally {
        if (mounted) setIsLoading(false);
      }
    });

    const { data: subscription } = supabase.auth.onAuthStateChange(
      async (_event, nextSession) => {
        if (!mounted) return;
        setSession(nextSession);
        await loadLearner(nextSession);
      }
    );

    return () => {
      mounted = false;
      subscription.subscription.unsubscribe();
    };
  }, [loadLearner]);

  const refreshLearner = useCallback(async () => {
    await loadLearner(session);
  }, [loadLearner, session]);

  const signOut = useCallback(async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }, []);

  const value = useMemo(
    () => ({
      session,
      learner,
      isLoading,
      isAuthenticated: Boolean(session),
      refreshLearner,
      signOut,
    }),
    [session, learner, isLoading, refreshLearner, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }
  return context;
}

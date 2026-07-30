import { useEffect } from "react";
import { router } from "expo-router";
import { useAuth } from "../providers/AuthProvider";

/**
 * Shared guard for any screen that requires an authenticated learner
 * (mission launch, placement). Redirects to sign-up with the given params
 * forwarded plus a returnTo marker, so the learner lands back exactly where
 * they were headed once their account exists. Gates on isAuthenticated
 * (set synchronously with the session), not on `learner` (needs a second
 * async profile fetch) — otherwise a freshly-created account can bounce
 * straight back to sign-up while its profile is still loading.
 */
export function useRequireAuth(
  returnTo: string,
  params: Record<string, string | undefined>
) {
  const { learner, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading || isAuthenticated) return;
    router.replace({
      pathname: "/auth/sign-up",
      params: { ...params, returnTo },
    });
  }, [isLoading, isAuthenticated]);

  return { learner, isBlocked: isLoading || !isAuthenticated };
}

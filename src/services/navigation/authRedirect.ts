export type AuthDestination = "/(tabs)";

export interface AuthRedirectState {
  isLoading: boolean;
  hasSession: boolean;
  hasProfile: boolean;
}

/**
 * Returns the route a returning, already-authenticated learner should be
 * sent to instead of the marketing welcome screen. Returns null when no
 * redirect is needed (still loading, or no session/profile yet — in that
 * case the welcome screen's own "Start your journey" / "Sign in" actions
 * are the correct next step, not an automatic redirect).
 */
export function resolveAuthDestination(
  state: AuthRedirectState
): AuthDestination | null {
  if (state.isLoading) return null;
  if (!state.hasSession || !state.hasProfile) return null;
  return "/(tabs)";
}

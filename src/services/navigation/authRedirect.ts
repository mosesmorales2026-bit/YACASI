export type AuthDestination =
  | "/auth/sign-in"
  | "/onboarding"
  | "/(tabs)";

export interface AuthRedirectState {
  isLoading: boolean;
  hasSession: boolean;
  hasProfile: boolean;
}

export function resolveAuthDestination(
  state: AuthRedirectState
): AuthDestination | null {
  if (state.isLoading) return null;
  if (!state.hasSession) return "/auth/sign-in";
  if (!state.hasProfile) return "/onboarding";
  return "/(tabs)";
}

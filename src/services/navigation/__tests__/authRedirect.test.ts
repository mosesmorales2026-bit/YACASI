import { resolveAuthDestination } from "../authRedirect";

describe("resolveAuthDestination (authentication-required behavior)", () => {
  it("does not redirect while auth state is still loading", () => {
    expect(resolveAuthDestination({ isLoading: true, hasSession: false, hasProfile: false })).toBeNull();
  });

  it("does not redirect an unauthenticated visitor (no session)", () => {
    expect(resolveAuthDestination({ isLoading: false, hasSession: false, hasProfile: false })).toBeNull();
  });

  it("does not redirect a session with no profile yet (mid-onboarding)", () => {
    expect(resolveAuthDestination({ isLoading: false, hasSession: true, hasProfile: false })).toBeNull();
  });

  it("redirects a fully authenticated, provisioned learner to the app", () => {
    expect(resolveAuthDestination({ isLoading: false, hasSession: true, hasProfile: true })).toBe("/(tabs)");
  });
});

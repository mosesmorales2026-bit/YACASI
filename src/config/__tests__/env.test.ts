/**
 * env.ts reads `process.env` at module-load time, so each case here
 * isolates its own env vars and re-requires the module fresh via
 * jest.resetModules() rather than importing it once at the top of the
 * file. This is what actually caught the regression this test guards
 * against: env.ts used to throw synchronously on import when either var
 * was missing, crashing the whole app before React could render anything
 * (see docs/PHASE4A_CROSS_DEVICE_WEB_PWA_REPORT.md).
 */

const ENV_KEYS = ["EXPO_PUBLIC_SUPABASE_URL", "EXPO_PUBLIC_SUPABASE_ANON_KEY"] as const;

function withEnv(vars: Partial<Record<(typeof ENV_KEYS)[number], string>>) {
  const original: Record<string, string | undefined> = {};
  for (const key of ENV_KEYS) {
    original[key] = process.env[key];
    delete process.env[key];
  }
  for (const [key, value] of Object.entries(vars)) {
    process.env[key] = value;
  }
  jest.resetModules();
  const loaded = require("../env") as typeof import("../env");
  for (const key of ENV_KEYS) {
    if (original[key] === undefined) delete process.env[key];
    else process.env[key] = original[key];
  }
  return loaded;
}

describe("env.ts (missing-configuration detection)", () => {
  it("does not throw on import when both variables are missing", () => {
    expect(() => withEnv({})).not.toThrow();
  });

  it("reports isSupabaseConfigured=false when both variables are missing", () => {
    const { isSupabaseConfigured } = withEnv({});
    expect(isSupabaseConfigured).toBe(false);
  });

  it("reports isSupabaseConfigured=false when only the URL is set", () => {
    const { isSupabaseConfigured } = withEnv({
      EXPO_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
    });
    expect(isSupabaseConfigured).toBe(false);
  });

  it("reports isSupabaseConfigured=false when only the anon key is set", () => {
    const { isSupabaseConfigured } = withEnv({
      EXPO_PUBLIC_SUPABASE_ANON_KEY: "some-anon-key",
    });
    expect(isSupabaseConfigured).toBe(false);
  });

  it("reports isSupabaseConfigured=false when a variable is set to an empty string", () => {
    const { isSupabaseConfigured } = withEnv({
      EXPO_PUBLIC_SUPABASE_URL: "",
      EXPO_PUBLIC_SUPABASE_ANON_KEY: "some-anon-key",
    });
    expect(isSupabaseConfigured).toBe(false);
  });

  it("reports isSupabaseConfigured=true when both variables are present", () => {
    const { isSupabaseConfigured } = withEnv({
      EXPO_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      EXPO_PUBLIC_SUPABASE_ANON_KEY: "some-anon-key",
    });
    expect(isSupabaseConfigured).toBe(true);
  });

  it("never falls back to placeholder values when real credentials are configured", () => {
    const { env } = withEnv({
      EXPO_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      EXPO_PUBLIC_SUPABASE_ANON_KEY: "some-anon-key",
    });
    expect(env.supabaseUrl).toBe("https://example.supabase.co");
    expect(env.supabaseAnonKey).toBe("some-anon-key");
  });

  it("exposes syntactically-valid, unreachable placeholder values when unconfigured (so client construction itself cannot throw)", () => {
    const { env } = withEnv({});
    expect(() => new URL(env.supabaseUrl)).not.toThrow();
    expect(env.supabaseUrl).toContain(".invalid");
    expect(env.supabaseAnonKey).not.toBe("");
  });
});

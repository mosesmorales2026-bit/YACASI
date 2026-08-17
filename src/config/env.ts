function readOptional(value: string | undefined): string | undefined {
  return value && value.length > 0 ? value : undefined;
}

const rawSupabaseUrl = readOptional(process.env.EXPO_PUBLIC_SUPABASE_URL);
const rawSupabaseAnonKey = readOptional(process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY);

/**
 * True only when both Supabase env vars are present. Deliberately does not
 * throw on import: a missing/misconfigured environment must not crash the
 * app before React can render anything (see
 * docs/PHASE4A_CROSS_DEVICE_WEB_PWA_REPORT.md). `ConfigurationGate` reads
 * this and shows a configuration-error screen instead of mounting anything
 * that would use `env` below for a real request.
 */
export const isSupabaseConfigured = Boolean(rawSupabaseUrl && rawSupabaseAnonKey);

export const env = {
  // Syntactically valid but unreachable placeholders (RFC 2606 reserved
  // ".invalid" TLD) so `createClient()` itself never throws on construction
  // when unconfigured. Never used for a real request — ConfigurationGate
  // prevents anything that would call Supabase from ever mounting in that
  // case.
  supabaseUrl: rawSupabaseUrl ?? "https://not-configured.invalid",
  supabaseAnonKey: rawSupabaseAnonKey ?? "not-configured",
};

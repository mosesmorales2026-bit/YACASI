export type AppEnvironment =
  | "development"
  | "preview"
  | "production";

export interface RuntimeEnvironment {
  environment: AppEnvironment;
  appVersion: string;
  buildNumber: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
  revenueCatPublicKey?: string;
  speechProvider: "deterministic" | "production";
  analyticsEnabled: boolean;
  crashReportingEnabled: boolean;
  accountDeletionEnabled: boolean;
}

export interface ReleaseGate {
  id: string;
  title: string;
  required: boolean;
  passed: boolean;
  details?: string;
}

export interface ReleaseReadinessReport {
  environment: AppEnvironment;
  version: string;
  generatedAt: string;
  ready: boolean;
  requiredGateCount: number;
  failedRequiredGateCount: number;
  gates: ReleaseGate[];
}

export interface CrashReport {
  id: string;
  learnerId?: string;
  environment: AppEnvironment;
  appVersion: string;
  buildNumber: string;
  platform: "ios" | "android" | "web" | "unknown";
  errorName: string;
  message: string;
  stack?: string;
  route?: string;
  context?: Record<string, string | number | boolean | null>;
  occurredAt: string;
}

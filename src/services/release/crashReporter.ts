import * as Application from "expo-application";
import { Platform } from "react-native";
import { CrashReport } from "../../domain/release";
import { loadRuntimeEnvironment } from "../../config/environment";
import { supabase } from "../supabase/client";

function safeStack(stack?: string): string | undefined {
  if (!stack) return undefined;
  return stack.slice(0, 12000);
}

function safeMessage(message: string): string {
  return message
    .replace(/Bearer\s+[A-Za-z0-9._-]+/gi, "Bearer [REDACTED]")
    .replace(
      /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g,
      "[EMAIL REDACTED]"
    )
    .slice(0, 4000);
}

export async function captureCrash(input: {
  error: unknown;
  learnerId?: string;
  route?: string;
  context?: CrashReport["context"];
}): Promise<CrashReport | null> {
  const environment = loadRuntimeEnvironment();

  if (!environment.crashReportingEnabled) {
    return null;
  }

  const error =
    input.error instanceof Error
      ? input.error
      : new Error(String(input.error));

  const report: CrashReport = {
    id: `crash:${Date.now()}:${Math.random()
      .toString(36)
      .slice(2, 10)}`,
    learnerId: input.learnerId,
    environment: environment.environment,
    appVersion: environment.appVersion,
    buildNumber:
      Application.nativeBuildVersion ??
      environment.buildNumber,
    platform:
      Platform.OS === "ios" ||
      Platform.OS === "android" ||
      Platform.OS === "web"
        ? Platform.OS
        : "unknown",
    errorName: error.name || "Error",
    message: safeMessage(error.message),
    stack: safeStack(error.stack),
    route: input.route,
    context: input.context,
    occurredAt: new Date().toISOString(),
  };

  const { error: insertError } = await supabase
    .from("crash_reports")
    .insert({
      crash_id: report.id,
      learner_id: report.learnerId ?? null,
      environment: report.environment,
      app_version: report.appVersion,
      build_number: report.buildNumber,
      platform: report.platform,
      error_name: report.errorName,
      message: report.message,
      stack: report.stack ?? null,
      route: report.route ?? null,
      context: report.context ?? {},
      occurred_at: report.occurredAt,
    });

  if (insertError) {
    console.warn("Crash report upload failed", insertError);
  }

  return report;
}

export function installGlobalCrashHandlers(): void {
  const globalHandler =
    (globalThis as any).ErrorUtils?.getGlobalHandler?.();

  (globalThis as any).ErrorUtils?.setGlobalHandler?.(
    (error: Error, isFatal?: boolean) => {
      captureCrash({
        error,
        context: {
          isFatal: Boolean(isFatal),
        },
      }).finally(() => {
        globalHandler?.(error, isFatal);
      });
    }
  );
}

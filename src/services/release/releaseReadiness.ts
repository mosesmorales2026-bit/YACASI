import {
  ReleaseGate,
  ReleaseReadinessReport,
  RuntimeEnvironment,
} from "../../domain/release";

export function evaluateReleaseReadiness(input: {
  environment: RuntimeEnvironment;
  migrationsApplied: boolean;
  termsUrlConfigured: boolean;
  privacyUrlConfigured: boolean;
  supportUrlConfigured: boolean;
  accountDeletionOperational: boolean;
  subscriptionProductsConfigured: boolean;
  speechProviderOperational: boolean;
  pushCredentialsConfigured: boolean;
  crashReportingOperational: boolean;
  accessibilityReviewComplete: boolean;
  localizationReviewComplete: boolean;
  iosMetadataComplete: boolean;
  androidMetadataComplete: boolean;
}): ReleaseReadinessReport {
  const production =
    input.environment.environment === "production";

  const gates: ReleaseGate[] = [
    {
      id: "environment",
      title: "Production environment is valid",
      required: production,
      passed:
        !production ||
        (input.environment.speechProvider ===
          "production" &&
          Boolean(
            input.environment.revenueCatPublicKey
          )),
    },
    {
      id: "database",
      title: "Database migrations are applied",
      required: true,
      passed: input.migrationsApplied,
    },
    {
      id: "legal",
      title: "Privacy, terms, and support URLs are configured",
      required: true,
      passed:
        input.termsUrlConfigured &&
        input.privacyUrlConfigured &&
        input.supportUrlConfigured,
    },
    {
      id: "deletion",
      title: "Account deletion is operational",
      required: true,
      passed: input.accountDeletionOperational,
    },
    {
      id: "subscriptions",
      title: "Subscription products are configured",
      required: true,
      passed: input.subscriptionProductsConfigured,
    },
    {
      id: "speech",
      title: "Production speech provider is operational",
      required: true,
      passed: input.speechProviderOperational,
    },
    {
      id: "push",
      title: "Push-notification credentials are configured",
      required: true,
      passed: input.pushCredentialsConfigured,
    },
    {
      id: "crash_reporting",
      title: "Crash reporting is operational",
      required: true,
      passed: input.crashReportingOperational,
    },
    {
      id: "accessibility",
      title: "Accessibility review is complete",
      required: true,
      passed: input.accessibilityReviewComplete,
    },
    {
      id: "localization",
      title: "English and Spanish review is complete",
      required: true,
      passed: input.localizationReviewComplete,
    },
    {
      id: "store_metadata",
      title: "Apple and Google metadata are complete",
      required: true,
      passed:
        input.iosMetadataComplete &&
        input.androidMetadataComplete,
    },
  ];

  const failedRequiredGateCount = gates.filter(
    (gate) => gate.required && !gate.passed
  ).length;

  return {
    environment: input.environment.environment,
    version: input.environment.appVersion,
    generatedAt: new Date().toISOString(),
    ready: failedRequiredGateCount === 0,
    requiredGateCount: gates.filter(
      (gate) => gate.required
    ).length,
    failedRequiredGateCount,
    gates,
  };
}

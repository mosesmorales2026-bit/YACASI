export type TelemetryEvent =
  | "app_started"
  | "screen_ready"
  | "api_request_completed"
  | "ai_request_completed"
  | "sync_completed"
  | "payment_check_completed"
  | "unhandled_error";

export interface ReliabilityTelemetry {
  event: TelemetryEvent;
  occurredAt: string;
  durationMs?: number;
  success?: boolean;
  statusCode?: number;
  route?: string;
  provider?: string;
  releaseVersion: string;
  platform: "ios" | "android" | "web";
  metadata?: Record<
    string,
    string | number | boolean | null
  >;
}

const forbiddenMetadataKeys = [
  "password",
  "token",
  "authorization",
  "transcript",
  "memory_content",
  "payment_method",
];

export function sanitizeTelemetry(
  event: ReliabilityTelemetry
): ReliabilityTelemetry {
  const metadata = Object.fromEntries(
    Object.entries(event.metadata ?? {}).filter(
      ([key]) =>
        !forbiddenMetadataKeys.includes(
          key.toLowerCase()
        )
    )
  );

  return {
    ...event,
    metadata,
  };
}

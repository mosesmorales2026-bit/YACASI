import { AnalyticsEvent } from "../../domain/analytics";
import { supabase } from "../supabase/client";
import { validateAnalyticsEvent } from "./validateAnalyticsEvent";

export async function recordAnalyticsEvent(
  event: AnalyticsEvent
): Promise<void> {
  const errors = validateAnalyticsEvent(event);
  if (errors.length) {
    throw new Error(errors.join("; "));
  }

  const { error } = await supabase
    .from("analytics_events")
    .insert({
      event_id: event.id,
      learner_id: event.learnerId ?? null,
      anonymous_id: event.anonymousId,
      event_name: event.name,
      occurred_at: event.occurredAt,
      session_id: event.sessionId ?? null,
      app_version: event.appVersion,
      platform: event.platform ?? null,
      properties: event.properties,
    });

  if (error) throw error;
}

export async function recordAnalyticsEvents(
  events: AnalyticsEvent[]
): Promise<void> {
  if (!events.length) return;

  const invalid = events.flatMap((event) =>
    validateAnalyticsEvent(event)
  );

  if (invalid.length) {
    throw new Error(invalid.join("; "));
  }

  const { error } = await supabase
    .from("analytics_events")
    .insert(
      events.map((event) => ({
        event_id: event.id,
        learner_id: event.learnerId ?? null,
        anonymous_id: event.anonymousId,
        event_name: event.name,
        occurred_at: event.occurredAt,
        session_id: event.sessionId ?? null,
        app_version: event.appVersion,
        platform: event.platform ?? null,
        properties: event.properties,
      }))
    );

  if (error) throw error;
}

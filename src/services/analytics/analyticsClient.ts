import {
  AnalyticsEvent,
  AnalyticsEventName,
} from "../../domain/analytics";
import { enqueueSyncOperation } from "../offline/syncQueue";
import { isDeviceOnline } from "../offline/networkStatus";
import { getAnalyticsConsent } from "./analyticsConsentRepository";
import { analyticsEventTaxonomy } from "./eventTaxonomy";
import { recordAnalyticsEvent } from "./analyticsRepository";

export interface AnalyticsIdentity {
  learnerId?: string;
  anonymousId: string;
  appVersion: string;
  platform?: "ios" | "android" | "web";
  sessionId?: string;
}

function generateEventId(
  name: AnalyticsEventName
): string {
  return `${name}:${Date.now()}:${Math.random()
    .toString(36)
    .slice(2, 10)}`;
}

export async function trackAnalyticsEvent(input: {
  identity: AnalyticsIdentity;
  name: AnalyticsEventName;
  properties?: AnalyticsEvent["properties"];
}): Promise<AnalyticsEvent | null> {
  const definition = analyticsEventTaxonomy[input.name];

  if (input.identity.learnerId) {
    const consent = await getAnalyticsConsent(
      input.identity.learnerId
    );

    const allowed =
      definition.category === "learning"
        ? consent.learningAnalyticsEnabled
        : consent.productAnalyticsEnabled;

    if (!allowed) return null;
  }

  const event: AnalyticsEvent = {
    id: generateEventId(input.name),
    learnerId: input.identity.learnerId,
    anonymousId: input.identity.anonymousId,
    name: input.name,
    occurredAt: new Date().toISOString(),
    sessionId: input.identity.sessionId,
    appVersion: input.identity.appVersion,
    platform: input.identity.platform,
    properties: input.properties ?? {},
  };

  const online = await isDeviceOnline();

  if (online) {
    try {
      await recordAnalyticsEvent(event);
      return event;
    } catch {
      // Queue for retry.
    }
  }

  await enqueueSyncOperation({
    learnerId:
      input.identity.learnerId ??
      input.identity.anonymousId,
    operationType: "conversation_summary",
    entityId: event.id,
    payload: {
      analyticsEvent: event,
    },
  });

  return event;
}

import { AnalyticsEvent } from "../../domain/analytics";
import { analyticsEventTaxonomy } from "./eventTaxonomy";

export function validateAnalyticsEvent(
  event: AnalyticsEvent
): string[] {
  const errors: string[] = [];
  const definition = analyticsEventTaxonomy[event.name];

  if (!definition) {
    errors.push(`Unknown analytics event: ${event.name}`);
    return errors;
  }

  for (const property of definition.requiredProperties) {
    if (
      !(property in event.properties) ||
      event.properties[property] === null ||
      event.properties[property] === ""
    ) {
      errors.push(
        `${event.name} is missing required property: ${property}`
      );
    }
  }

  if (!event.anonymousId) {
    errors.push("anonymousId is required");
  }

  if (!event.occurredAt) {
    errors.push("occurredAt is required");
  }

  return errors;
}

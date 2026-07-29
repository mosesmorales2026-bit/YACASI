import {
  AnalyticsEvent,
  FunnelStep,
  LearningFunnel,
} from "../../domain/analytics";

function uniqueUsers(
  events: AnalyticsEvent[]
): number {
  return new Set(
    events.map(
      (event) =>
        event.learnerId ?? event.anonymousId
    )
  ).size;
}

export function calculateFunnel(input: {
  name: string;
  periodStart: string;
  periodEnd: string;
  events: AnalyticsEvent[];
  steps: {
    name: string;
    eventName: AnalyticsEvent["name"];
  }[];
}): LearningFunnel {
  const firstStepUsers =
    input.steps.length > 0
      ? uniqueUsers(
          input.events.filter(
            (event) =>
              event.name === input.steps[0].eventName
          )
        )
      : 0;

  let previousUsers = 0;

  const steps: FunnelStep[] = input.steps.map(
    (step, index) => {
      const users = uniqueUsers(
        input.events.filter(
          (event) => event.name === step.eventName
        )
      );

      const result: FunnelStep = {
        name: step.name,
        users,
      };

      if (index > 0) {
        result.conversionFromPrevious =
          previousUsers > 0
            ? users / previousUsers
            : 0;
      }

      result.conversionFromStart =
        firstStepUsers > 0
          ? users / firstStepUsers
          : 0;

      previousUsers = users;
      return result;
    }
  );

  return {
    name: input.name,
    periodStart: input.periodStart,
    periodEnd: input.periodEnd,
    steps,
  };
}

export function buildActivationFunnel(
  events: AnalyticsEvent[],
  periodStart: string,
  periodEnd: string
): LearningFunnel {
  return calculateFunnel({
    name: "activation",
    periodStart,
    periodEnd,
    events,
    steps: [
      {
        name: "Onboarding started",
        eventName: "onboarding_started",
      },
      {
        name: "Onboarding completed",
        eventName: "onboarding_completed",
      },
      {
        name: "Placement completed",
        eventName: "placement_completed",
      },
      {
        name: "First mission started",
        eventName: "mission_started",
      },
      {
        name: "First mission completed",
        eventName: "mission_completed",
      },
    ],
  });
}

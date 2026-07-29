import {
  AlphaQaReport,
  LaunchBlocker,
  QaJourney,
} from "../domain/qa";

export function evaluateAlphaQa(input: {
  version: string;
  journeys: QaJourney[];
  knownBlockers: LaunchBlocker[];
}): AlphaQaReport {
  const passedJourneys = input.journeys.filter(
    (journey) =>
      journey.steps.length > 0 &&
      journey.steps.every(
        (step) => step.status === "passed"
      )
  ).length;

  const failedJourneys = input.journeys.filter(
    (journey) =>
      journey.steps.some(
        (step) => step.status === "failed"
      )
  ).length;

  const blockedJourneys = input.journeys.filter(
    (journey) =>
      journey.steps.some(
        (step) => step.status === "blocked"
      )
  ).length;

  const openBlockers = input.knownBlockers.filter(
    (blocker) =>
      blocker.status === "open" &&
      (blocker.severity === "blocker" ||
        blocker.severity === "critical")
  ).length;

  const incompleteRequiredJourney = input.journeys.some(
    (journey) =>
      journey.required &&
      !journey.steps.every(
        (step) => step.status === "passed"
      )
  );

  return {
    version: input.version,
    generatedAt: new Date().toISOString(),
    readyForExternalAlpha:
      openBlockers === 0 &&
      !incompleteRequiredJourney,
    totalJourneys: input.journeys.length,
    passedJourneys,
    failedJourneys,
    blockedJourneys,
    openBlockers,
    journeys: input.journeys,
    blockers: input.knownBlockers,
  };
}

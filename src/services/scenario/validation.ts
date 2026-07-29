import { ScenarioDefinition, ScenarioLanguageVariant } from "./types";

export type ScenarioValidationResult = {
  valid: boolean;
  errors: string[];
};

function validateVariant(
  language: "en" | "es",
  variant: ScenarioLanguageVariant
): string[] {
  const errors: string[] = [];
  const stepIds = new Set(variant.steps.map((step) => step.id));

  if (!variant.opening.trim()) {
    errors.push(`${language}: opening is required`);
  }

  if (variant.steps.length === 0) {
    errors.push(`${language}: at least one step is required`);
  }

  for (const step of variant.steps) {
    if (!step.id.trim()) {
      errors.push(`${language}: every step needs an id`);
    }

    if (!step.retryPrompt.trim()) {
      errors.push(`${language}/${step.id}: retryPrompt is required`);
    }

    if (step.responses.length === 0) {
      errors.push(`${language}/${step.id}: at least one response is required`);
    }

    for (const response of step.responses) {
      if (!response.reply.trim()) {
        errors.push(`${language}/${step.id}/${response.id}: reply is required`);
      }

      if (
        response.nextStepId &&
        !stepIds.has(response.nextStepId)
      ) {
        errors.push(
          `${language}/${step.id}/${response.id}: unknown nextStepId ${response.nextStepId}`
        );
      }

      if (!response.completeMission && !response.nextStepId) {
        errors.push(
          `${language}/${step.id}/${response.id}: response must advance or complete`
        );
      }

      if (response.rule.type === "regex") {
        try {
          new RegExp(response.rule.pattern, response.rule.flags);
        } catch {
          errors.push(
            `${language}/${step.id}/${response.id}: invalid regular expression`
          );
        }
      }
    }
  }

  return errors;
}

export function validateScenario(
  scenario: ScenarioDefinition
): ScenarioValidationResult {
  const errors: string[] = [];

  if (!/^\d{3}$/.test(scenario.missionIdPrefix)) {
    errors.push("missionIdPrefix must use three digits");
  }

  if (!scenario.title.trim()) {
    errors.push("title is required");
  }

  if (scenario.objectiveCount < 1) {
    errors.push("objectiveCount must be at least 1");
  }

  errors.push(...validateVariant("en", scenario.variants.en));
  errors.push(...validateVariant("es", scenario.variants.es));

  return {
    valid: errors.length === 0,
    errors,
  };
}

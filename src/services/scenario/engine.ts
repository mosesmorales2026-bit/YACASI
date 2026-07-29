import {
  MatchRule,
  ScenarioDefinition,
  ScenarioState,
  ScenarioTurnResult,
  SupportedLearningLanguage,
} from "./types";
import { validateScenario } from "./validation";

function normalize(value: string, caseSensitive = false) {
  const trimmed = value.trim();
  return caseSensitive ? trimmed : trimmed.toLocaleLowerCase();
}

function matchesRule(input: string, rule: MatchRule) {
  if (rule.type === "always") return true;

  if (rule.type === "regex") {
    try {
      return new RegExp(rule.pattern, rule.flags).test(input.trim());
    } catch {
      return false;
    }
  }

  const normalizedInput = normalize(input, rule.caseSensitive);
  const values = rule.values.map((value) =>
    normalize(value, rule.caseSensitive)
  );

  if (rule.type === "contains_all") {
    return values.every((value) => normalizedInput.includes(value));
  }

  return values.some((value) => normalizedInput.includes(value));
}

function appendUnique(current: string[], incoming: string[] = []) {
  return Array.from(new Set([...current, ...incoming]));
}

function renderTemplate(
  value: string,
  memory: Record<string, string>
) {
  return value.replace(/\{\{([a-zA-Z0-9_]+)\}\}/g, (_, key: string) =>
    memory[key] ?? `{{${key}}}`
  );
}

export function createScenarioState(
  scenario: ScenarioDefinition,
  learning: SupportedLearningLanguage
): ScenarioState {
  const validation = validateScenario(scenario);

  if (!validation.valid) {
    throw new Error(
      `Invalid scenario ${scenario.missionIdPrefix}: ${validation.errors.join(
        "; "
      )}`
    );
  }

  const firstStep = scenario.variants[learning].steps[0];

  return {
    currentStepId: firstStep.id,
    completed: false,
    completedObjectiveIds: [],
    evidenceTags: [],
    turnCount: 0,
    memory: {},
  };
}

export function getScenarioOpening(
  scenario: ScenarioDefinition,
  learning: SupportedLearningLanguage
) {
  return scenario.variants[learning].opening;
}

export function runScenarioTurn(
  scenario: ScenarioDefinition,
  learning: SupportedLearningLanguage,
  input: string,
  state: ScenarioState
): ScenarioTurnResult {
  const variant = scenario.variants[learning];

  if (state.completed) {
    return {
      reply: variant.completionReply,
      nextState: state,
    };
  }

  const step = variant.steps.find(
    (candidate) => candidate.id === state.currentStepId
  );

  if (!step) {
    return {
      reply: step?.retryPrompt ?? variant.completionReply,
      nextState: state,
    };
  }

  const trimmed = input.trim();

  if (!trimmed) {
    return {
      reply: step.retryPrompt,
      nextState: state,
    };
  }

  const matchedResponses = step.responses.filter((candidate) =>
    matchesRule(trimmed, candidate.rule)
  );

  const response =
    step.responseSelection === "random_match" && matchedResponses.length > 1
      ? matchedResponses[Math.floor(Math.random() * matchedResponses.length)]
      : matchedResponses[0];

  if (!response) {
    return {
      reply: step.retryPrompt,
      nextState: {
        ...state,
        turnCount: state.turnCount + 1,
      },
    };
  }

  const nextMemory = {
    ...state.memory,
    ...(response.memoryUpdates ?? {}),
  };

  return {
    reply: renderTemplate(response.reply, nextMemory),
    matchedResponseId: response.id,
    nextState: {
      currentStepId:
        response.nextStepId ?? state.currentStepId,
      completed: response.completeMission ?? false,
      completedObjectiveIds: appendUnique(
        state.completedObjectiveIds,
        response.objectiveIds
      ),
      evidenceTags: appendUnique(
        state.evidenceTags,
        response.evidenceTags
      ),
      turnCount: state.turnCount + 1,
      memory: nextMemory,
    },
  };
}

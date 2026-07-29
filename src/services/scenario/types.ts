export type SupportedLearningLanguage = "en" | "es";

export type ScenarioSpeaker =
  | "guide"
  | "friend"
  | "staff"
  | "cashier"
  | "coworker"
  | "local";

export type MatchRule =
  | {
      type: "contains_any";
      values: string[];
      caseSensitive?: boolean;
    }
  | {
      type: "contains_all";
      values: string[];
      caseSensitive?: boolean;
    }
  | {
      type: "regex";
      pattern: string;
      flags?: string;
    }
  | {
      type: "always";
    };

export type ScenarioResponse = {
  id: string;
  rule: MatchRule;
  reply: string;
  nextStepId?: string;
  completeMission?: boolean;
  objectiveIds?: string[];
  evidenceTags?: string[];
  memoryUpdates?: Record<string, string>;
};

export type ScenarioStep = {
  id: string;
  prompt?: string;
  retryPrompt: string;
  responses: ScenarioResponse[];
  responseSelection?: "first_match" | "random_match";
};

export type ScenarioLanguageVariant = {
  opening: string;
  inputPlaceholder: string;
  completionReply: string;
  steps: ScenarioStep[];
};

export type ScenarioDefinition = {
  missionIdPrefix: string;
  title: string;
  speaker: ScenarioSpeaker;
  estimatedMinutes: number;
  xp: number;
  objectiveCount: number;
  variants: Record<SupportedLearningLanguage, ScenarioLanguageVariant>;
};

export type ScenarioState = {
  currentStepId: string;
  completed: boolean;
  completedObjectiveIds: string[];
  evidenceTags: string[];
  turnCount: number;
  memory: Record<string, string>;
};

export type ScenarioTurnResult = {
  reply: string;
  nextState: ScenarioState;
  matchedResponseId?: string;
};

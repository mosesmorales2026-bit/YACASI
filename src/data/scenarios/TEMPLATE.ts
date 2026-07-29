import { ScenarioDefinition } from "../../services/scenario/types";

export const missionXXXScenario: ScenarioDefinition = {
  missionIdPrefix: "XXX",
  title: "Mission Title",
  speaker: "guide",
  estimatedMinutes: 5,
  xp: 125,
  objectiveCount: 3,
  variants: {
    es: {
      opening: "Spanish opening prompt.",
      inputPlaceholder: "Responde en español…",
      completionReply: "¡Misión completada!",
      steps: [
        {
          id: "objective_one",
          retryPrompt: "Spanish retry prompt.",
          responses: [
            {
              id: "valid_response",
              rule: {
                type: "contains_any",
                values: ["accepted phrase", "accepted variation"],
              },
              reply: "Spanish response.",
              nextStepId: "objective_two",
              objectiveIds: ["objective_one"],
              evidenceTags: ["skill_tag"],
            },
          ],
        },
      ],
    },
    en: {
      opening: "English opening prompt.",
      inputPlaceholder: "Answer in English…",
      completionReply: "Mission complete!",
      steps: [
        {
          id: "objective_one",
          retryPrompt: "English retry prompt.",
          responses: [
            {
              id: "valid_response",
              rule: {
                type: "contains_any",
                values: ["accepted phrase", "accepted variation"],
              },
              reply: "English response.",
              nextStepId: "objective_two",
              objectiveIds: ["objective_one"],
              evidenceTags: ["skill_tag"],
            },
          ],
        },
      ],
    },
  },
};

const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const demo = {
  learnerId: "demo-learner",
  date: "2026-07-29",
  targetMinutes: 18,
  focusDimensions: [
    "vocabulary",
    "pronunciation"
  ],
  recommendations: [
    {
      recommendationType: "review",
      referenceId: "travel-airport-004",
      rationale:
        "This vocabulary item is due for spaced review.",
      priority: 100,
      estimatedMinutes: 4
    },
    {
      recommendationType: "pronunciation",
      referenceId: "english-th-sound",
      rationale:
        "Recent evidence shows a recurring pronunciation weakness.",
      priority: 90,
      estimatedMinutes: 6
    },
    {
      recommendationType: "mission",
      referenceId: "mission-031",
      rationale:
        "This mission advances the active practical-learning pathway.",
      priority: 80,
      estimatedMinutes: 8
    }
  ],
  memoryControls: {
    memoryEnabled: true,
    allowConversationSummaries: true,
    allowWeaknessTracking: true
  },
  warning:
    "This is deterministic demonstration data, not a production learner profile."
};

fs.writeFileSync(
  path.join(
    root,
    "docs/TASK082_PERSONALIZATION_DEMO.json"
  ),
  JSON.stringify(demo, null, 2)
);

console.log(JSON.stringify(demo, null, 2));

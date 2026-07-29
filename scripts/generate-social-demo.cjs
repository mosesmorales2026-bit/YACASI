const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const demo = {
  learnerId: "demo-learner",
  level: {
    totalXp: 780,
    level: 6,
    currentLevelXp: 110,
    nextLevelXp: 250
  },
  streak: {
    currentStreak: 9,
    longestStreak: 18,
    freezeBalance: 1
  },
  achievements: [
    {
      achievementId: "first_mission",
      progress: 1,
      earned: true
    },
    {
      achievementId: "seven_day_streak",
      progress: 7,
      earned: true
    },
    {
      achievementId: "fifty_words",
      progress: 31,
      earned: false
    }
  ],
  challenge: {
    title: "Practice 60 minutes",
    progress: 35,
    target: 60,
    percent: 58
  },
  accountability: {
    visibility: "invite_only",
    memberAliasesOnly: true,
    shareStreak: false,
    shareWeeklyProgress: false,
    directMessages: false
  },
  warning:
    "This is deterministic demonstration data, not production community data."
};

fs.writeFileSync(
  path.join(
    root,
    "docs/TASK083_SOCIAL_DEMO.json"
  ),
  JSON.stringify(demo, null, 2)
);

console.log(JSON.stringify(demo, null, 2));

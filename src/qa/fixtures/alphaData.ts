export const alphaMissionFixture = {
  missionId: "056",
  sequence: 56,
  title: "Handling a workplace issue",
  score: 92,
  xpEarned: 50,
};

export const alphaVocabularyFixture = [
  {
    term: "deadline",
    translation: "fecha límite",
    masteryScore: 0.35,
    due: true,
  },
  {
    term: "schedule",
    translation: "horario",
    masteryScore: 0.75,
    due: false,
  },
];

export const alphaConversationFixture = {
  scenario: "Ask a supervisor for clarification",
  learnerMessage: "Can you explain me the schedule?",
  correctedMessage: "Can you explain the schedule to me?",
};

export const alphaOfflineFixture = {
  cachedMissionCount: 3,
  pendingSyncCount: 2,
  failedSyncCount: 0,
};

import {
  AnalyticsEvent,
  ProductHealthSummary,
} from "../../domain/analytics";

function userSet(
  events: AnalyticsEvent[],
  name: AnalyticsEvent["name"]
): Set<string> {
  return new Set(
    events
      .filter((event) => event.name === name)
      .map(
        (event) =>
          event.learnerId ?? event.anonymousId
      )
  );
}

function ratio(
  numerator: number,
  denominator: number
): number {
  return denominator > 0 ? numerator / denominator : 0;
}

export function calculateProductHealth(
  events: AnalyticsEvent[],
  retainedLearners = 0,
  eligibleForRetention = 0
): ProductHealthSummary {
  const activeLearners = new Set(
    events.map(
      (event) =>
        event.learnerId ?? event.anonymousId
    )
  ).size;

  const onboardingStarted = userSet(
    events,
    "onboarding_started"
  );
  const onboardingCompleted = userSet(
    events,
    "onboarding_completed"
  );
  const placementStarted = userSet(
    events,
    "placement_started"
  );
  const placementCompleted = userSet(
    events,
    "placement_completed"
  );
  const missionStarted = userSet(
    events,
    "mission_started"
  );
  const missionCompleted = userSet(
    events,
    "mission_completed"
  );
  const practiceStarted = userSet(
    events,
    "daily_practice_started"
  );
  const practiceCompleted = userSet(
    events,
    "daily_practice_completed"
  );
  const conversationStarted = userSet(
    events,
    "ai_conversation_started"
  );
  const conversationCompleted = userSet(
    events,
    "ai_conversation_completed"
  );
  const speechStarted = userSet(
    events,
    "speech_recording_started"
  );
  const speechCompleted = userSet(
    events,
    "speech_assessment_completed"
  );
  const paywallViewed = userSet(
    events,
    "paywall_viewed"
  );
  const subscribed = userSet(
    events,
    "subscription_started"
  );

  const syncEvents = events.filter(
    (event) => event.name === "sync_completed"
  );
  const syncProcessed = syncEvents.reduce(
    (sum, event) =>
      sum + Number(event.properties.processed ?? 0),
    0
  );
  const syncCompleted = syncEvents.reduce(
    (sum, event) =>
      sum + Number(event.properties.completed ?? 0),
    0
  );

  return {
    activeLearners,
    newLearners: onboardingCompleted.size,
    onboardingCompletionRate: ratio(
      onboardingCompleted.size,
      onboardingStarted.size
    ),
    placementCompletionRate: ratio(
      placementCompleted.size,
      placementStarted.size
    ),
    missionStartToCompleteRate: ratio(
      missionCompleted.size,
      missionStarted.size
    ),
    dailyPracticeCompletionRate: ratio(
      practiceCompleted.size,
      practiceStarted.size
    ),
    sevenDayRetentionRate: ratio(
      retainedLearners,
      eligibleForRetention
    ),
    aiConversationCompletionRate: ratio(
      conversationCompleted.size,
      conversationStarted.size
    ),
    pronunciationCompletionRate: ratio(
      speechCompleted.size,
      speechStarted.size
    ),
    paywallConversionRate: ratio(
      subscribed.size,
      paywallViewed.size
    ),
    offlineSyncSuccessRate: ratio(
      syncCompleted,
      syncProcessed
    ),
  };
}

import {
  ChallengeProgress,
  LearningChallenge,
} from "../domain/gamification";

export function isChallengeActive(
  challenge: LearningChallenge,
  today: string
): boolean {
  return (
    challenge.status === "active" &&
    today >= challenge.startDate &&
    today <= challenge.endDate
  );
}

export function updateChallengeProgress(input: {
  challenge: LearningChallenge;
  progress: ChallengeProgress;
  increment: number;
}): ChallengeProgress {
  const nextProgress = Math.min(
    input.challenge.targetValue,
    input.progress.progress +
      Math.max(0, input.increment)
  );

  return {
    ...input.progress,
    progress: nextProgress,
    completedAt:
      nextProgress >=
      input.challenge.targetValue
        ? input.progress.completedAt ??
          new Date().toISOString()
        : undefined,
  };
}

export function challengeCompletionPercent(
  challenge: LearningChallenge,
  progress: ChallengeProgress
): number {
  if (challenge.targetValue <= 0) {
    return 0;
  }

  return Math.min(
    100,
    Math.round(
      (progress.progress /
        challenge.targetValue) *
        100
    )
  );
}

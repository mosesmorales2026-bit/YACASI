import {
  SkillDimension,
  SkillSignal,
} from "../domain/personalization";

export interface PracticeEvidence {
  dimension: SkillDimension;
  skillKey: string;
  correct: boolean;
  confidence?: number;
  responseTimeMs?: number;
  occurredAt: string;
}

export function buildSkillSignals(
  learnerId: string,
  evidence: PracticeEvidence[]
): SkillSignal[] {
  const grouped = new Map<
    string,
    PracticeEvidence[]
  >();

  for (const item of evidence) {
    const key = `${item.dimension}:${item.skillKey}`;
    grouped.set(key, [
      ...(grouped.get(key) ?? []),
      item,
    ]);
  }

  return [...grouped.entries()].map(
    ([key, items]) => {
      const [dimension, skillKey] = key.split(":");
      const correctCount = items.filter(
        (item) => item.correct
      ).length;
      const score =
        items.length > 0
          ? correctCount / items.length
          : 0;

      const confidence = Math.min(
        1,
        0.25 + items.length * 0.1
      );

      const lastObservedAt = [...items]
        .sort((a, b) =>
          b.occurredAt.localeCompare(a.occurredAt)
        )[0].occurredAt;

      return {
        learnerId,
        dimension: dimension as SkillDimension,
        skillKey,
        score,
        confidence,
        evidenceCount: items.length,
        lastObservedAt,
      };
    }
  );
}

export function identifyWeaknesses(
  signals: SkillSignal[],
  threshold = 0.72
): SkillSignal[] {
  return signals
    .filter(
      (signal) =>
        signal.score < threshold &&
        signal.confidence >= 0.45
    )
    .sort((a, b) => {
      const severityA =
        (1 - a.score) * a.confidence;
      const severityB =
        (1 - b.score) * b.confidence;
      return severityB - severityA;
    });
}

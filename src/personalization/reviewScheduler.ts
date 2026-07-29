export interface ReviewItem {
  id: string;
  ease: number;
  intervalDays: number;
  repetitions: number;
  nextReviewAt: string;
}

export function scheduleNextReview(input: {
  item: ReviewItem;
  quality: 0 | 1 | 2 | 3 | 4 | 5;
  reviewedAt: string;
}): ReviewItem {
  const { item, quality, reviewedAt } = input;

  let ease = item.ease || 2.5;
  let repetitions = item.repetitions;
  let intervalDays = item.intervalDays;

  if (quality < 3) {
    repetitions = 0;
    intervalDays = 1;
  } else {
    if (repetitions === 0) {
      intervalDays = 1;
    } else if (repetitions === 1) {
      intervalDays = 3;
    } else {
      intervalDays = Math.max(
        1,
        Math.round(intervalDays * ease)
      );
    }

    repetitions += 1;
  }

  ease = Math.max(
    1.3,
    ease +
      (0.1 -
        (5 - quality) *
          (0.08 + (5 - quality) * 0.02))
  );

  const next = new Date(reviewedAt);
  next.setUTCDate(
    next.getUTCDate() + intervalDays
  );

  return {
    ...item,
    ease: Number(ease.toFixed(2)),
    intervalDays,
    repetitions,
    nextReviewAt: next.toISOString(),
  };
}

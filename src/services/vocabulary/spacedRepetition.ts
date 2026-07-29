export type RecallRating = 0|1|2|3|4|5;
export interface ReviewSchedule { intervalDays: number; easeFactor: number; repetitions: number; }
export function scheduleNextReview(current: ReviewSchedule, rating: RecallRating): ReviewSchedule {
  if (rating < 3) return { intervalDays:1, easeFactor:Math.max(1.3,current.easeFactor-.2), repetitions:0 };
  const repetitions=current.repetitions+1;
  const intervalDays=repetitions===1?1:repetitions===2?6:Math.max(1,Math.round(current.intervalDays*current.easeFactor));
  const easeFactor=Math.max(1.3,current.easeFactor+(0.1-(5-rating)*(0.08+(5-rating)*0.02)));
  return { intervalDays,easeFactor,repetitions };
}

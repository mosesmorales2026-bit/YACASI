# Vocabulary Integration Guide

## Build the mission index

Run:

```bash
npm run build:vocabulary
```

## Load a review queue

```ts
const mastery = await listVocabularyMastery(learnerId);
const queue = buildVocabularyReviewQueue("en", mastery);
```

## Record a review

```ts
await recordVocabularyReview(
  learnerId,
  vocabularyId,
  existingMastery,
  4
);
```

Apply migration:

`supabase/migrations/005_vocabulary_review_queue.sql`

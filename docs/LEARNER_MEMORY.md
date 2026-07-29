# Learner Memory & Adaptive Profile — Task 018

Task 018 gives YACASI persistent local learner memory.

## Stored profile
- total XP
- completed missions
- accumulated Learning Observations
- skill-by-skill evidence
- independent vs assisted success
- confidence score
- current skill status
- recommended next practice

## Skill status
- new
- developing
- strong

YACASI does not mark a skill strong from one success.

Alpha requires repeated independent evidence before a skill can become strong.

## Confidence scoring
Current Alpha weighting:
- independent success: +25
- assisted success: +14
- needs-practice evidence: -10
- score bounded from 0–100

This is an initial transparent heuristic, not a permanent pedagogical formula.

## Persistence
The profile is saved locally using AsyncStorage.

This means the learner's evidence can survive app restarts without requiring a paid backend during Alpha.

## Adaptive recommendation
YACASI ranks weak/new skills and recommends up to three next-practice targets.

This creates the first complete adaptive loop:

Conversation
→ Mission
→ Review
→ Learning Observation
→ Persistent Learner Profile
→ Next Practice Recommendation

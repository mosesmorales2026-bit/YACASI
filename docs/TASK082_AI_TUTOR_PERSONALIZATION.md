# Task 082 — AI Tutor Personalization

## Implemented

- Learner goals and preferences
- Long-term tutor memory model
- Memory sensitivity classification
- Restricted-memory rejection
- Memory expiration rules
- Memory export and deletion controls
- Skill-signal aggregation
- Weakness detection
- Spaced-review scheduling
- Adaptive daily-practice planning
- Conversation summary generation
- Durable-memory extraction rules
- Coaching profiles
- Prompt orchestration
- Personalized-plan repository
- Learner memory settings screen
- Daily-plan preview screen
- Database migration and RLS
- Server-side generation contract
- Automated validation

## Product decision

YACASI memory is learner-controlled. The learner can disable memory, disable
conversation summaries, disable weakness tracking, export remembered data, and
delete it.

The tutor must not store restricted personal information. Sensitive information
is excluded or generalized before entering prompts. Personalization should be
based on demonstrated learning behavior, explicit goals, and preferences—not
unsupported personality or identity assumptions.

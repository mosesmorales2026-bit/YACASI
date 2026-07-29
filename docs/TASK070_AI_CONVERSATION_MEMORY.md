# Task 070 — AI Conversation Orchestration, Corrections, and Learner Memory

## Implemented

- Persistent conversation sessions
- Persistent learner and assistant messages
- AI conversation provider contract
- Deterministic Alpha conversation provider
- Structured grammar, vocabulary, fluency, pronunciation, task, and register corrections
- Correction explanations in English and Spanish
- Persistent learner memories
- Goal and personal-context extraction
- Memory retrieval and usage tracking
- Conversation weakness signals
- Integration with learning weaknesses
- Integration with subscription conversation limits
- Conversation session summaries
- Conversation scoring
- React hook and conversation screen
- Supabase tables and row-level security
- Automated validation

## Conversation turn flow

1. Check the learner's daily AI conversation entitlement.
2. Create a persistent session.
3. Load prior messages and learner memories.
4. Persist the learner message.
5. Generate an assistant reply and structured corrections.
6. Persist the assistant reply.
7. Save corrections.
8. Save new learner memories.
9. Update weakness signals.
10. Mark retrieved memories as used.

## Alpha limitation

The included provider is deterministic and safe for local Alpha validation.
Before public release, replace it with a production AI provider that returns
the same structured response contract.

# Task 075 — Support Center, Feedback, Bug Reports, and Account Deletion

## Implemented

- Bilingual support FAQ foundation
- Persistent support tickets
- Ticket types and status tracking
- General, billing, technical, content, privacy, and bug-report categories
- Optional diagnostic context
- Privacy-safe diagnostic sanitization
- Learner feedback submissions
- Rating capture
- Previous support-request history
- Account deletion request workflow
- Explicit DELETE confirmation
- Deletion status tracking
- Deletion request cancellation
- Supabase support, feedback, and deletion tables
- Row-level security
- Account-deletion Edge Function contract
- Automated validation

## Diagnostic privacy

Optional diagnostics include:

- app version
- device model
- operating system
- locale and timezone
- network state
- last route
- pending and failed synchronization counts

Diagnostics do not include:

- raw speech recordings
- conversation messages
- passwords
- authentication tokens
- payment details

## Account deletion

The Alpha implements the learner-facing request and cancellation workflow.
The included Edge Function is intentionally a deployment contract rather than
a destructive production executor. Final deletion requires identity
verification, a defined grace period, entitlement handling, ordered data
removal, and deletion of the authentication user last.

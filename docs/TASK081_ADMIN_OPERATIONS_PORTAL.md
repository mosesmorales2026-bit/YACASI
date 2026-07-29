# Task 081 — Admin Operations Portal

## Implemented

- Four-role admin access model
- Permission matrix
- Audited admin action catalog
- Learner search contract
- Learner account summary
- Subscription and entitlement review
- Support-case console
- Support status-transition rules
- Account-deletion review visibility
- Business KPI definitions
- KPI snapshot screen
- Admin audit event persistence
- Admin and KPI database migration
- Non-privileged Edge Function contract
- Automated validation

## Security decision

The mobile client does not receive privileged service credentials. Learner
search, entitlement review, exports, support changes, and deletion operations
must execute through verified server-side functions.

Every sensitive view or action must record the admin actor, target, reason, and
time. Entitlement changes are requests, not silent client-side edits.

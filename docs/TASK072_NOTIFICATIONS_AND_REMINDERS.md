# Task 072 — Notifications, Streak Reminders, and Daily Practice Scheduling

## Implemented

- Notification preference domain model
- Expo notification permission flow
- Local notification scheduling
- Push-token retrieval contract
- Daily practice reminders
- Streak-risk reminders
- Vocabulary review reminders
- Weekly progress reminder support
- Quiet-hours suppression
- Already-practiced suppression
- No-streak-risk suppression
- Nothing-due suppression
- English and Spanish notification copy
- Persistent notification preferences
- Delivery-log database foundation
- Notification settings screen
- App bootstrap helper
- Automated validation

## Default behavior

- Daily practice reminder: 7:00 PM local time
- Quiet hours: 10:00 PM–8:00 AM
- Streak protection: enabled
- Vocabulary review reminders: enabled
- Weekly progress reminders: enabled

## Scheduling safety

Notifications are suppressed when:

- notifications are disabled
- the learner already practiced
- there is no active streak at risk
- no vocabulary is due
- the chosen time falls inside quiet hours

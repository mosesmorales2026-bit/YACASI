# Task 065 — Persistent Progress, XP, Streaks, Achievements, and Dashboard

## Implemented

- Mission completion persistence
- Mission attempt tracking
- Best score and XP preservation
- Total XP aggregation
- Current and longest streak logic
- Persistent learner statistics
- Automatic achievement evaluation
- Achievement unlock persistence
- Unit completion detection
- Current mission advancement
- Real dashboard aggregation
- Dashboard React hook
- Database-backed dashboard screen
- Profile total synchronization trigger
- Automated validation

## Completion flow

1. Save the mission result.
2. Reload all completed missions.
3. Recalculate total XP.
4. Update the current and longest streak.
5. Detect fully completed units.
6. Evaluate achievements.
7. Persist newly unlocked achievements.
8. Advance the learner to the next mission.
9. Return updated progress for the completion screen.

## Dashboard data

The dashboard now uses persistent account data for:

- total XP
- current streak
- longest streak
- completed mission count
- completion percentage
- average mission score
- current mission
- recent achievements
- recent completed missions

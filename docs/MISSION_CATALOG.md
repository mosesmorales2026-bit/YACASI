# Task 020 — Mission Catalog & Adaptive Mission Selection

YACASI now has a mission catalog instead of a single hard-coded activity.

## Alpha catalog
For both Spanish and English:
- 001 Meet your guide
- 002 Order a Coffee
- 003 Meet a Friend
- 004 Find the Restroom

Mission 004 is intentionally locked behind prerequisite progress.

## Adaptive ranking
The recommendation engine scores missions using:
- whether the mission is unlocked
- whether it is new or repeated
- the mission's skill focus
- learner confidence in those skills
- needs-practice evidence

The learner is not forced to take the top recommendation. Unlocked missions remain selectable.

## Important implementation boundary
Mission 001 is fully interactive.

Missions 002–004 are catalog/content shells at Task 020. The app does not pretend those conversations are implemented. Their interactive conversation engines come next.

This keeps the Alpha architecture honest while establishing the adaptive curriculum system.

# Task 027 — Reusable Scenario Template Engine

YACASI now has a data-driven engine for interactive missions.

## Previous pattern
Each mission required:
- a custom state type
- a custom conversation engine
- a custom React Native screen
- custom routing
- repeated completion plumbing

That approach works for prototypes, but it is too expensive for a 36-mission A1 catalog.

## New pattern
Each future mission primarily needs:
1. one ScenarioDefinition data file
2. registration in the scenario registry
3. optional mission-specific review rules

The shared engine handles:
- state transitions
- response matching
- retries
- objectives
- evidence tags
- completion
- XP routing
- transcripts
- bilingual variants
- shared mission UI

## Supported match rules
- contains_any
- contains_all
- regex
- always

## Built-in validation
The validator checks:
- three-digit mission prefix
- required titles and openings
- at least one step
- retry prompts
- valid next-step references
- valid regular expressions
- every response advances or completes

## Proof of concept
Mission 004 has been migrated into the reusable template format.

The older Mission 004 engine and screen remain in the project as a fallback, but catalog routing now sends Mission 004 through the shared Scenario Mission screen.

## Honest limitation
This is still a deterministic Alpha engine.

It recognizes defined variations rather than understanding unlimited natural speech. Later, the AI router can use the same ScenarioDefinition as structured context and classify flexible learner responses while preserving the mission's objectives and safety boundaries.

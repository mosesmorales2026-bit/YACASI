# Adding a New YACASI Scenario

1. Copy `src/data/scenarios/TEMPLATE.ts`.
2. Rename it for the mission, such as `mission005.ts`.
3. Set the three-digit mission prefix.
4. Write Spanish and English variants.
5. Define steps, retry prompts, accepted responses, and evidence tags.
6. Import the scenario into `src/services/scenario/registry.ts`.
7. Add it to `scenarioRegistry`.
8. Change the catalog entry from `planned` to `available`.
9. Set `interactive: true`.
10. Add optional review rules for mission-specific corrections.

No new mission screen or state-machine file is required.

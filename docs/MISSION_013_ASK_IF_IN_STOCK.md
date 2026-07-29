# Task 037 — Mission 013: Ask if Something Is in Stock

Mission 013 teaches learners to handle uncertain product availability.

## Randomized availability outcomes
Each new mission run can produce one of five valid outcomes:
1. Sold out
2. Possibly available in the back room
3. Restocking tomorrow
4. Product discontinued
5. One item left

## Conversation memory
The scenario engine now supports lightweight memory. Mission 013 stores the requested product as `requestedItem` and reuses it in later replies.

Example:
- Learner asks about a coffee maker.
- Later the employee says, “I can help you find a similar coffee maker,” instead of using a generic word such as “item.”

## Objectives
1. Ask whether a product is in stock
2. Respond to the availability result
3. Ask a relevant follow-up
4. State a price or warranty preference and close politely

## Engine additions
- `ScenarioState.memory`
- `ScenarioResponse.memoryUpdates`
- `ScenarioStep.responseSelection`
- `random_match` selection mode
- `{{memoryKey}}` reply templates

## Spanish target language
- ¿Tienen esta cafetera disponible?
- ¿Puede revisar en el almacén?
- ¿Cuándo tendrán más?
- ¿Tiene otro modelo parecido?
- Prefiero una más barata.

## English target language
- Do you have this coffee maker in stock?
- Could you check the back?
- When will you have more?
- Do you have a similar model?
- I'd prefer a cheaper one.

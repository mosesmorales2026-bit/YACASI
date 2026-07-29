# YACASI AI Architecture

## Rule
The mobile app never calls an AI provider directly.

Client
→ YACASI AI Router client service
→ Supabase Edge Function `yacasi-ai`
→ configured provider
→ response

## Why
- Provider API keys stay server-side.
- Providers/models can be replaced without changing app screens.
- Rate limiting, moderation, logging, budgets, and entitlements can later be centralized.
- Local deterministic mission logic remains available if remote AI fails.

## Alpha 0.1 capability
`generateCharacterResponse()`

## Current sample provider
OpenAI through the Responses API.

The server reads:
- `YACASI_AI_PROVIDER`
- `OPENAI_API_KEY`
- `YACASI_TEXT_MODEL`

The mobile app only reads:
- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`

## Important hybrid design
AI controls Sofia's natural wording.
The deterministic mission engine controls mission state and validates whether objectives were actually completed.

This prevents a generative model from accidentally declaring a mission complete simply because its wording drifted.

## Fallback
If:
- Supabase values are missing,
- the Edge Function is unavailable,
- the provider rejects a request,
- the AI key is missing,

the app automatically uses the Task 011 local conversation logic.

## Future providers
Additional provider adapters can be added inside the Edge Function router without changing the mobile API contract.

# YACASI AI Setup — Task 012

The source code is ready for a real AI connection, but no credentials are included.

## 1. Create a Supabase project
Create a project and install/configure the Supabase CLI when you are ready to deploy.

## 2. Deploy the function
Deploy:
`supabase/functions/yacasi-ai`

## 3. Add server secrets
Configure these on Supabase:
- YACASI_AI_PROVIDER=openai
- OPENAI_API_KEY=your provider API key
- YACASI_TEXT_MODEL=gpt-5.6-luna

Never put OPENAI_API_KEY in `.env` used by Expo.

## 4. Add client configuration
Copy `.env.example` to `.env` and fill:
- EXPO_PUBLIC_SUPABASE_URL
- EXPO_PUBLIC_SUPABASE_ANON_KEY

## 5. Run YACASI
When those values are present, the app attempts the remote AI first.
If anything fails, it falls back to the local Task 011 engine.

## Production hardening later
Before public launch add:
- authenticated users
- per-user rate limits
- spending/budget controls
- request logging
- abuse prevention/moderation
- server-side entitlement checks
- retries/timeouts
- privacy/data-retention rules

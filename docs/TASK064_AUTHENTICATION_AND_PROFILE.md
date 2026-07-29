# Task 064 — Supabase Authentication and Persistent Learner Profile

## Implemented

- Supabase client for Expo and React Native
- AsyncStorage-backed session persistence
- Email/password sign-up
- Email/password sign-in
- Sign-out and password reset support
- Authentication state provider
- Persistent learner profile repository
- Onboarding draft persistence
- Onboarding completion and profile upsert
- Root app provider wrapper
- Expo Router sign-in and sign-up screens
- Auth-to-profile database trigger
- Environment variable template
- Friendly authentication error handling
- Form validation
- Automated structural validation

## Authentication flow

1. A learner creates an account.
2. Supabase creates the auth user.
3. The database trigger creates a learner profile.
4. The app loads and persists the session through AsyncStorage.
5. AuthProvider listens for session changes.
6. The learner profile is retrieved under row-level security.
7. Missing onboarding details can be saved and upserted after onboarding.

## Required external setup

Create a Supabase project and set:

- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`

Then apply both migrations in the `supabase/migrations` directory.

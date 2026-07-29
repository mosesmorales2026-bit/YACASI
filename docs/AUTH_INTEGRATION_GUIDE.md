# Auth Integration Guide

## 1. Install packages

Run:

```bash
npm install
```

## 2. Configure environment

Copy `.env.example` to `.env` and add the public Supabase URL and anonymous key.

Never place the Supabase service-role key in the mobile application.

## 3. Apply database migrations

Apply:

1. `001_alpha_product_foundation.sql`
2. `002_auth_profile_trigger.sql`

## 4. Wrap the app

Wrap the existing root layout with `AppProviders`.

Example:

```tsx
import { Slot } from "expo-router";
import { AppProviders } from "../src/providers/AppProviders";

export default function RootLayout() {
  return (
    <AppProviders>
      <Slot />
    </AppProviders>
  );
}
```

## 5. Route based on auth state

Use `useAuth()` and `resolveAuthDestination()` to send learners to:

- Sign in when no session exists
- Onboarding when a session exists but a profile is incomplete
- Main tabs when authentication and profile setup are complete

## Security

- Sessions persist through AsyncStorage.
- Supabase row-level security limits learners to their own records.
- Service-role credentials must remain server-side.

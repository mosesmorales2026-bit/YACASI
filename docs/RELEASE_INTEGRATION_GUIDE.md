# Release Integration Guide

1. Copy `.env.example` into environment-specific secret management.
2. Never place a Supabase service-role key in the mobile client.
3. Apply `supabase/migrations/015_crash_reporting.sql`.
4. Wrap the app tree in `AppErrorBoundary`.
5. Call `installGlobalCrashHandlers()` during application startup.
6. Replace all example legal and support URLs.
7. Configure EAS secrets for preview and production.
8. Configure RevenueCat, App Store Connect, and Google Play products.
9. Replace deterministic speech with the production provider.
10. Complete the account-deletion executor.
11. Configure APNs and FCM.
12. Complete all store-readiness checklist items.

Run:

```bash
node scripts/validate-environment.cjs
npm run validate:release
npm run validate:alpha
```

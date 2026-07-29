# Task 077 — Release Configuration, Crash Reporting, and Store Readiness

## Implemented

- Development, preview, and production environment model
- Required environment-variable validation
- Production speech-provider safety gate
- Production RevenueCat-key safety gate
- Expo application configuration
- EAS development, preview, and production profiles
- OTA update and runtime-version configuration
- Crash-report persistence
- Token and email redaction
- React error boundary
- Global JavaScript crash-handler contract
- Release-readiness gate evaluator
- Internal release-readiness screen
- English and Spanish store metadata
- Store-submission checklist
- Supabase crash-report migration
- Automated environment and release validation

## Important release blockers

This package does not claim the application is ready for public submission.
The release dashboard intentionally starts with unresolved gates for:

- production credentials
- legal and support URLs
- subscriptions
- speech provider
- push credentials
- account deletion
- migrations
- accessibility review
- localization review
- store metadata and screenshots

These must be completed and verified with real production services.

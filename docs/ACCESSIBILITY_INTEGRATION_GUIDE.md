# Accessibility Integration Guide

Apply:

`supabase/migrations/014_accessibility_preferences.sql`

Wrap the authenticated application tree with:

```tsx
<AccessibilityProvider>
  <AppRoutes />
</AccessibilityProvider>
```

Use the shared components:

```tsx
<AccessibleText size="title">Mission complete</AccessibleText>

<AccessibleButton
  label="Continue"
  hint="Moves to the next mission"
  onPress={handleContinue}
/>
```

Open accessibility settings at:

`/settings/accessibility`

Run:

```bash
node scripts/audit-localization.cjs
npm run validate:accessibility
```

Before public release, migrate remaining screens to the shared UI primitives
and complete manual VoiceOver, TalkBack, keyboard, switch-control, and
large-text testing on real devices.

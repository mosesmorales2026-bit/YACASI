# Daily Practice Integration Guide

Apply `supabase/migrations/007_daily_practice_and_weaknesses.sql`.

Capture weaknesses after mission review with `recordWeaknessSignals()`. Load or create today's plan with `getOrCreateDailyPractice()`. Mark each activity complete with `completePracticeActivity()`.

The current Alpha plan is deterministic and transparent. A future AI layer can generate richer activity content while retaining these recommendation and persistence rules.

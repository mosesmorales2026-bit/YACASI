# Support and Account Deletion Integration Guide

Apply:

`supabase/migrations/013_support_feedback_and_deletion.sql`

Support center:

`/support`

Feedback:

`/support/feedback`

Account deletion:

`/settings/delete-account`

Deploy the account-deletion function only after implementing:

1. identity verification
2. a documented cancellation or grace period
3. entitlement and subscription handling
4. ordered deletion or anonymization
5. audit receipt storage
6. authentication-account deletion last

The app should clearly distinguish requesting deletion from immediate
completion.

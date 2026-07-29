# Task 066 — Subscription Upgrade Flow, Entitlement Gating, and Usage Limits

## Implemented

- Free, Pro, and organization plan definitions
- Pro pricing at $14.99 monthly or $119.99 annually
- Daily mission usage tracking
- Daily AI conversation usage tracking
- Mission-start access decisions
- AI-conversation access decisions
- Premium feature entitlement checks
- Subscription status persistence
- Upgrade and paywall screens
- Billing provider contract
- Mock billing provider for Alpha testing
- Subscription and usage database tables
- Profile subscription-tier synchronization
- Automated validation

## Free plan limits

- 1 mission per day
- 3 AI conversations per day
- Daily practice
- Basic review

## YACASI Pro

- Unlimited missions
- Unlimited AI conversations
- Pronunciation coach
- Advanced review
- Progress analytics
- Certificates

## Important

The Alpha package includes a mock billing provider. Production launch still
requires a real billing integration such as RevenueCat or Stripe and secure
server-side webhook handling.

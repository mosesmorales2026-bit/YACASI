# Task 074 — Analytics Events, Learning Funnels, and Product Health

## Implemented

- Analytics event domain model
- Central event taxonomy
- Required-property validation
- Product and learning analytics consent
- Durable analytics event storage
- Offline analytics event queuing
- Activation funnel calculation
- Product-health KPI calculation
- Dashboard query repository
- Admin product-health screen
- Privacy and analytics settings screen
- Supabase analytics tables
- Product-health SQL function
- Row-level security
- Automated validation

## Core metrics

- active learners
- new learners
- onboarding completion
- placement completion
- mission start-to-complete
- daily practice completion
- seven-day retention
- AI conversation completion
- pronunciation completion
- paywall conversion
- offline sync success

## Privacy model

Learners can separately control:

- product analytics
- learning analytics
- personalization

Raw learner speech, conversation text, and correction content are not included
in the event taxonomy. Events use structured properties only.

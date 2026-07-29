# Release Hardening Plan

## Performance

Measure on representative low- and mid-tier iOS and Android devices:

- cold start
- warm start
- screen ready
- interaction latency
- memory use
- bundle size
- offline mission startup
- AI response time
- speech-processing time

## Reliability

Exercise:

- authentication outage
- progress-write timeout
- AI provider timeout
- speech provider failure
- entitlement provider outage
- offline conflict
- duplicate mutation delivery
- app termination during sync
- expired session during a write
- low-storage device behavior

## Release gates

No external Alpha until:

- production integrations are deployed
- subscription sandbox flows pass
- AI and speech limits are enforced
- iOS and Android physical-device QA pass
- accessibility critical paths pass
- load tests pass
- privacy export and deletion pass
- incident response ownership is confirmed

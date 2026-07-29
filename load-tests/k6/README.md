# YACASI Load Tests

These scripts are templates and must only run against an isolated load-test
environment with synthetic learners.

Never run load tests against production without an approved change window,
rate-limit review, monitoring, rollback plan, and provider approval.

Required environment variables:

- `YACASI_LOAD_BASE_URL`
- `YACASI_LOAD_TEST_TOKEN`

Do not use a real learner token.

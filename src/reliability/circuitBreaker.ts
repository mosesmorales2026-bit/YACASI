export type CircuitState =
  | "closed"
  | "open"
  | "half_open";

export interface CircuitBreakerState {
  state: CircuitState;
  failureCount: number;
  openedAt?: string;
  lastFailureAt?: string;
}

export interface CircuitBreakerConfig {
  failureThreshold: number;
  resetTimeoutMs: number;
}

export function recordFailure(input: {
  state: CircuitBreakerState;
  config: CircuitBreakerConfig;
  occurredAt: string;
}): CircuitBreakerState {
  const failureCount =
    input.state.failureCount + 1;

  if (
    failureCount >=
    input.config.failureThreshold
  ) {
    return {
      state: "open",
      failureCount,
      openedAt:
        input.state.openedAt ??
        input.occurredAt,
      lastFailureAt: input.occurredAt,
    };
  }

  return {
    ...input.state,
    failureCount,
    lastFailureAt: input.occurredAt,
  };
}

export function canAttemptRequest(input: {
  state: CircuitBreakerState;
  config: CircuitBreakerConfig;
  now: string;
}): boolean {
  if (input.state.state === "closed") {
    return true;
  }

  if (!input.state.openedAt) {
    return false;
  }

  const elapsed =
    new Date(input.now).getTime() -
    new Date(
      input.state.openedAt
    ).getTime();

  return elapsed >=
    input.config.resetTimeoutMs;
}

export function recordSuccess():
  CircuitBreakerState {
  return {
    state: "closed",
    failureCount: 0,
  };
}

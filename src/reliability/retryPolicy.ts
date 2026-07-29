export interface RetryPolicy {
  maxAttempts: number;
  baseDelayMs: number;
  maxDelayMs: number;
  retryableStatusCodes: number[];
  retryNetworkErrors: boolean;
  jitter: boolean;
}

export const safeReadRetryPolicy: RetryPolicy = {
  maxAttempts: 3,
  baseDelayMs: 300,
  maxDelayMs: 3000,
  retryableStatusCodes: [
    408,
    425,
    429,
    500,
    502,
    503,
    504,
  ],
  retryNetworkErrors: true,
  jitter: true,
};

export const mutationRetryPolicy: RetryPolicy = {
  maxAttempts: 2,
  baseDelayMs: 500,
  maxDelayMs: 2000,
  retryableStatusCodes: [
    408,
    425,
    429,
    500,
    502,
    503,
    504,
  ],
  retryNetworkErrors: true,
  jitter: true,
};

export function calculateRetryDelay(
  attempt: number,
  policy: RetryPolicy,
  random = Math.random()
): number {
  const exponential = Math.min(
    policy.maxDelayMs,
    policy.baseDelayMs *
      Math.pow(2, Math.max(0, attempt - 1))
  );

  if (!policy.jitter) {
    return exponential;
  }

  return Math.round(
    exponential * (0.5 + random * 0.5)
  );
}

export function shouldRetry(input: {
  attempt: number;
  statusCode?: number;
  networkError?: boolean;
  policy: RetryPolicy;
}): boolean {
  if (input.attempt >= input.policy.maxAttempts) {
    return false;
  }

  if (
    input.networkError &&
    input.policy.retryNetworkErrors
  ) {
    return true;
  }

  return input.statusCode
    ? input.policy.retryableStatusCodes.includes(
        input.statusCode
      )
    : false;
}

export function friendlyAuthError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);

  if (/invalid login credentials/i.test(message)) {
    return "The email or password is incorrect.";
  }
  if (/email not confirmed/i.test(message)) {
    return "Confirm your email before signing in.";
  }
  if (/user already registered/i.test(message)) {
    return "An account already exists for this email.";
  }
  if (/password/i.test(message) && /least/i.test(message)) {
    return "Your password does not meet the minimum requirements.";
  }
  if (/network|fetch/i.test(message)) {
    return "Unable to connect. Check your internet connection and try again.";
  }
  return "Something went wrong. Please try again.";
}

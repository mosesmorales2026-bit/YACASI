export interface AuthValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validatePassword(password: string): boolean {
  return password.length >= 8;
}

export function validateSignIn(email: string, password: string): AuthValidationResult {
  const errors: Record<string, string> = {};
  if (!validateEmail(email)) errors.email = "Enter a valid email address.";
  if (!password) errors.password = "Enter your password.";
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateSignUp(
  email: string,
  password: string,
  displayName: string
): AuthValidationResult {
  const errors: Record<string, string> = {};
  if (!displayName.trim()) errors.displayName = "Enter your name.";
  if (!validateEmail(email)) errors.email = "Enter a valid email address.";
  if (!validatePassword(password)) {
    errors.password = "Password must contain at least 8 characters.";
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

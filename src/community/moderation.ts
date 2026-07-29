import {
  CommunityReport,
} from "../domain/gamification";

const blockedAliasPatterns = [
  /@/,
  /https?:\/\//i,
  /\b\d{7,}\b/,
  /support|admin|moderator/i,
];

export function validateCommunityAlias(
  alias: string
): {
  valid: boolean;
  reason?: string;
} {
  const trimmed = alias.trim();

  if (
    trimmed.length < 3 ||
    trimmed.length > 24
  ) {
    return {
      valid: false,
      reason:
        "Alias must be between 3 and 24 characters.",
    };
  }

  if (
    blockedAliasPatterns.some((pattern) =>
      pattern.test(trimmed)
    )
  ) {
    return {
      valid: false,
      reason:
        "Alias contains contact information, a link, or a restricted term.",
    };
  }

  return { valid: true };
}

export function requiresUrgentReview(
  report: CommunityReport
): boolean {
  return (
    report.reason === "unsafe_content" ||
    report.reason === "privacy" ||
    report.reason === "impersonation"
  );
}

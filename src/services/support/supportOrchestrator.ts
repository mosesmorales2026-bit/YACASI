import {
  FeedbackSubmission,
  SupportTicketType,
} from "../../domain/support";
import { trackAnalyticsEvent } from "../analytics/analyticsClient";
import {
  buildSupportDiagnosticContext,
  sanitizeDiagnosticContext,
} from "./diagnosticContext";
import {
  createAccountDeletionRequest,
  createSupportTicket,
  submitFeedback,
} from "./supportRepository";

export async function submitSupportRequest(input: {
  learnerId: string;
  anonymousId: string;
  appVersion: string;
  platform?: "ios" | "android" | "web";
  type: SupportTicketType;
  subject: string;
  message: string;
  includeDiagnostics: boolean;
  lastRoute?: string;
}) {
  const diagnosticContext =
    input.includeDiagnostics
      ? sanitizeDiagnosticContext(
          await buildSupportDiagnosticContext(
            input.lastRoute
          )
        )
      : undefined;

  return createSupportTicket({
    learnerId: input.learnerId,
    type: input.type,
    subject: input.subject,
    message: input.message,
    diagnosticContext,
  });
}

export async function submitLearnerFeedback(
  input: FeedbackSubmission & {
    anonymousId: string;
    appVersion: string;
    platform?: "ios" | "android" | "web";
  }
) {
  await submitFeedback(input);

  await trackAnalyticsEvent({
    identity: {
      learnerId: input.learnerId,
      anonymousId: input.anonymousId,
      appVersion: input.appVersion,
      platform: input.platform,
    },
    name: "app_opened",
    properties: {
      supportFeedbackSubmitted: true,
      feedbackCategory: input.category,
      rating: input.rating ?? null,
    },
  });
}

export async function requestAccountDeletion(input: {
  learnerId: string;
  reason?: string;
}) {
  return createAccountDeletionRequest({
    learnerId: input.learnerId,
    reason: input.reason,
  });
}

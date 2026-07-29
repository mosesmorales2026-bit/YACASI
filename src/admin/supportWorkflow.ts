import { SupportCase } from "../domain/admin";

export const supportStatusTransitions: Record<
  SupportCase["status"],
  SupportCase["status"][]
> = {
  new: [
    "in_progress",
    "waiting_on_learner",
    "resolved",
  ],
  in_progress: [
    "waiting_on_learner",
    "resolved",
  ],
  waiting_on_learner: [
    "in_progress",
    "resolved",
    "closed",
  ],
  resolved: [
    "in_progress",
    "closed",
  ],
  closed: [
    "in_progress",
  ],
};

export function canTransitionSupportCase(
  from: SupportCase["status"],
  to: SupportCase["status"]
): boolean {
  return supportStatusTransitions[from].includes(to);
}

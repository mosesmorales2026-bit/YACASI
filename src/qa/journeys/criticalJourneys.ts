import { QaJourney } from "../../domain/qa";

function step(
  id: string,
  title: string,
  expected: string
) {
  return {
    id,
    title,
    expected,
    status: "not_run" as const,
  };
}

export const criticalAlphaJourneys: QaJourney[] = [
  {
    id: "J01",
    title: "New learner registration and onboarding",
    category: "authentication",
    required: true,
    severityOnFailure: "blocker",
    prerequisites: ["Supabase preview environment"],
    steps: [
      step("J01-1", "Create account", "Account is created and authenticated."),
      step("J01-2", "Create learner profile", "Profile stores language choices."),
      step("J01-3", "Complete onboarding", "Dashboard opens without errors."),
    ],
  },
  {
    id: "J02",
    title: "Placement test and adaptive starting path",
    category: "activation",
    required: true,
    severityOnFailure: "critical",
    prerequisites: ["Authenticated new learner"],
    steps: [
      step("J02-1", "Start placement test", "Placement session is created."),
      step("J02-2", "Submit answers", "Score and level are calculated."),
      step("J02-3", "Apply starting path", "Recommended mission is unlocked."),
    ],
  },
  {
    id: "J03",
    title: "Complete a mission and earn progress",
    category: "learning",
    required: true,
    severityOnFailure: "blocker",
    prerequisites: ["Unlocked mission"],
    steps: [
      step("J03-1", "Open mission", "Mission content loads."),
      step("J03-2", "Complete activities", "Answers are scored."),
      step("J03-3", "Finish mission", "XP, score, and completion persist."),
      step("J03-4", "Return to dashboard", "Dashboard reflects new progress."),
    ],
  },
  {
    id: "J04",
    title: "Daily practice and weakness recommendation",
    category: "learning",
    required: true,
    severityOnFailure: "critical",
    prerequisites: ["Learner with progress history"],
    steps: [
      step("J04-1", "Generate daily plan", "A personalized plan is created."),
      step("J04-2", "Complete activity", "Weakness and mastery signals update."),
      step("J04-3", "Finish practice", "Daily completion and XP persist."),
    ],
  },
  {
    id: "J05",
    title: "AI conversation with corrections and memory",
    category: "learning",
    required: true,
    severityOnFailure: "critical",
    prerequisites: ["AI provider available"],
    steps: [
      step("J05-1", "Start conversation", "Session is persisted."),
      step("J05-2", "Send learner message", "Response and correction return."),
      step("J05-3", "Complete conversation", "Summary and memory are saved."),
    ],
  },
  {
    id: "J06",
    title: "Speech recording and pronunciation scoring",
    category: "learning",
    required: true,
    severityOnFailure: "critical",
    prerequisites: ["Microphone permission", "Production speech provider"],
    steps: [
      step("J06-1", "Grant microphone access", "Permission state is handled."),
      step("J06-2", "Record speech", "Audio session completes."),
      step("J06-3", "Transcribe and score", "Transcript and metrics persist."),
    ],
  },
  {
    id: "J07",
    title: "Subscription purchase and entitlement restore",
    category: "subscription",
    required: true,
    severityOnFailure: "blocker",
    prerequisites: ["Store sandbox products", "RevenueCat"],
    steps: [
      step("J07-1", "View paywall", "Correct products and terms display."),
      step("J07-2", "Purchase premium", "Entitlement becomes active."),
      step("J07-3", "Reinstall and restore", "Premium access is restored."),
    ],
  },
  {
    id: "J08",
    title: "Offline mission completion and recovery sync",
    category: "offline",
    required: true,
    severityOnFailure: "critical",
    prerequisites: ["Downloaded mission"],
    steps: [
      step("J08-1", "Disable network", "Cached mission remains available."),
      step("J08-2", "Complete mission offline", "Progress enters local queue."),
      step("J08-3", "Restore network", "Queued progress synchronizes once."),
    ],
  },
  {
    id: "J09",
    title: "Notification scheduling and streak protection",
    category: "notifications",
    required: true,
    severityOnFailure: "major",
    prerequisites: ["Physical device", "Notification permission"],
    steps: [
      step("J09-1", "Enable reminders", "Preferences persist."),
      step("J09-2", "Schedule reminder", "Local notification is scheduled."),
      step("J09-3", "Practice before reminder", "Unneeded reminder is suppressed."),
    ],
  },
  {
    id: "J10",
    title: "Support ticket and privacy-safe diagnostics",
    category: "support",
    required: true,
    severityOnFailure: "major",
    prerequisites: ["Authenticated learner"],
    steps: [
      step("J10-1", "Create bug report", "Ticket is persisted."),
      step("J10-2", "Include diagnostics", "Only approved fields are included."),
      step("J10-3", "Review ticket history", "Ticket and status display."),
    ],
  },
  {
    id: "J11",
    title: "Account deletion request and cancellation",
    category: "privacy",
    required: true,
    severityOnFailure: "blocker",
    prerequisites: ["Production deletion executor"],
    steps: [
      step("J11-1", "Type DELETE", "Explicit confirmation is required."),
      step("J11-2", "Submit request", "Deletion status is visible."),
      step("J11-3", "Cancel within grace period", "Request becomes canceled."),
      step("J11-4", "Process verified request", "Data and auth account are removed."),
    ],
  },
  {
    id: "J12",
    title: "Accessibility and bilingual navigation",
    category: "accessibility",
    required: true,
    severityOnFailure: "critical",
    prerequisites: ["iOS and Android physical devices"],
    steps: [
      step("J12-1", "Enable screen reader", "Controls announce meaningful labels."),
      step("J12-2", "Set text to 160%", "Content remains usable without clipping."),
      step("J12-3", "Switch language", "English and Spanish content updates."),
      step("J12-4", "Navigate by keyboard or switch", "Focus order is logical."),
    ],
  },
  {
    id: "J13",
    title: "Production configuration and release gates",
    category: "release",
    required: true,
    severityOnFailure: "blocker",
    prerequisites: ["Production secrets", "Store metadata"],
    steps: [
      step("J13-1", "Load production environment", "All required values validate."),
      step("J13-2", "Run full validation", "All automated checks pass."),
      step("J13-3", "Review release dashboard", "No required gate is open."),
    ],
  },
];

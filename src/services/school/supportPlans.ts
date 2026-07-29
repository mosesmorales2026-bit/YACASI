export interface SchoolSupportPlan {
  topic: string;
  questions: string[];
  followUpActions: string[];
}

export const schoolSupportPlans: SchoolSupportPlan[] = [
  { topic: "academic_progress", questions: ["current_level", "specific_examples", "recommended_practice"], followUpActions: ["home_practice", "teacher_check_in"] },
  { topic: "attendance", questions: ["dates", "documentation", "missed_work"], followUpActions: ["submit_note", "complete_makeup_work"] },
  { topic: "behavior_or_safety", questions: ["what_happened", "frequency", "staff_response"], followUpActions: ["document_incident", "schedule_follow_up"] },
  { topic: "language_support", questions: ["assessment", "available_services", "family_language"], followUpActions: ["request_support", "review_progress"] },
];

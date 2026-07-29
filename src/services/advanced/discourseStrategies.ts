export type DiscourseStrategy =
  | "state_position"
  | "support_with_reason"
  | "support_with_example"
  | "acknowledge_other_view"
  | "clarify"
  | "counter_proposal"
  | "summarize";

export interface AdvancedConversationProfile {
  skill: string;
  requiredStrategies: DiscourseStrategy[];
  tone: "calm" | "firm_respectful" | "collaborative";
}

export const advancedConversationProfiles: Record<string, AdvancedConversationProfile> = {
  opinion: {
    skill: "argumentation",
    requiredStrategies: [
      "state_position",
      "support_with_reason",
      "support_with_example",
      "acknowledge_other_view",
      "summarize",
    ],
    tone: "calm",
  },
  conflict: {
    skill: "conflict_resolution",
    requiredStrategies: [
      "clarify",
      "acknowledge_other_view",
      "counter_proposal",
      "summarize",
    ],
    tone: "collaborative",
  },
  negotiation: {
    skill: "negotiation",
    requiredStrategies: [
      "state_position",
      "support_with_reason",
      "counter_proposal",
      "summarize",
    ],
    tone: "firm_respectful",
  },
  difficult_conversation: {
    skill: "boundary_and_accountability",
    requiredStrategies: [
      "clarify",
      "state_position",
      "acknowledge_other_view",
      "summarize",
    ],
    tone: "firm_respectful",
  },
};

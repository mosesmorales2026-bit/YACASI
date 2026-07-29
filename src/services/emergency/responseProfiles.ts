export type EmergencyUrgency = "critical" | "high" | "moderate";

export interface EmergencyResponseProfile {
  urgency: EmergencyUrgency;
  requiredFacts: string[];
  coachingStyle: "short_direct_prompts" | "calm_guidance";
  discourageConfrontation: boolean;
}

export const emergencyResponseProfiles: Record<string, EmergencyResponseProfile> = {
  medical: {
    urgency: "critical",
    requiredFacts: ["location", "responsiveness", "breathing", "approximate_age"],
    coachingStyle: "short_direct_prompts",
    discourageConfrontation: false,
  },
  fire: {
    urgency: "critical",
    requiredFacts: ["location", "fire_source", "evacuation_status", "hazards"],
    coachingStyle: "short_direct_prompts",
    discourageConfrontation: false,
  },
  police: {
    urgency: "high",
    requiredFacts: ["location", "suspect_description", "direction", "weapon_information"],
    coachingStyle: "calm_guidance",
    discourageConfrontation: true,
  },
  accident: {
    urgency: "high",
    requiredFacts: ["location", "injuries", "hazards", "access_for_responders"],
    coachingStyle: "calm_guidance",
    discourageConfrontation: false,
  },
};

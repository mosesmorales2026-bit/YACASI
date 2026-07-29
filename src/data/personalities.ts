export type LearningPersonality = {
  id: string;
  title: string;
  description: string;
  icon: string;
  correctionStyle: string;
  englishSupport: string;
  tone: string;
};

export const learningPersonalities: LearningPersonality[] = [
  {
    id: "supportive",
    title: "Supportive",
    description: "Patient, encouraging, and gentle when you make mistakes.",
    icon: "😊",
    correctionStyle: "gentle",
    englishSupport: "adaptive",
    tone: "warm",
  },
  {
    id: "casual",
    title: "Casual",
    description: "Relaxed and natural, like practicing with a friend.",
    icon: "😎",
    correctionStyle: "light",
    englishSupport: "adaptive",
    tone: "casual",
  },
  {
    id: "coach",
    title: "Coach",
    description: "Push me, challenge me, and keep me accountable.",
    icon: "🎯",
    correctionStyle: "direct",
    englishSupport: "limited",
    tone: "motivational",
  },
  {
    id: "teacher",
    title: "Teacher",
    description: "Explain grammar, patterns, and why something is correct.",
    icon: "🧠",
    correctionStyle: "instructional",
    englishSupport: "available",
    tone: "clear",
  },
  {
    id: "immersion",
    title: "Immersion",
    description: "Use as much Spanish as possible and make me work through it.",
    icon: "🌎",
    correctionStyle: "minimal_in_conversation",
    englishSupport: "minimal",
    tone: "natural",
  },
];

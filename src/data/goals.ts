export type LearningGoal = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export const learningGoals: LearningGoal[] = [
  {
    id: "conversation",
    title: "Everyday conversation",
    description: "Feel comfortable speaking in normal daily situations.",
    icon: "💬",
  },
  {
    id: "travel",
    title: "Travel",
    description: "Handle airports, hotels, restaurants, directions, and more.",
    icon: "✈️",
  },
  {
    id: "work",
    title: "Work",
    description: "Communicate clearly with coworkers, supervisors, and customers.",
    icon: "💼",
  },
  {
    id: "family",
    title: "Family & friends",
    description: "Connect more naturally with people who speak Spanish.",
    icon: "👥",
  },
  {
    id: "social",
    title: "Dating & social life",
    description: "Build confidence in casual and personal conversations.",
    icon: "❤️",
  },
  {
    id: "school",
    title: "School",
    description: "Support classes, assignments, and academic communication.",
    icon: "🎓",
  },
  {
    id: "moving",
    title: "Moving abroad",
    description: "Prepare for everyday life in a Spanish-speaking place.",
    icon: "🏠",
  },
  {
    id: "business",
    title: "Business",
    description: "Practice professional conversations, meetings, and networking.",
    icon: "📈",
  },
  {
    id: "fun",
    title: "Just for fun",
    description: "Explore Spanish at your own pace and enjoy the journey.",
    icon: "🎯",
  },
];

export type WorldLocation = {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  status: "unlocked" | "locked";
  route?: string;
};

export const spanishWorldLocations: WorldLocation[] = [
  { id: "home", title: "Home", subtitle: "Your starting point", icon: "🏠", status: "unlocked", route: "/home" },
  { id: "cafe", title: "Café", subtitle: "Meet Sofia & start speaking", icon: "☕", status: "unlocked", route: "/cafe" },
  { id: "market", title: "Market", subtitle: "Food, prices & quantities", icon: "🛒", status: "locked" },
  { id: "restaurant", title: "Restaurant", subtitle: "Order & handle real situations", icon: "🍽️", status: "locked" },
  { id: "city", title: "City", subtitle: "Directions & transportation", icon: "🚕", status: "locked" },
  { id: "social", title: "Social", subtitle: "Friends & everyday conversation", icon: "🎉", status: "locked" },
  { id: "work", title: "Work", subtitle: "Professional communication", icon: "💼", status: "locked" },
  { id: "travel", title: "Travel", subtitle: "Take your Spanish farther", icon: "✈️", status: "locked" },
];

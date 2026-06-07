export type MeetingGoal = "friends" | "relationship" | "open";

export type Cuisine =
  | "italian"
  | "japanese"
  | "georgian"
  | "vegetarian"
  | "coffee"
  | "street-food"
  | "asian"
  | "home";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  cuisines: Cuisine[];
  goal: MeetingGoal;
  bio?: string;
  avatarUrl: string;
}

export interface MeetingIdea {
  id: string;
  authorId: string;
  authorName: string;
  authorGoal: MeetingGoal;
  authorAvatar?: string;
  title: string;
  description: string;
  cuisine: Cuisine;
  emoji: string;
  imageUrl?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  createdAt: string;
}

export interface Match {
  id: string;
  idea: MeetingIdea;
  messages: ChatMessage[];
  matchedAt: string;
  tastyFeedback?: boolean;
}

export interface AppState {
  userId: string | null;
  email: string | null;
  profile: UserProfile | null;
  myIdea: MeetingIdea | null;
  passedIds: string[];
  matches: Match[];
}

export const GOAL_LABELS: Record<MeetingGoal, string> = {
  friends: "Дружба",
  relationship: "Отношения",
  open: "Открыт к знакомству",
};

export const CUISINE_LABELS: Record<Cuisine, string> = {
  italian: "Итальянская",
  japanese: "Японская / суши",
  georgian: "Грузинская",
  vegetarian: "Вегетарианская",
  coffee: "Кофе и десерты",
  "street-food": "Стрит-фуд",
  asian: "Азиатская",
  home: "Домашняя кухня",
};

export const CUISINE_EMOJI: Record<Cuisine, string> = {
  italian: "🍝",
  japanese: "🍣",
  georgian: "🥟",
  vegetarian: "🥗",
  coffee: "☕",
  "street-food": "🌮",
  asian: "🍜",
  home: "🍲",
};

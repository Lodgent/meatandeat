import type { Cuisine } from "@/types";

/** Unsplash — food photos by cuisine */
export const CUISINE_IMAGES: Record<Cuisine, string> = {
  italian:
    "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&q=80&auto=format&fit=crop",
  japanese:
    "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80&auto=format&fit=crop",
  georgian:
    "https://images.unsplash.com/photo-1601050690597-df0568fa7098?w=800&q=80&auto=format&fit=crop",
  vegetarian:
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80&auto=format&fit=crop",
  coffee:
    "https://images.unsplash.com/photo-1495474472284-4d089bc2b636?w=800&q=80&auto=format&fit=crop",
  "street-food":
    "https://images.unsplash.com/photo-1561758033-d89a-adad56745f7?w=800&q=80&auto=format&fit=crop",
  asian:
    "https://images.unsplash.com/photo-1569718212165-3a8278dfe799?w=800&q=80&auto=format&fit=crop",
  home:
    "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80&auto=format&fit=crop",
};

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80&auto=format&fit=crop";

export const AUTH_IMAGE =
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80&auto=format&fit=crop";

export const AVATAR_PRESETS = [
  {
    id: "preset-1",
    url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80&auto=format&fit=crop",
    label: "Анна",
  },
  {
    id: "preset-2",
    url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80&auto=format&fit=crop",
    label: "Макс",
  },
  {
    id: "preset-3",
    url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&auto=format&fit=crop",
    label: "Лиза",
  },
  {
    id: "preset-4",
    url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80&auto=format&fit=crop",
    label: "Игорь",
  },
  {
    id: "preset-5",
    url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80&auto=format&fit=crop",
    label: "Маша",
  },
  {
    id: "preset-6",
    url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80&auto=format&fit=crop",
    label: "Артём",
  },
] as const;

export function avatarForSeed(seed: string): string {
  return `https://api.dicebear.com/7.x/thumbs/svg?seed=${encodeURIComponent(seed)}&backgroundColor=fdf0eb,c45c3e,fffbf5`;
}

export const DEMO_AUTHOR_AVATARS: Record<string, string> = {
  "demo-b": avatarForSeed("marina"),
  "demo-c": avatarForSeed("alexey"),
  "demo-d": avatarForSeed("sofia"),
  "demo-e": avatarForSeed("dmitry"),
  "demo-f": avatarForSeed("katya"),
  "demo-g": avatarForSeed("ilya"),
};

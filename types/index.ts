// Mood Types
export type Mood = "happy" | "sad" | "tired" | "calm" | "excited" | "loved";

export const MOOD_CONFIGS: Record<
  Mood,
  { emoji: string; color: string; gradient: string; description: string }
> = {
  happy: {
    emoji: "✨",
    color: "#ffd700",
    gradient: "from-yellow-400 to-orange-500",
    description: "Warm golden stars fill your universe.",
  },
  sad: {
    emoji: "💙",
    color: "#4a6fa5",
    gradient: "from-blue-400 to-indigo-600",
    description: "Soft blue rain falls in your peaceful world.",
  },
  tired: {
    emoji: "🌙",
    color: "#8b7eb5",
    gradient: "from-purple-400 to-purple-700",
    description: "Moonlight wraps around your cozy planet.",
  },
  calm: {
    emoji: "🌌",
    color: "#6366f1",
    gradient: "from-indigo-400 to-purple-500",
    description: "A galaxy nebula drifts through your world.",
  },
  excited: {
    emoji: "⭐",
    color: "#ff6b9d",
    gradient: "from-pink-400 to-purple-600",
    description: "Meteors dance across your vibrant universe.",
  },
  loved: {
    emoji: "💕",
    color: "#ff6b9d",
    gradient: "from-pink-500 to-rose-500",
    description: "Your universe is filled with love and warmth.",
  },
};

// Membership Types
export type MembershipType = "free" | "plus" | "pro";

export const MEMBERSHIP_CONFIGS: Record<
  MembershipType,
  { name: string; price: string; features: string[] }
> = {
  free: {
    name: "Free",
    price: "$0",
    features: [
      "3 photos per day",
      "Basic AI chat (10/day)",
      "Basic daily memories",
      "Standard themes",
    ],
  },
  plus: {
    name: "Plus",
    price: "$9/month",
    features: [
      "15 photos per day",
      "Weekly & monthly AI memories",
      "AI chat (100/day)",
      "Premium themes",
      "Premium decorations",
      "Priority support",
    ],
  },
  pro: {
    name: "Pro",
    price: "$19/month",
    features: [
      "Unlimited uploads",
      "Yearly AI memories",
      "AI personal letters",
      "Premium pet skins",
      "1TB storage",
      "Exclusive spaces",
      "Priority AI responses",
    ],
  },
};

// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url: string | null;
  membership_type: MembershipType;
  privacy_level: "private" | "friends" | "public";
  companion_id?: string;
  created_at: string;
}

// Daily Entry Types
export interface DailyEntry {
  id: string;
  user_id: string;
  date: string;
  photo_urls: string[];
  music_url: string | null;
  music_title: string | null;
  activities: string;
  mood_tags: Mood[];
  diary_text: string;
  location: string | null;
  weather: string | null;
  ai_summary: string | null;
  world_theme: Mood;
  created_at: string;
  updated_at: string;
}

// Memory Types
export type MemoryType = "daily" | "weekly" | "monthly" | "yearly";

export interface Memory {
  id: string;
  user_id: string;
  type: MemoryType;
  start_date: string;
  end_date: string;
  title: string;
  content: string;
  photo_urls: string[];
  music_summary: string;
  mood_summary: Mood[];
  ai_letter: string | null;
  created_at: string;
}

// Pet Types
export type PetRole = "user" | "star";

export interface PetMessage {
  id: string;
  user_id: string;
  role: PetRole;
  content: string;
  created_at: string;
}

// Friendship Types
export type FriendshipStatus = "pending" | "accepted" | "blocked";

export interface Friendship {
  id: string;
  user_id: string;
  friend_id: string;
  status: FriendshipStatus;
  created_at: string;
}

// Comment Types
export interface Comment {
  id: string;
  user_id: string;
  target_user_id: string;
  entry_id: string;
  content: string;
  created_at: string;
}

// Decoration Types
export interface Decoration {
  id: string;
  user_id: string;
  entry_id: string;
  type: string;
  name: string;
  position_x: number;
  position_y: number;
  config: Record<string, any>;
  created_at: string;
}

// Subscription Types
export type SubscriptionStatus = "active" | "past_due" | "canceled" | "trialing";

export interface Subscription {
  id: string;
  user_id: string;
  plan: MembershipType;
  provider: "stripe" | "alipay";
  provider_subscription_id: string;
  status: SubscriptionStatus;
  current_period_end: string;
  created_at: string;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Component Props Types
export interface StarBackgroundProps {
  mood?: Mood;
  intensity?: "low" | "medium" | "high";
}

export interface FloatingParticle {
  id: string;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
}

export interface PlanetConfig {
  size: number;
  colors: string[];
  rings?: boolean;
  clouds?: boolean;
  craters?: boolean;
}

export interface PhotoWallProps {
  photos: string[];
  maxPhotos?: number;
}

export interface MusicPlayerProps {
  musicUrl: string | null;
  musicTitle: string | null;
}

export interface MoodTagsProps {
  selectedMoods: Mood[];
  onChange: (moods: Mood[]) => void;
  disabled?: boolean;
}

export interface DiaryCardProps {
  diaryText: string;
  date: string;
  mood?: Mood;
}

export interface PetAvatarProps {
  mood?: Mood;
  isSpeaking?: boolean;
}

export interface ChatBoxProps {
  messages: PetMessage[];
  onSendMessage: (message: string) => void;
  isLoading?: boolean;
}

export interface MemoryCardProps {
  memory: Memory;
  onView?: () => void;
}

export interface FriendWorldCardProps {
  friend: User;
  latestMood: Mood;
  lastActive: string;
}

export interface MembershipCardProps {
  plan: MembershipType;
  isCurrentPlan: boolean;
  onSelect: () => void;
}

export interface GlowButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  color?: "gold" | "purple" | "blue" | "pink";
  disabled?: boolean;
  type?: "button" | "submit";
}

export interface FloatingDecorationProps {
  type: string;
  x: number;
  y: number;
  size?: number;
}

// Companion types - re-export from companion.ts for convenience
export type { CompanionId, CompanionConfig, ChatMessage, TodayEntryContext, CompanionChatRequest } from "./companion";

// Music types - re-export from music.ts for convenience
export type { Track, MusicStorage } from "./music";
/**
 * AI Companion System Types
 */

export type CompanionId =
  | "cat"
  | "dog"
  | "star"
  | "fox"
  | "bunny"
  | "penguin"
  | "moon";

export interface CompanionColors {
  primary: string;
  accent: string;
  glow: string;
  background: string;
}

export interface CompanionConfig {
  id: CompanionId;
  name: string;
  species: string;
  emoji: string;
  description: string;
  personality: string;
  greeting: string;
  systemPrompt: string;
  colors: CompanionColors;
  unlockPlan: "free" | "plus" | "pro";
  quickResponses?: string[];
}

export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: string;
  companionId?: CompanionId;
}

export interface TodayEntryContext {
  mood_tags?: string[];
  diary_text?: string;
  activities?: string;
  music_title?: string;
  weather?: string;
  location?: string;
  photo_urls?: string[];
}

export interface CompanionChatRequest {
  message: string;
  companionId: CompanionId;
  todayEntry?: TodayEntryContext;
  history?: ChatMessage[];
}
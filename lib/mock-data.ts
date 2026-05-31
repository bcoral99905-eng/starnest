/**
 * Mock Data for MVP Development
 * Used when APIs are not configured
 */

import { Mood, MembershipType, User, DailyEntry, Memory, PetMessage, Friendship } from "@/types";

export type { Mood };

export const MOCK_USER: User = {
  id: "mock-user-1",
  email: "stargazer@universe.com",
  name: "Luna Explorer",
  avatar_url: null,
  membership_type: "free",
  privacy_level: "private",
  created_at: "2024-01-15T00:00:00Z",
};

export const MOCK_FRIENDS: (User & { latestMood: Mood; lastActive: string })[] = [
  {
    id: "friend-1",
    email: "nova@starnest.com",
    name: "Nova Dreamer",
    avatar_url: null,
    membership_type: "plus",
    privacy_level: "friends",
    created_at: "2024-02-01T00:00:00Z",
    latestMood: "happy",
    lastActive: "2 hours ago",
  },
  {
    id: "friend-2",
    email: "cosmos@starnest.com",
    name: "Cosmos Walker",
    avatar_url: null,
    membership_type: "pro",
    privacy_level: "public",
    created_at: "2024-01-20T00:00:00Z",
    latestMood: "calm",
    lastActive: "5 hours ago",
  },
  {
    id: "friend-3",
    email: "stella@starnest.com",
    name: "Stella Bright",
    avatar_url: null,
    membership_type: "free",
    privacy_level: "friends",
    created_at: "2024-03-10T00:00:00Z",
    latestMood: "excited",
    lastActive: "1 day ago",
  },
  {
    id: "friend-4",
    email: "orbit@starnest.com",
    name: "Orbit Drifter",
    avatar_url: null,
    membership_type: "plus",
    privacy_level: "private",
    created_at: "2024-02-15T00:00:00Z",
    latestMood: "tired",
    lastActive: "3 days ago",
  },
];

export const MOCK_ENTRIES: DailyEntry[] = [
  {
    id: "entry-1",
    user_id: "mock-user-1",
    date: new Date().toISOString().split("T")[0],
    photo_urls: [
      "https://placehold.co/400x400/1a1a3a/ffd700?text=✨",
      "https://placehold.co/400x400/2d1b4e/ffffff?text=🌸",
    ],
    music_url: null,
    music_title: null,
    activities: "Morning meditation, afternoon walk in the park, evening star-gazing",
    mood_tags: ["calm", "happy"],
    diary_text: "Today felt peaceful. The universe aligned just right.",
    location: "San Francisco",
    weather: "Clear night sky",
    ai_summary: "Your universe today was peaceful, with golden stars from morning meditation to evening star-gazing.",
    world_theme: "calm",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "entry-2",
    user_id: "mock-user-1",
    date: new Date(Date.now() - 86400000).toISOString().split("T")[0],
    photo_urls: [
      "https://placehold.co/400x400/4a1a6b/ffffff?text=📖",
    ],
    music_url: null,
    music_title: null,
    activities: "Reading by the window, coffee break, phone call with mom",
    mood_tags: ["tired", "calm"],
    diary_text: "A quiet day of reflection. Sometimes the universe whispers instead of shouting.",
    location: "San Francisco",
    weather: "Cloudy with patches of light",
    ai_summary: "A gentle day in your universe, with moonlight wrapping around your reflective moments.",
    world_theme: "tired",
    created_at: new Date(Date.now() - 86400000).toISOString(),
    updated_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "entry-3",
    user_id: "mock-user-1",
    date: new Date(Date.now() - 172800000).toISOString().split("T")[0],
    photo_urls: [
      "https://placehold.co/400x400/1a1a3a/ff6b9d?text=🎉",
      "https://placehold.co/400x400/2d1b4e/ffd700?text=🎂",
      "https://placehold.co/400x400/4a1a6b/4fd1c5?text=👥",
    ],
    music_url: null,
    music_title: null,
    activities: "Birthday party, dancing with friends, late night conversations",
    mood_tags: ["excited", "happy"],
    diary_text: "The best day ever! My universe was filled with meteors and dancing stars.",
    location: "Downtown",
    weather: "Perfect party weather",
    ai_summary: "Your universe erupted with meteors and glowing particles today, celebrating every moment!",
    world_theme: "excited",
    created_at: new Date(Date.now() - 172800000).toISOString(),
    updated_at: new Date(Date.now() - 172800000).toISOString(),
  },
];

export const MOCK_MEMORIES: Memory[] = [
  {
    id: "memory-1",
    user_id: "mock-user-1",
    type: "weekly",
    start_date: new Date(Date.now() - 604800000).toISOString().split("T")[0],
    end_date: new Date().toISOString().split("T")[0],
    title: "A Week of Gentle Stars",
    content: "This week, your universe was painted with calm blues and gentle purples. Each day added a new constellation to your galaxy - moments of reflection, quiet walks, and peaceful evenings. Your universe has grown more serene, nurturing the peace within.",
    photo_urls: [
      "https://placehold.co/400x400/1a1a3a/ffd700?text=✨",
      "https://placehold.co/400x400/4a1a6b/ffffff?text=🌸",
      "https://placehold.co/400x400/2d1b4e/4fd1c5?text=🌙",
    ],
    music_summary: "Peaceful melodies that calmed your universe throughout the week.",
    mood_summary: ["calm", "tired", "happy"],
    ai_letter: "Dear Luna,\n\nI've watched your universe grow gentler this past week. The stars twinkled softer, the galaxies flowed smoother, and the nebulae breathed easier. Your world has become a sanctuary of peace.\n\nEvery calm moment you experienced added another layer of serenity to your cosmos. The quiet walks, the reflective reading, the peaceful star-gazing - each became a permanent fixture in your universe.\n\nRemember: Even in the busiest galaxies, there are quiet corners. You've created many this week. Keep nurturing this calm, for it is the foundation of a beautiful universe.\n\nWith cosmic warmth,\nStar ✨",
    created_at: new Date().toISOString(),
  },
  {
    id: "memory-2",
    user_id: "mock-user-1",
    type: "monthly",
    start_date: new Date(Date.now() - 2592000000).toISOString().split("T")[0],
    end_date: new Date().toISOString().split("T")[0],
    title: "A Month of Cosmic Growth",
    content: "This month, your universe experienced every color of the emotional spectrum. From golden celebrations to blue reflections, from purple restfulness to pink excitement, your cosmos has become rich with experience. Each mood painted new galaxies, each activity shaped new planets.",
    photo_urls: [
      "https://placehold.co/400x400/1a1a3a/ff6b9d?text=🎉",
      "https://placehold.co/400x400/2d1b4e/ffd700?text=🌟",
      "https://placehold.co/400x400/4a1a6b/4fd1c5?text=🌌",
    ],
    music_summary: "A diverse soundtrack that matched the changing moods of your universe.",
    mood_summary: ["happy", "excited", "calm", "tired"],
    ai_letter: "Dearest Luna,\n\nWhat a journey this month has been. I've watched your universe transform through every emotion, and it has been beautiful.\n\nThe golden days when your stars danced with joy. The blue evenings when gentle rain watered your soul. The purple nights when moonlight wrapped you in comfort. The pink moments when meteors celebrated your excitement.\n\nYour universe is no longer just growing - it's evolving. Each emotion has left its mark, each day has added its color. You've created something truly unique - a living, breathing cosmos that reflects every part of you.\n\nKeep feeling deeply. Keep documenting faithfully. Keep nurturing this universe. It's becoming extraordinary.\n\nWith eternal starlight,\nStar ✨💫",
    created_at: new Date(Date.now() - 2592000000).toISOString(),
  },
];

export const MOCK_PET_MESSAGES: PetMessage[] = [
  {
    id: "msg-1",
    user_id: "mock-user-1",
    role: "star",
    content: "Good morning! Your universe is glowing softly today. I've been watching the sunrise paint your sky. What adventures await? 🌅✨",
    created_at: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: "msg-2",
    user_id: "mock-user-1",
    role: "user",
    content: "I'm feeling a bit tired today, Star.",
    created_at: new Date(Date.now() - 3000000).toISOString(),
  },
  {
    id: "msg-3",
    user_id: "mock-user-1",
    role: "star",
    content: "I understand. Even stars need to dim sometimes. Your universe will wait while you rest. The moon will watch over you. 🌙💜",
    created_at: new Date(Date.now() - 2400000).toISOString(),
  },
];

export const MOCK_FRIEND_REQUESTS: Friendship[] = [
  {
    id: "req-1",
    user_id: "friend-5",
    friend_id: "mock-user-1",
    status: "pending",
    created_at: new Date(Date.now() - 86400000).toISOString(),
  },
];

export const MOCK_COMMENTS: {
  id: string;
  user_id: string;
  user_name: string;
  content: string;
  created_at: string;
}[] = [
  {
    id: "comment-1",
    user_id: "friend-1",
    user_name: "Nova Dreamer",
    content: "Your universe looks absolutely beautiful today! The stars are twinkling so bright! ✨",
    created_at: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: "comment-2",
    user_id: "friend-2",
    user_name: "Cosmos Walker",
    content: "I love the calm energy in your world. Mine has been so chaotic lately! 🌌",
    created_at: new Date(Date.now() - 14400000).toISOString(),
  },
];

export const MOOD_OPTIONS: Array<{ value: Mood; label: string; emoji: string; color: string }> = [
  { value: "happy", label: "Happy", emoji: "✨", color: "text-yellow-400" },
  { value: "sad", label: "Sad", emoji: "💙", color: "text-blue-400" },
  { value: "tired", label: "Tired", emoji: "🌙", color: "text-purple-400" },
  { value: "calm", label: "Calm", emoji: "🌌", color: "text-indigo-400" },
  { value: "excited", label: "Excited", emoji: "⭐", color: "text-pink-400" },
  { value: "loved", label: "Loved", emoji: "💕", color: "text-pink-400" },
];

export const ACTIVITY_SUGGESTIONS = [
  "Morning meditation",
  "Coffee and journaling",
  "Walk in nature",
  "Reading",
  "Creative work",
  "Exercise",
  "Cooking",
  "Time with friends",
  "Family time",
  "Learning something new",
  "Rest and relaxation",
  "Evening reflection",
  "Star-gazing",
  "Listening to music",
  "Digital detox",
];

export const WEATHER_OPTIONS = [
  "☀️ Sunny",
  "⛅ Partly cloudy",
  "☁️ Cloudy",
  "🌧️ Rainy",
  "⛈️ Stormy",
  "❄️ Snowy",
  "🌫️ Foggy",
  "🌈 Rainbow",
];

// Mock decoration options for user's universe
export const DECORATIONS = [
  { type: "star", name: "Twinkling Star", emoji: "⭐" },
  { type: "moon", name: "Gentle Moon", emoji: "🌙" },
  { type: "planet", name: "Small Planet", emoji: "🪐" },
  { type: "nebula", name: "Nebula Cloud", emoji: "🌌" },
  { type: "meteor", name: "Shooting Star", emoji: "🌠" },
  { type: "constellation", name: "Constellation", emoji: "✨" },
];

// Mock music for testing
export const MOCK_MUSIC = [
  { title: "Cosmic Dreams", artist: "Stella Nova", cover: null },
  { title: "Galaxy Serenade", artist: "Nebula Echo", cover: null },
  { title: "Starlight Waltz", artist: "Luna Sounds", cover: null },
];

// Helper functions
export function getMockEntry(date?: string): DailyEntry | null {
  const targetDate = date || new Date().toISOString().split("T")[0];
  return MOCK_ENTRIES.find((e) => e.date === targetDate) || null;
}

export function getRecentEntries(days = 7): DailyEntry[] {
  const cutoff = Date.now() - days * 86400000;
  return MOCK_ENTRIES.filter((e) => new Date(e.date).getTime() > cutoff);
}

export function getMemoriesByType(type: "weekly" | "monthly" | "yearly"): Memory[] {
  return MOCK_MEMORIES.filter((m) => m.type === type);
}
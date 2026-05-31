/**
 * Theme Configuration
 * Visual themes for StarNest
 */

export type ThemeId = "midnight-galaxy" | "ocean-night" | "sunset-coast" | "soft-cloud" | "purple-cosmos" | "golden-room" | "auto";

export interface Theme {
  id: ThemeId;
  name: string;
  description: string;
  backgroundImage: string;
  gradientOverlay: string;
  primaryColor: string;
  accentColor: string;
  textColor: string;
  cardStyle: {
    background: string;
    border: string;
    backdrop: string;
  };
  particleStyle: {
    color: string;
    count: number;
    size: number;
  };
  moodMapping: Record<string, ThemeId>;
  previewColors: string[];
}

export const THEMES: Record<ThemeId, Theme> = {
  "midnight-galaxy": {
    id: "midnight-galaxy",
    name: "Midnight Galaxy",
    description: "Dark navy, black, blue stars, calm cold tone",
    backgroundImage: "linear-gradient(to bottom, #0a0a1a, #0d1033, #0a0a1a)",
    gradientOverlay: "from-blue-900/20 via-transparent to-indigo-900/20",
    primaryColor: "#4a6fa5",
    accentColor: "#6366f1",
    textColor: "#ffffff",
    cardStyle: {
      background: "from-blue-950/30 to-indigo-950/30",
      border: "border-blue-500/20",
      backdrop: "backdrop-blur-md",
    },
    particleStyle: {
      color: "#6366f1",
      count: 40,
      size: 20,
    },
    moodMapping: {
      sad: "midnight-galaxy",
      calm: "midnight-galaxy",
      tired: "midnight-galaxy",
    },
    previewColors: ["#0a0a1a", "#1e3a5f", "#4a6fa5", "#6366f1"],
  },

  "ocean-night": {
    id: "ocean-night",
    name: "Ocean Night",
    description: "Dark blue seaside night, moonlight, cold tone",
    backgroundImage: "linear-gradient(to bottom, #0c1445, #1a237e, #0d1b4b)",
    gradientOverlay: "from-cyan-900/10 via-transparent to-blue-900/20",
    primaryColor: "#0ea5e9",
    accentColor: "#06b6d4",
    textColor: "#e0f2fe",
    cardStyle: {
      background: "from-slate-900/40 to-blue-900/40",
      border: "border-cyan-500/20",
      backdrop: "backdrop-blur-lg",
    },
    particleStyle: {
      color: "#0ea5e9",
      count: 35,
      size: 18,
    },
    moodMapping: {
      calm: "ocean-night",
      tired: "ocean-night",
      sad: "ocean-night",
    },
    previewColors: ["#0c1445", "#1a237e", "#0ea5e9", "#06b6d4"],
  },

  "sunset-coast": {
    id: "sunset-coast",
    name: "Sunset Coast",
    description: "Pink orange seaside sunset, warm tone",
    backgroundImage: "linear-gradient(to bottom, #1a0a2e, #4a1a4a, #ff6b35)",
    gradientOverlay: "from-pink-600/20 via-orange-500/20 to-rose-900/20",
    primaryColor: "#ff6b9d",
    accentColor: "#f97316",
    textColor: "#fff1f2",
    cardStyle: {
      background: "from-rose-900/30 to-orange-900/30",
      border: "border-pink-500/20",
      backdrop: "backdrop-blur-md",
    },
    particleStyle: {
      color: "#ff6b9d",
      count: 25,
      size: 22,
    },
    moodMapping: {
      happy: "sunset-coast",
      excited: "sunset-coast",
      loved: "sunset-coast",
    },
    previewColors: ["#1a0a2e", "#4a1a4a", "#ff6b35", "#ff6b9d"],
  },

  "soft-cloud": {
    id: "soft-cloud",
    name: "Soft Cloud",
    description: "Cream, peach, soft sky, warm tone",
    backgroundImage: "linear-gradient(to bottom, #2d1f1f, #4a3f3f, #f5e6d3)",
    gradientOverlay: "from-amber-200/10 via-transparent to-rose-200/10",
    primaryColor: "#fbbf24",
    accentColor: "#fb923c",
    textColor: "#fef3c7",
    cardStyle: {
      background: "from-amber-900/30 to-orange-900/30",
      border: "border-amber-500/20",
      backdrop: "backdrop-blur-md",
    },
    particleStyle: {
      color: "#fbbf24",
      count: 20,
      size: 24,
    },
    moodMapping: {
      tired: "soft-cloud",
      calm: "soft-cloud",
    },
    previewColors: ["#2d1f1f", "#4a3f3f", "#f5e6d3", "#fbbf24"],
  },

  "purple-cosmos": {
    id: "purple-cosmos",
    name: "Purple Cosmos",
    description: "Purple galaxy, dreamy magical tone",
    backgroundImage: "linear-gradient(to bottom, #1a0a2e, #2d1b4e, #4a1a6b)",
    gradientOverlay: "from-violet-600/20 via-purple-500/20 to-fuchsia-900/20",
    primaryColor: "#a855f7",
    accentColor: "#d946ef",
    textColor: "#f5d0fe",
    cardStyle: {
      background: "from-violet-900/30 to-purple-900/30",
      border: "border-purple-500/20",
      backdrop: "backdrop-blur-lg",
    },
    particleStyle: {
      color: "#a855f7",
      count: 30,
      size: 20,
    },
    moodMapping: {
      excited: "purple-cosmos",
      happy: "purple-cosmos",
      calm: "purple-cosmos",
    },
    previewColors: ["#1a0a2e", "#2d1b4e", "#4a1a6b", "#a855f7"],
  },

  "golden-room": {
    id: "golden-room",
    name: "Golden Room",
    description: "Warm yellow cozy room, soft lights",
    backgroundImage: "linear-gradient(to bottom, #1a1410, #2d2415, #4a3a1a)",
    gradientOverlay: "from-yellow-600/20 via-amber-500/20 to-orange-900/20",
    primaryColor: "#fbbf24",
    accentColor: "#f59e0b",
    textColor: "#fef3c7",
    cardStyle: {
      background: "from-amber-900/30 to-yellow-900/30",
      border: "border-yellow-500/20",
      backdrop: "backdrop-blur-md",
    },
    particleStyle: {
      color: "#fbbf24",
      count: 25,
      size: 22,
    },
    moodMapping: {
      happy: "golden-room",
      loved: "golden-room",
    },
    previewColors: ["#1a1410", "#2d2415", "#4a3a1a", "#fbbf24"],
  },

  "auto": {
    id: "auto",
    name: "Auto (Mood Based)",
    description: "Automatically matches your daily mood",
    backgroundImage: "",
    gradientOverlay: "",
    primaryColor: "#6366f1",
    accentColor: "#a855f7",
    textColor: "#ffffff",
    cardStyle: {
      background: "from-white/10 to-white/5",
      border: "border-white/20",
      backdrop: "backdrop-blur-md",
    },
    particleStyle: {
      color: "#ffffff",
      count: 30,
      size: 20,
    },
    moodMapping: {},
    previewColors: ["#0a0a1a", "#4a6fa5", "#ff6b9d", "#ffd700"],
  },
};

export const MOOD_TO_THEME: Record<string, ThemeId> = {
  happy: "sunset-coast",
  sad: "midnight-galaxy",
  tired: "soft-cloud",
  calm: "ocean-night",
  excited: "purple-cosmos",
  loved: "sunset-coast",
};

export function getThemeById(id: ThemeId): Theme {
  return THEMES[id] || THEMES["auto"];
}

export function getThemeForMood(mood: string): ThemeId {
  return MOOD_TO_THEME[mood] || "midnight-galaxy";
}

export function getThemeForMoods(moods: string[]): ThemeId {
  if (moods.length === 0) return "midnight-galaxy";

  // Use dominant mood
  const moodCounts = moods.reduce((acc, mood) => {
    acc[mood] = (acc[mood] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const dominantMood = Object.entries(moodCounts)
    .sort((a, b) => b[1] - a[1])[0]?.[0];

  return getThemeForMood(dominantMood);
}

export function getThemeFromSettings(
  settings: { theme: ThemeId; autoMoodTheme: boolean },
  currentMoods?: string[]
): ThemeId {
  if (settings.autoMoodTheme && currentMoods && currentMoods.length > 0) {
    return getThemeForMoods(currentMoods);
  }
  return settings.theme;
}
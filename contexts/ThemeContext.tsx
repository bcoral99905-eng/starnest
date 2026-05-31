"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { ThemeId, getThemeById, getThemeFromSettings, THEMES } from "@/lib/themes";

interface ThemeSettings {
  theme: ThemeId;
  autoMoodTheme: boolean;
}

interface ThemeContextValue {
  theme: ThemeId;
  autoMoodTheme: boolean;
  setTheme: (theme: ThemeId) => void;
  setAutoMoodTheme: (enabled: boolean) => void;
  currentTheme: ReturnType<typeof getThemeById>;
  updateFromMoods: (moods: string[]) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>("midnight-galaxy");
  const [autoMoodTheme, setAutoMoodThemeState] = useState(false);
  const [currentMoods, setCurrentMoods] = useState<string[]>([]);

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem("starnest_theme_settings");
    if (savedSettings) {
      try {
        const settings: ThemeSettings = JSON.parse(savedSettings);
        setThemeState(settings.theme);
        setAutoMoodThemeState(settings.autoMoodTheme);
      } catch (e) {
        console.error("Failed to parse theme settings:", e);
      }
    }
  }, []);

  // Save settings to localStorage when changed
  useEffect(() => {
    const settings: ThemeSettings = { theme, autoMoodTheme };
    localStorage.setItem("starnest_theme_settings", JSON.stringify(settings));
  }, [theme, autoMoodTheme]);

  // Update theme based on mood if auto is enabled
  useEffect(() => {
    if (autoMoodTheme && currentMoods.length > 0) {
      const { getThemeForMoods } = require("@/lib/themes");
      const moodTheme = getThemeForMoods(currentMoods);
      setThemeState(moodTheme);
    }
  }, [autoMoodTheme, currentMoods]);

  const setTheme = (newTheme: ThemeId) => {
    setThemeState(newTheme);
    if (newTheme !== "auto") {
      setAutoMoodThemeState(false);
    }
  };

  const setAutoMoodTheme = (enabled: boolean) => {
    setAutoMoodThemeState(enabled);
  };

  const updateFromMoods = (moods: string[]) => {
    setCurrentMoods(moods);
  };

  const currentTheme = getThemeById(theme);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        autoMoodTheme,
        setTheme,
        setAutoMoodTheme,
        currentTheme,
        updateFromMoods,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Settings, User, Shield, Palette, Bell, LogOut, Save, Sparkles, Moon, Waves, Sunset, Cloud, Droplets, Sun, Zap, PawPrint } from "lucide-react";
import StarBackground from "@/components/StarBackground";
import FloatingParticles from "@/components/FloatingParticles";
import GlowButton from "@/components/GlowButton";
import CompanionSelector from "@/components/CompanionSelector";
import { ThemeProvider, useTheme } from "@/contexts/ThemeContext";
import { THEMES, ThemeId } from "@/lib/themes";

const THEME_ICONS: Record<ThemeId, any> = {
  "midnight-galaxy": Moon,
  "ocean-night": Waves,
  "sunset-coast": Sunset,
  "soft-cloud": Cloud,
  "purple-cosmos": Droplets,
  "golden-room": Sun,
  "auto": Zap,
};

function SettingsContent() {
  const { theme, setTheme, autoMoodTheme, setAutoMoodTheme, currentTheme } = useTheme();
  const [settings, setSettings] = useState({
    name: "Luna Explorer",
    email: "stargazer@universe.com",
    privacy: "private",
    notifications: true,
    emailUpdates: true,
  });

  const [isSaving, setIsSaving] = useState(false);
  const [previewTheme, setPreviewTheme] = useState<ThemeId | null>(null);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
  };

  const handleThemeSelect = (themeId: ThemeId) => {
    setTheme(themeId);
    setPreviewTheme(null);
  };

  const activeTheme = previewTheme || theme;
  const themeConfig = activeTheme === "auto" ? currentTheme : THEMES[activeTheme];

  return (
    <div
      className="relative min-h-screen pt-20 pb-10 px-4 overflow-hidden transition-colors duration-700"
      style={{
        background: themeConfig?.backgroundImage,
      }}
    >
      {/* Background effects */}
      <div
        className="fixed inset-0 z-0"
        style={{
          background: themeConfig?.gradientOverlay,
        }}
      />

      <StarBackground mood="calm" intensity="medium" />
      <FloatingParticles mood="calm" count={themeConfig?.particleStyle.count || 30} />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-4"
          >
            <Settings className="w-8 h-8" style={{ color: themeConfig?.primaryColor }} />
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: themeConfig?.textColor }}>
            Settings
          </h1>
          <p className="opacity-60" style={{ color: themeConfig?.textColor }}>
            Customize your universe
          </p>
        </motion.div>

        {/* Profile Section */}
        <motion.div
          className="mb-6 p-6 rounded-2xl"
          style={{
            background: themeConfig?.cardStyle.background,
            border: themeConfig?.cardStyle.border,
            backdropFilter: "blur(12px)",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center space-x-3 mb-4">
            <User className="w-5 h-5" style={{ color: themeConfig?.accentColor }} />
            <h2 className="text-lg font-semibold" style={{ color: themeConfig?.textColor }}>
              Profile
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm opacity-60 mb-2" style={{ color: themeConfig?.textColor }}>
                Display Name
              </label>
              <input
                type="text"
                value={settings.name}
                onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none transition-colors"
                style={{
                  color: themeConfig?.textColor,
                  borderColor: `${themeConfig?.primaryColor}20`,
                }}
              />
            </div>

            <div>
              <label className="block text-sm opacity-60 mb-2" style={{ color: themeConfig?.textColor }}>
                Email
              </label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none transition-colors"
                style={{
                  color: themeConfig?.textColor,
                  borderColor: `${themeConfig?.primaryColor}20`,
                }}
              />
            </div>
          </div>
        </motion.div>

        {/* Privacy Section */}
        <motion.div
          className="mb-6 p-6 rounded-2xl"
          style={{
            background: themeConfig?.cardStyle.background,
            border: themeConfig?.cardStyle.border,
            backdropFilter: "blur(12px)",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <div className="flex items-center space-x-3 mb-4">
            <Shield className="w-5 h-5" style={{ color: themeConfig?.accentColor }} />
            <h2 className="text-lg font-semibold" style={{ color: themeConfig?.textColor }}>
              Privacy
            </h2>
          </div>

          <div>
            <label className="block text-sm opacity-60 mb-2" style={{ color: themeConfig?.textColor }}>
              Universe Visibility
            </label>
            <select
              value={settings.privacy}
              onChange={(e) => setSettings({ ...settings, privacy: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none transition-colors"
              style={{
                color: themeConfig?.textColor,
                borderColor: `${themeConfig?.primaryColor}20`,
              }}
            >
              <option value="private" className="bg-universe-bg">Private - Only you</option>
              <option value="friends" className="bg-universe-bg">Friends - Only friends</option>
              <option value="public" className="bg-universe-bg">Public - Everyone</option>
            </select>
            <p className="text-xs opacity-40 mt-2" style={{ color: themeConfig?.textColor }}>
              Controls who can see your universe and entries
            </p>
          </div>
        </motion.div>

        {/* Theme Section */}
        <motion.div
          className="mb-6 p-6 rounded-2xl"
          style={{
            background: themeConfig?.cardStyle.background,
            border: themeConfig?.cardStyle.border,
            backdropFilter: "blur(12px)",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Palette className="w-5 h-5" style={{ color: themeConfig?.accentColor }} />
              <h2 className="text-lg font-semibold" style={{ color: themeConfig?.textColor }}>
                Theme
              </h2>
            </div>

            {/* Auto Mood Toggle */}
            <div className="flex items-center space-x-3">
              <span className="text-sm opacity-60" style={{ color: themeConfig?.textColor }}>
                Auto Mood Theme
              </span>
              <motion.button
                onClick={() => setAutoMoodTheme(!autoMoodTheme)}
                className={`w-12 h-6 rounded-full p-1 transition-colors ${autoMoodTheme ? "bg-purple-500" : "bg-white/10"}`}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="w-4 h-4 rounded-full bg-white shadow-lg"
                  animate={{ x: autoMoodTheme ? 24 : 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </motion.button>
            </div>
          </div>

          <p className="text-sm opacity-50 mb-6" style={{ color: themeConfig?.textColor }}>
            {autoMoodTheme
              ? "Your universe will automatically match your daily mood"
              : "Choose a theme that resonates with you"}
          </p>

          {/* Theme Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.values(THEMES).map((theme) => {
              const ThemeIcon = THEME_ICONS[theme.id];
              const isActive = theme.id === "auto" ? autoMoodTheme : theme.id === activeTheme;
              const isPreviewing = previewTheme === theme.id;

              return (
                <motion.div
                  key={theme.id}
                  className={`
                    relative overflow-hidden rounded-2xl p-4 cursor-pointer
                    transition-all duration-300
                    ${isActive ? "ring-2 scale-105" : "hover:scale-102"}
                  `}
                  style={{
                    background: theme.backgroundImage,
                  }}
                  onMouseEnter={() => setPreviewTheme(theme.id as ThemeId)}
                  onMouseLeave={() => setPreviewTheme(null)}
                  onClick={() => handleThemeSelect(theme.id as ThemeId)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: theme.primaryColor }}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    >
                      <Sparkles className="w-4 h-4 text-white" />
                    </motion.div>
                  )}

                  {/* Theme icon */}
                  <div
                    className="w-10 h-10 rounded-xl mb-3 flex items-center justify-center"
                    style={{ backgroundColor: `${theme.primaryColor}30` }}
                  >
                    <ThemeIcon className="w-5 h-5" style={{ color: theme.primaryColor }} />
                  </div>

                  {/* Theme name */}
                  <h3 className="font-semibold mb-1" style={{ color: theme.textColor }}>
                    {theme.name}
                  </h3>

                  {/* Description */}
                  <p className="text-xs opacity-60 mb-3" style={{ color: theme.textColor }}>
                    {theme.description}
                  </p>

                  {/* Color preview */}
                  <div className="flex space-x-1">
                    {theme.previewColors.slice(0, 4).map((color, i) => (
                      <div
                        key={i}
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>

                  {/* Preview indicator */}
                  {isPreviewing && !isActive && (
                    <motion.div
                      className="absolute bottom-2 right-2 text-xs px-2 py-1 rounded-full"
                      style={{ backgroundColor: `${theme.primaryColor}40` }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <span style={{ color: theme.textColor }}>Preview</span>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Mood mapping info */}
          {autoMoodTheme && (
            <motion.div
              className="mt-6 p-4 rounded-xl bg-white/5"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
            >
              <p className="text-sm opacity-70 mb-3" style={{ color: themeConfig?.textColor }}>
                Moods will map to these themes:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                <div className="flex items-center space-x-2">
                  <span className="opacity-60" style={{ color: themeConfig?.textColor }}>Happy:</span>
                  <span style={{ color: themeConfig?.primaryColor }}>Sunset Coast</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="opacity-60" style={{ color: themeConfig?.textColor }}>Sad:</span>
                  <span style={{ color: themeConfig?.primaryColor }}>Midnight Galaxy</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="opacity-60" style={{ color: themeConfig?.textColor }}>Tired:</span>
                  <span style={{ color: themeConfig?.primaryColor }}>Soft Cloud</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="opacity-60" style={{ color: themeConfig?.textColor }}>Calm:</span>
                  <span style={{ color: themeConfig?.primaryColor }}>Ocean Night</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="opacity-60" style={{ color: themeConfig?.textColor }}>Excited:</span>
                  <span style={{ color: themeConfig?.primaryColor }}>Purple Cosmos</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="opacity-60" style={{ color: themeConfig?.textColor }}>Loved:</span>
                  <span style={{ color: themeConfig?.primaryColor }}>Sunset Coast</span>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Companion Section */}
        <motion.div
          className="mb-6 p-6 rounded-2xl"
          style={{
            background: themeConfig?.cardStyle.background,
            border: themeConfig?.cardStyle.border,
            backdropFilter: "blur(12px)",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.23 }}
        >
          <div className="flex items-center space-x-3 mb-4">
            <PawPrint className="w-5 h-5" style={{ color: themeConfig?.primaryColor }} />
            <h2 className="text-lg font-semibold" style={{ color: themeConfig?.textColor }}>
              Choose Your AI Companion
            </h2>
          </div>

          <p className="text-sm opacity-60 mb-6" style={{ color: themeConfig?.textColor }}>
            Select a companion to journey through your universe with you
          </p>

          <CompanionSelector currentPlan="free" />
        </motion.div>

        {/* Notifications Section */}
        <motion.div
          className="mb-6 p-6 rounded-2xl"
          style={{
            background: themeConfig?.cardStyle.background,
            border: themeConfig?.cardStyle.border,
            backdropFilter: "blur(12px)",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <div className="flex items-center space-x-3 mb-4">
            <Bell className="w-5 h-5" style={{ color: themeConfig?.accentColor }} />
            <h2 className="text-lg font-semibold" style={{ color: themeConfig?.textColor }}>
              Notifications
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium" style={{ color: themeConfig?.textColor }}>
                  Push Notifications
                </div>
                <div className="text-sm opacity-50" style={{ color: themeConfig?.textColor }}>
                  Get notified about your universe
                </div>
              </div>
              <motion.button
                onClick={() => setSettings({ ...settings, notifications: !settings.notifications })}
                className={`w-14 h-8 rounded-full p-1 transition-colors ${settings.notifications ? "bg-purple-500" : "bg-white/10"}`}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="w-6 h-6 rounded-full bg-white shadow-lg"
                  animate={{ x: settings.notifications ? 24 : 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </motion.button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium" style={{ color: themeConfig?.textColor }}>
                  Email Updates
                </div>
                <div className="text-sm opacity-50" style={{ color: themeConfig?.textColor }}>
                  Weekly memory summaries
                </div>
              </div>
              <motion.button
                onClick={() => setSettings({ ...settings, emailUpdates: !settings.emailUpdates })}
                className={`w-14 h-8 rounded-full p-1 transition-colors ${settings.emailUpdates ? "bg-purple-500" : "bg-white/10"}`}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="w-6 h-6 rounded-full bg-white shadow-lg"
                  animate={{ x: settings.emailUpdates ? 24 : 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Save Button */}
        <motion.div
          className="flex justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <GlowButton color="purple" onClick={handleSave} disabled={isSaving}>
            <Save className="w-5 h-5 mr-2" />
            {isSaving ? "Saving..." : "Save Changes"}
          </GlowButton>

          <motion.button
            className="px-6 py-3 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors flex items-center space-x-2 border border-white/20"
            style={{
              backdropFilter: "blur(12px)",
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <ThemeProvider>
      <SettingsContent />
    </ThemeProvider>
  );
}
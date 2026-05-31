"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Share2, BookOpen, Music, Sparkles, Quote as QuoteIcon, PawPrint, Camera, Edit2, Clock } from "lucide-react";
import Link from "next/link";
import FloatingParticles from "@/components/FloatingParticles";
import DiaryCard from "@/components/DiaryCard";
import FloatingDecoration from "@/components/FloatingDecoration";
import PetAvatar from "@/components/PetAvatar";
import { ThemeProvider, useTheme } from "@/contexts/ThemeContext";
import { THEMES } from "@/lib/themes";
import { MOOD_CONFIGS } from "@/types";
import { getSelectedCompanion } from "@/lib/companions";
import FloatingCompanion from "@/components/FloatingCompanion";
import ScrapbookPhotoWall from "@/components/ScrapbookPhotoWall";
import MagicalUniverseBackground from "@/components/MagicalUniverseBackground";
import FloatingPlanets from "@/components/FloatingPlanets";
import MoodPlanet from "@/components/MoodPlanet";
import FloatingMusicPlayer from "@/components/FloatingMusicPlayer";
import { loadTodayEntry, convertToDailyEntry } from "@/lib/todayEntryStorage";
import { DailyEntry } from "@/types";

// Valid mood types
const VALID_MOODS = ["happy", "sad", "tired", "calm", "excited"] as const;
type ValidMood = (typeof VALID_MOODS)[number];

// Helper to get a safe mood with fallback
function getSafeMood(mood: string | undefined | null): ValidMood {
  if (!mood) return "calm";
  const lowerMood = mood.toLowerCase().trim();
  if (VALID_MOODS.includes(lowerMood as ValidMood)) {
    return lowerMood as ValidMood;
  }
  return "calm";
}

function WorldContent() {
  const { theme, autoMoodTheme, currentTheme, updateFromMoods } = useTheme();
  const [mood, setMood] = useState<ValidMood>("calm");
  const [showPet, setShowPet] = useState(false);
  const [companion, setCompanion] = useState(() => getSelectedCompanion());
  const [todayEntry, setTodayEntry] = useState<DailyEntry | null>(null);

  // Load companion on mount
  useEffect(() => {
    setCompanion(getSelectedCompanion());
  }, []);

  // Reload today entry when component mounts (in case it was just saved)
  useEffect(() => {
    const savedEntry = loadTodayEntry();
    const entry = savedEntry ? convertToDailyEntry(savedEntry) : null;
    setTodayEntry(entry);
  }, []);

  // Safely get mood config with fallback
  const moodConfig = useMemo(() => {
    const safeMood = getSafeMood(mood);
    return MOOD_CONFIGS[safeMood] || MOOD_CONFIGS.calm;
  }, [mood]);

  // Set mood from entry and update theme if auto is enabled
  useEffect(() => {
    if (todayEntry?.world_theme) {
      const safeMood = getSafeMood(todayEntry.world_theme);
      setMood(safeMood);

      if (autoMoodTheme && todayEntry?.mood_tags && Array.isArray(todayEntry.mood_tags)) {
        // Filter to only valid moods
        const validMoods = todayEntry.mood_tags
          .filter((m): m is ValidMood => VALID_MOODS.includes(m as ValidMood));
        if (validMoods.length > 0) {
          updateFromMoods(validMoods);
        }
      }
    }
  }, [todayEntry, autoMoodTheme, updateFromMoods]);

  // Use current theme from context with fallback
  const activeTheme = useMemo(() => {
    return theme === "auto" ? currentTheme : (THEMES[theme as keyof typeof THEMES] || THEMES["midnight-galaxy"]);
  }, [theme, currentTheme]);

  const themeConfig = useMemo(() => {
    return activeTheme || THEMES["midnight-galaxy"];
  }, [activeTheme]);

  const decorations = [
    { type: "star", x: 5, y: 8 },
    { type: "star", x: 95, y: 5 },
    { type: "spark", x: 12, y: 88 },
    { type: "spark", x: 90, y: 82 },
    { type: "spark", x: 3, y: 45 },
    { type: "spark", x: 97, y: 40 },
    { type: "constellation", x: 20, y: 18 },
    { type: "constellation", x: 80, y: 12 },
    { type: "meteor", x: 70, y: 5 },
  ];

  return (
    <div
      className="relative min-h-screen overflow-hidden transition-all duration-700"
      style={{
        background: themeConfig.backgroundImage,
      }}
    >
      {/* Magical universe background with nebula layers, moon glow, parallax, and shooting stars */}
      <MagicalUniverseBackground mood={mood} intensity="high" parallaxStrength={0.6} />

      {/* Floating background planets */}
      <FloatingPlanets mood={mood} />

      {/* Gradient overlay */}
      <div
        className="fixed inset-0 z-0"
        style={{
          background: themeConfig.gradientOverlay,
        }}
      />

      {/* Floating particles */}
      <FloatingParticles
        mood={mood}
        count={Math.floor(themeConfig.particleStyle.count * 0.6)}
      />

      {/* Decorations */}
      {decorations.map((decoration, i) => (
        <FloatingDecoration
          key={i}
          type={decoration.type}
          x={decoration.x}
          y={decoration.y}
          size={0.6 + (i % 3) * 0.15}
        />
      ))}

      {/* Main Content */}
      <div className="relative z-10 pt-16 pb-10 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-block mb-3"
              animate={{ rotate: [0, 8, 0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <Sparkles
                className="w-7 h-7 mx-auto"
                style={{ color: themeConfig.primaryColor }}
              />
            </motion.div>
            <h1
              className="text-4xl md:text-6xl font-bold mb-2"
              style={{
                color: themeConfig.textColor,
                textShadow: `0 0 40px ${themeConfig.primaryColor}50, 0 0 80px ${themeConfig.primaryColor}30`,
              }}
            >
              {todayEntry ? "Today&apos;s Universe" : "Your Universe"}
            </h1>
            <motion.p
              className="text-lg md:text-xl"
              style={{ color: `${themeConfig.textColor}75` }}
              animate={{ opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              {todayEntry
                ? `Capturing the ${moodConfig?.emoji || "✨"} moments of your day`
                : `${moodConfig?.description || "A peaceful universe awaits."} ${moodConfig?.emoji || "✨"}`
              }
            </motion.p>
          </motion.div>

          {/* Mood Planet - replaces empty orbit */}
          <motion.div
            className="flex justify-center mb-8"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.1 }}
          >
            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <MoodPlanet mood={mood} size={160} orbitSpeed={1.2} glowIntensity={0.6} />
            </motion.div>
          </motion.div>

          {/* Empty State - No Entry Today */}
          {!todayEntry && (
            <motion.div
              className="max-w-xl mx-auto mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div
                className="p-8 rounded-3xl backdrop-blur-xl border text-center"
                style={{
                  background: themeConfig.cardStyle.background,
                  border: themeConfig.cardStyle.border,
                  backdropFilter: themeConfig.cardStyle.backdrop,
                  boxShadow: `0 0 40px ${themeConfig.primaryColor}30`,
                }}
              >
                <motion.div
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Sparkles
                    className="w-16 h-16 mx-auto mb-4"
                    style={{ color: themeConfig.accentColor }}
                  />
                </motion.div>
                <h2
                  className="text-2xl font-bold mb-3"
                  style={{ color: themeConfig.textColor }}
                >
                  Your universe is waiting to be created
                </h2>
                <p
                  className="mb-6 leading-relaxed"
                  style={{ color: `${themeConfig.textColor}70` }}
                >
                  Capture today&apos;s moments, your feelings, and your journey through the cosmos.
                  Every detail paints your unique universe.
                </p>
                <div className="flex flex-wrap justify-center gap-3 mb-6">
                  <div className="flex items-center space-x-2 px-4 py-2 rounded-xl"
                    style={{ background: `${themeConfig.primaryColor}20` }}
                  >
                    <Camera className="w-4 h-4" style={{ color: themeConfig.accentColor }} />
                    <span className="text-sm" style={{ color: themeConfig.textColor }}>Photos</span>
                  </div>
                  <div className="flex items-center space-x-2 px-4 py-2 rounded-xl"
                    style={{ background: `${themeConfig.primaryColor}20` }}
                  >
                    <Music className="w-4 h-4" style={{ color: themeConfig.accentColor }} />
                    <span className="text-sm" style={{ color: themeConfig.textColor }}>Music</span>
                  </div>
                  <div className="flex items-center space-x-2 px-4 py-2 rounded-xl"
                    style={{ background: `${themeConfig.primaryColor}20` }}
                  >
                    <QuoteIcon className="w-4 h-4" style={{ color: themeConfig.accentColor }} />
                    <span className="text-sm" style={{ color: themeConfig.textColor }}>Thoughts</span>
                  </div>
                  <div className="flex items-center space-x-2 px-4 py-2 rounded-xl"
                    style={{ background: `${themeConfig.primaryColor}20` }}
                  >
                    <BookOpen className="w-4 h-4" style={{ color: themeConfig.accentColor }} />
                    <span className="text-sm" style={{ color: themeConfig.textColor }}>Activities</span>
                  </div>
                </div>
                <Link href="/today">
                  <motion.button
                    className="px-8 py-4 rounded-full text-white font-medium flex items-center justify-center space-x-2 mx-auto"
                    style={{
                      background: `linear-gradient(135deg, ${themeConfig.primaryColor}, ${themeConfig.accentColor})`,
                      boxShadow: `0 0 30px ${themeConfig.primaryColor}50`,
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Edit2 className="w-5 h-5" />
                    <span>Create Today&apos;s Universe</span>
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          )}

          {/* Main Layout: Content Left, Companion Right */}
          <div className="grid lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {/* Left Column - Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* AI Summary */}
              {todayEntry?.ai_summary && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div
                    className="p-5 rounded-3xl backdrop-blur-xl border"
                    style={{
                      background: themeConfig.cardStyle.background,
                      border: themeConfig.cardStyle.border,
                      backdropFilter: themeConfig.cardStyle.backdrop,
                    }}
                  >
                    <div className="flex items-center space-x-2 mb-3">
                      <Sparkles
                        className="w-5 h-5"
                        style={{ color: themeConfig.primaryColor }}
                      />
                      <h2
                        className="text-xl font-semibold"
                        style={{ color: themeConfig.textColor }}
                      >
                        Universe Reflection
                      </h2>
                    </div>
                    <p
                      className="text-lg leading-relaxed italic text-center"
                      style={{ color: `${themeConfig.textColor}85` }}
                    >
                      &ldquo;{todayEntry.ai_summary}&rdquo;
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Scrapbook Photo Wall */}
              {todayEntry && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  <div className="p-5 rounded-3xl backdrop-blur-xl border"
                    style={{
                      background: themeConfig.cardStyle.background,
                      border: themeConfig.cardStyle.border,
                      backdropFilter: themeConfig.cardStyle.backdrop,
                    }}
                  >
                    <div className="flex items-center space-x-2 mb-5">
                      <Heart
                        className="w-5 h-5"
                        style={{ color: themeConfig.accentColor }}
                      />
                      <h2
                        className="text-xl font-semibold"
                        style={{ color: themeConfig.textColor }}
                      >
                        Memory Scrapbook
                      </h2>
                    </div>
                    <div className="min-h-[320px]">
                      <ScrapbookPhotoWall photos={todayEntry.photo_urls || []} />
                    </div>
                  </div>
                </motion.div>
              )}


              {/* Diary Card */}
              {todayEntry && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                >
                  <div className="p-5 rounded-3xl backdrop-blur-xl border"
                    style={{
                      background: themeConfig.cardStyle.background,
                      border: themeConfig.cardStyle.border,
                      backdropFilter: themeConfig.cardStyle.backdrop,
                    }}
                  >
                    <div className="flex items-center space-x-2 mb-3">
                      <QuoteIcon
                        className="w-5 h-5"
                        style={{ color: themeConfig.primaryColor }}
                      />
                      <h2
                        className="text-xl font-semibold"
                        style={{ color: themeConfig.textColor }}
                      >
                        Your Words
                      </h2>
                    </div>
                    <DiaryCard
                      diaryText={todayEntry.diary_text || "No diary entry today"}
                      date={new Date().toISOString()}
                      mood={mood}
                    />
                  </div>
                </motion.div>
              )}

              {/* Activities & Info */}
              {todayEntry && (
                <div className="grid md:grid-cols-2 gap-4">
                  <motion.div
                    className="p-5 rounded-3xl backdrop-blur-xl border"
                    style={{
                      background: themeConfig.cardStyle.background,
                      border: themeConfig.cardStyle.border,
                      backdropFilter: themeConfig.cardStyle.backdrop,
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div className="flex items-center space-x-2 mb-3">
                      <BookOpen
                        className="w-4 h-4"
                        style={{ color: themeConfig.accentColor }}
                      />
                      <h2
                        className="text-lg font-semibold"
                        style={{ color: themeConfig.textColor }}
                      >
                        Activities
                      </h2>
                    </div>
                    <p
                      className="leading-relaxed text-sm"
                      style={{ color: `${themeConfig.textColor}80` }}
                    >
                      {todayEntry.activities || "No activities recorded today"}
                    </p>
                  </motion.div>

                  <motion.div
                    className="p-5 rounded-3xl backdrop-blur-xl border"
                    style={{
                      background: themeConfig.cardStyle.background,
                      border: themeConfig.cardStyle.border,
                      backdropFilter: themeConfig.cardStyle.backdrop,
                    }}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.45 }}
                  >
                    <div className="flex justify-between items-center">
                      {todayEntry.location && (
                        <div>
                          <div
                            className="text-xs mb-1"
                            style={{ color: `${themeConfig.textColor}50` }}
                          >
                            Location
                          </div>
                          <div
                            className="font-medium text-sm"
                            style={{ color: themeConfig.textColor }}
                          >
                            {todayEntry.location}
                          </div>
                        </div>
                      )}
                      {todayEntry.weather && (
                        <div>
                          <div
                            className="text-xs mb-1"
                            style={{ color: `${themeConfig.textColor}50` }}
                          >
                            Weather
                          </div>
                          <div
                            className="font-medium text-sm"
                            style={{ color: themeConfig.textColor }}
                          >
                            {todayEntry.weather}
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>
              )}
            </div>

            {/* Right Column - Floating Companion */}
            <div className="lg:col-span-1">
              <div className="sticky top-6">
                <FloatingCompanion
                  companion={companion}
                  themeTextColor={themeConfig.textColor}
                  themeCardBackground={themeConfig.cardStyle.background}
                  themeCardBorder={themeConfig.cardStyle.border}
                  themeCardBackdrop={themeConfig.cardStyle.backdrop}
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Link href="/pet">
              <motion.button
                className="px-6 py-4 rounded-full backdrop-blur-xl border-2 flex items-center space-x-2 text-lg font-medium"
                style={{
                  background: themeConfig.cardStyle.background,
                  borderColor: `${companion.colors.primary}60`,
                  backdropFilter: themeConfig.cardStyle.backdrop,
                  color: themeConfig.textColor,
                  boxShadow: `0 0 30px ${companion.colors.glow}50`,
                }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: `0 0 45px ${companion.colors.glow}80`,
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Sparkles className="w-5 h-5" style={{ color: companion.colors.primary }} />
                <span>Talk to {companion.name}</span>
              </motion.button>
            </Link>

            <Link href="/records">
              <motion.button
                className="px-6 py-4 rounded-full backdrop-blur-xl border-2 flex items-center space-x-2 text-lg font-medium"
                style={{
                  background: themeConfig.cardStyle.background,
                  borderColor: `${themeConfig.accentColor}60`,
                  backdropFilter: themeConfig.cardStyle.backdrop,
                  color: themeConfig.textColor,
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Clock className="w-5 h-5" style={{ color: themeConfig.accentColor }} />
                <span>View Past Days</span>
              </motion.button>
            </Link>

            {todayEntry ? (
              <motion.button
                className="px-6 py-4 rounded-full backdrop-blur-xl border-2 flex items-center space-x-2 text-lg font-medium"
                style={{
                  background: themeConfig.cardStyle.background,
                  borderColor: `${themeConfig.accentColor}60`,
                  backdropFilter: themeConfig.cardStyle.backdrop,
                  color: themeConfig.textColor,
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Share2 className="w-5 h-5" style={{ color: themeConfig.accentColor }} />
                <span>Share Universe</span>
              </motion.button>
            ) : (
              <Link href="/today">
                <motion.button
                  className="px-6 py-4 rounded-full backdrop-blur-xl border-2 flex items-center space-x-2 text-lg font-medium"
                  style={{
                    background: `linear-gradient(135deg, ${themeConfig.primaryColor}, ${themeConfig.accentColor})`,
                    borderColor: `${themeConfig.primaryColor}60`,
                    backdropFilter: themeConfig.cardStyle.backdrop,
                    color: "white",
                    boxShadow: `0 0 30px ${themeConfig.primaryColor}50`,
                  }}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: `0 0 45px ${themeConfig.primaryColor}80`,
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Edit2 className="w-5 h-5" />
                  <span>Create Today&apos;s Entry</span>
                </motion.button>
              </Link>
            )}
          </motion.div>
        </div>
      </div>

      {/* Pet Avatar (floating) */}
      <AnimatePresence>
        {showPet && (
          <>
            <motion.div
              className="fixed inset-0 backdrop-blur-sm z-40"
              style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPet(false)}
            />
            <motion.div
              className="fixed bottom-24 right-8 z-50"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
            >
              <div
                className="p-4 rounded-3xl backdrop-blur-xl border"
                style={{
                  background: themeConfig.cardStyle.background,
                  border: themeConfig.cardStyle.border,
                  backdropFilter: themeConfig.cardStyle.backdrop,
                }}
              >
                <PetAvatar size="xl" mood={mood} isSpeaking={false} />
                <p
                  className="text-center mt-3 text-sm"
                  style={{ color: `${themeConfig.textColor}70` }}
                >
                  Hi! I&apos;m Star. How can I help you today? ✨
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating companion button */}
      <Link href="/pet">
        <motion.button
          className="fixed bottom-8 right-8 w-20 h-20 rounded-full flex items-center justify-center z-30 border-2 border-white/30"
          style={{
            background: `linear-gradient(135deg, ${companion.colors.primary}, ${companion.colors.accent})`,
            boxShadow: `0 0 35px ${companion.colors.glow}, 0 0 70px ${companion.colors.glow}50`,
          }}
          animate={{
            scale: [1, 1.08, 1],
            y: [0, -6, 0],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="text-3xl">{companion.emoji}</span>
        </motion.button>
      </Link>

      {/* Floating Music Player */}
      <FloatingMusicPlayer
        themeColors={{
          primary: themeConfig.primaryColor,
          secondary: themeConfig.textColor,
          accent: themeConfig.accentColor,
          glow: companion.colors.glow,
        }}
        initialTrack={todayEntry?.music_url ? {
          id: "existing-track",
          title: todayEntry.music_title || "Untitled Track",
          artist: "From your universe",
          coverUrl: null,
          audioUrl: todayEntry.music_url,
          source: "mp3" as const,
          addedAt: new Date().toISOString(),
        } : undefined}
      />
    </div>
  );
}

export default function WorldPage() {
  return (
    <ThemeProvider>
      <WorldContent />
    </ThemeProvider>
  );
}
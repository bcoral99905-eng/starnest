"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Sparkles,
  Camera,
  Music as MusicIcon,
  Quote as QuoteIcon,
  BookOpen,
  MapPin,
  Cloud,
  Star,
  ArrowLeft,
} from "lucide-react";
import StarBackground from "@/components/StarBackground";
import FloatingParticles from "@/components/FloatingParticles";
import { getAllRecords, formatDate, formatFullDate, hasAnyRecords, DailyRecord } from "@/lib/recordsStorage";
import { MOOD_CONFIGS } from "@/types";

// Type to handle both old and new record structures
interface SafeRecord {
  date: string;
  photos: string[];
  diary: string;
  activities: string;
  mood: string[];
  music: string | null;
  weather: string;
  location: string;
  createdAt: string;
  updatedAt: string;
  moodTags?: string[]; // Old structure support
}

function normalizeRecord(record: DailyRecord | any): SafeRecord {
  const moods = record.mood || record.moodTags || [];
  const moodArray = Array.isArray(moods) ? moods : [];

  return {
    date: record.date,
    photos: record.photos || record.data?.photos || [],
    diary: record.diary || record.data?.diary || record.data?.diaryText || "",
    activities: record.activities || record.data?.activities || "",
    mood: moodArray,
    music: record.music || record.data?.music || record.data?.musicTitle || null,
    weather: record.weather || record.data?.weather || "",
    location: record.location || record.data?.location || "",
    createdAt: record.createdAt || record.data?.createdAt || new Date().toISOString(),
    updatedAt: record.updatedAt || record.data?.updatedAt || new Date().toISOString(),
    moodTags: moodArray,
  };
}

// Helper to safely get fields from either structure
const getRecordField = (record: DailyRecord | any, field: string, fallback: any = null) => {
  if (record && typeof record === "object") {
    return record[field] ?? record.data?.[field] ?? fallback;
  }
  return fallback;
};

export default function RecordsPage() {
  const [records, setRecords] = useState<DailyRecord[]>([]);
  const [normalizedRecords, setNormalizedRecords] = useState<SafeRecord[]>([]);
  const [hasRecords, setHasRecords] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Load records only on client-side mount
  useEffect(() => {
    setMounted(true);
    loadRecords();
  }, []);

  // Reload records when page gets focus (in case user just saved from /today)
  useEffect(() => {
    const handleFocus = () => loadRecords();
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, []);

  // Reload when visibility changes (tab switching)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        loadRecords();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  function loadRecords() {
    const loadedRecords = getAllRecords();
    const normalized = loadedRecords.map(normalizeRecord);
    setRecords(loadedRecords);
    setNormalizedRecords(normalized);
    setHasRecords(normalized.length > 0);
  }

  const getSafeMood = (mood: string) => {
    return MOOD_CONFIGS[mood as keyof typeof MOOD_CONFIGS] || MOOD_CONFIGS.calm;
  };

  const getRecordMoods = (record: DailyRecord | any): string[] => {
    const moods = record.mood || record.moodTags || [];
    return Array.isArray(moods) ? moods : [];
  };

  const getSafePhotos = (record: DailyRecord | any): string[] => {
    const photos = record.photos || record.data?.photos || [];
    return Array.isArray(photos) ? photos : [];
  };

  const getSafeDiary = (record: DailyRecord | any): string => {
    return record.diary || record.data?.diary || record.data?.diaryText || "";
  };

  const getSafeMusic = (record: DailyRecord | any): string | null => {
    return record.music || record.data?.music || record.data?.musicTitle || null;
  };

  const getSafeActivities = (record: DailyRecord | any): string => {
    return record.activities || record.data?.activities || "";
  };

  const getSafeWeather = (record: DailyRecord | any): string => {
    return record.weather || record.data?.weather || "";
  };

  const getSafeLocation = (record: DailyRecord | any): string => {
    return record.location || record.data?.location || "";
  };

  return (
    <div className="relative min-h-screen pt-20 pb-10 px-4 overflow-hidden">
      {/* Background effects */}
      <StarBackground mood="calm" intensity="medium" />
      <FloatingParticles mood="calm" count={25} />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link href="/world">
            <motion.button
              className="absolute top-4 left-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white/70 hover:text-white"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
          </Link>

          <motion.div
            className="inline-block mb-3"
            animate={{ rotate: [0, 8, 0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <Star className="w-8 h-8 mx-auto text-purple-400" />
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 bg-clip-text text-transparent mb-2">
            Your Cosmic Timeline
          </h1>
          <p className="text-white/60">
            Every star in your universe tells a story
          </p>
        </motion.div>

        {/* Empty State */}
        {!mounted ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-white/50">Loading your cosmic timeline...</div>
          </motion.div>
        ) : !hasRecords ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <motion.div
              animate={{
                y: [0, -10, 0],
                scale: [1, 1.05, 1],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block mb-6"
            >
              <Sparkles className="w-24 h-24 mx-auto text-white/30" />
            </motion.div>
            <h2 className="text-2xl font-semibold text-white/80 mb-3">
              Your universe is waiting for its first memory
            </h2>
            <p className="text-white/50 mb-8 max-w-md mx-auto">
              Start recording your days and watch your universe grow with every captured moment.
            </p>
            <Link href="/today">
              <motion.button
                className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Create Your First Memory
              </motion.button>
            </Link>
            {/* Debug button */}
            <div className="mt-6">
              <button
                onClick={() => {
                  console.log("LocalStorage records:", localStorage.getItem("starnest_records"));
                  loadRecords();
                }}
                className="text-xs text-white/30 hover:text-white/50 underline"
              >
                Debug: Reload records
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-16 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-pink-500 to-yellow-500 opacity-30" />

            {/* Records */}
            <div className="space-y-8">
              {records.map((record, index) => {
                const moods = getRecordMoods(record);
                const primaryMood = moods.length > 0 ? moods[0] : "calm";
                const moodConfig = getSafeMood(primaryMood);
                const photos = getSafePhotos(record);
                const diary = getSafeDiary(record);
                const activities = getSafeActivities(record);
                const music = getSafeMusic(record);
                const weather = getSafeWeather(record);
                const location = getSafeLocation(record);

                return (
                  <motion.div
                    key={record.date}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative pl-16 md:pl-32"
                  >
                    {/* Timeline dot */}
                    <motion.div
                      className="absolute left-6 md:left-[58px] top-6 w-4 h-4 rounded-full border-4 bg-white"
                      style={{
                        borderColor: moodConfig.color,
                        boxShadow: `0 0 20px ${moodConfig.color}50`,
                      }}
                      whileHover={{ scale: 1.3 }}
                    />

                    {/* Date badge */}
                    <div className="absolute left-14 md:left-[74px] top-2 -translate-x-1/2">
                      <div
                        className="px-3 py-1 rounded-full text-xs font-medium backdrop-blur-xl border"
                        style={{
                          background: `${moodConfig.color}30`,
                          borderColor: `${moodConfig.color}50`,
                          color: moodConfig.color,
                        }}
                      >
                        {formatDate(record.date)}
                      </div>
                    </div>

                    {/* Record Card */}
                    <Link href={`/records/${record.date}`}>
                      <motion.div
                        className="p-6 rounded-3xl backdrop-blur-xl border cursor-pointer hover:scale-[1.02] transition-transform"
                        style={{
                          background: "rgba(255, 255, 255, 0.05)",
                          border: "1px solid rgba(255, 255, 255, 0.1)",
                          boxShadow: `0 0 30px ${moodConfig.color}20`,
                        }}
                        whileHover={{
                          boxShadow: `0 0 40px ${moodConfig.color}40`,
                        }}
                      >
                        {/* Photos preview */}
                        {photos.length > 0 && (
                          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                            {photos.slice(0, 4).map((photo, i) => (
                              <div
                                key={i}
                                className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden"
                                style={{ transform: `${(i - 1) * 5}deg` }}
                              >
                                <img
                                  src={photo}
                                  alt={`Memory ${i + 1}`}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            ))}
                            {photos.length > 4 && (
                              <div className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden flex items-center justify-center bg-white/10">
                                <span className="text-white/60 text-sm">
                                  +{photos.length - 4}
                                </span>
                              </div>
                            )}
                          </div>
                        )}

                        {/* One-line diary */}
                        {diary && (
                          <div className="flex items-start space-x-2 mb-3">
                            <QuoteIcon
                              className="w-4 h-4 flex-shrink-0 mt-0.5"
                              style={{ color: moodConfig.color }}
                            />
                            <p className="text-white/80 italic text-sm flex-1">
                              &ldquo;{diary}&rdquo;
                            </p>
                          </div>
                        )}

                        {/* Mood tags - always show if exists */}
                        {moods.length > 0 && (
                          <div className="flex items-center space-x-2 mb-3">
                            <Star className="w-3 h-3" style={{ color: moodConfig.color }} />
                            <div className="flex flex-wrap gap-2">
                              {moods.map((m) => {
                                const mConfig = getSafeMood(m);
                                return (
                                  <span
                                    key={m}
                                    className="px-2 py-0.5 rounded-full text-xs"
                                    style={{
                                      background: `${mConfig.color}30`,
                                      color: mConfig.color,
                                    }}
                                  >
                                    {mConfig.emoji} {m}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Music */}
                        {music && (
                          <div className="flex items-center space-x-1 mb-3">
                            <MusicIcon className="w-3 h-3 text-white/60" />
                            <span className="text-xs text-white/60 truncate">
                              {music}
                            </span>
                          </div>
                        )}

                        {/* Location */}
                        {location && (
                          <div className="flex items-center space-x-1 mb-3">
                            <MapPin className="w-3 h-3 text-white/60" />
                            <span className="text-xs text-white/60 truncate">
                              {location}
                            </span>
                          </div>
                        )}

                        {/* Weather */}
                        {weather && (
                          <div className="flex items-center space-x-1 mb-3">
                            <Cloud className="w-3 h-3 text-white/60" />
                            <span className="text-xs text-white/60 truncate">
                              {weather}
                            </span>
                          </div>
                        )}

                        {/* Activities */}
                        {activities && (
                          <div className="flex items-start space-x-2 pt-3 border-t border-white/10">
                            <BookOpen className="w-3 h-3 flex-shrink-0 mt-0.5 text-white/60" />
                            <p className="text-xs text-white/50 line-clamp-2">
                              {activities}
                            </p>
                          </div>
                        )}
                      </motion.div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Sparkles,
  Music as MusicIcon,
  Quote as QuoteIcon,
  BookOpen,
  MapPin,
  Cloud,
  Star,
  ArrowLeft,
  Heart,
} from "lucide-react";
import StarBackground from "@/components/StarBackground";
import FloatingParticles from "@/components/FloatingParticles";
import ScrapbookPhotoWall from "@/components/ScrapbookPhotoWall";
import { getDailyRecord, formatFullDate, DailyRecord } from "@/lib/recordsStorage";
import { MOOD_CONFIGS, Mood } from "@/types";

export default function RecordDetailPage() {
  const params = useParams();
  const dateParam = typeof params.date === "string" ? params.date : params.date?.[0];
  const [record, setRecord] = useState<DailyRecord | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Load data on mount (client-side only)
  useEffect(() => {
    setMounted(true);
    if (dateParam) {
      const found = getDailyRecord(dateParam);
      if (found) {
        setRecord(found);
      } else {
        setNotFound(true);
      }
    }
  }, [dateParam]);

  const getSafeMood = (mood: string) => {
    return MOOD_CONFIGS[mood as keyof typeof MOOD_CONFIGS] || MOOD_CONFIGS.calm;
  };

  if (!mounted) {
    return (
      <div className="relative min-h-screen pt-20 pb-10 px-4 overflow-hidden">
        <StarBackground mood="calm" intensity="medium" />
        <FloatingParticles mood="calm" count={25} />
        <div className="relative z-10 max-w-2xl mx-auto text-center py-16">
          <div className="text-white/50">Loading your star...</div>
        </div>
      </div>
    );
  }

  if (!dateParam) {
    return (
      <div className="relative min-h-screen pt-20 pb-10 px-4 overflow-hidden">
        <StarBackground mood="calm" intensity="medium" />
        <FloatingParticles mood="calm" count={25} />
        <div className="relative z-10 max-w-2xl mx-auto text-center py-16">
          <div className="text-white/50">Invalid date</div>
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="relative min-h-screen pt-20 pb-10 px-4 overflow-hidden">
        <StarBackground mood="calm" intensity="medium" />
        <FloatingParticles mood="calm" count={25} />
        <div className="relative z-10 max-w-2xl mx-auto text-center py-16">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block mb-6"
          >
            <Sparkles className="w-16 h-16 text-white/30" />
          </motion.div>
          <h1 className="text-2xl font-semibold text-white/80 mb-4">
            Star Not Found
          </h1>
          <p className="text-white/50 mb-8">
            This memory seems to have drifted away into another galaxy...
          </p>
          <Link href="/records">
            <motion.button
              className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowLeft className="w-4 h-4 inline mr-2" />
              Back to Timeline
            </motion.button>
          </Link>
        </div>
      </div>
    );
  }

  if (!record) {
    return (
      <div className="relative min-h-screen pt-20 pb-10 px-4 overflow-hidden">
        <StarBackground mood="calm" intensity="medium" />
        <FloatingParticles mood="calm" count={25} />
        <div className="relative z-10 max-w-2xl mx-auto text-center py-16">
          <div className="text-white/50">Loading your star...</div>
        </div>
      </div>
    );
  }

  // Helper to safely get fields from either structure
  const getRecordField = (field: string, fallback: any = null) => {
    if (!record) return fallback;
    const rec = record as any;
    return (record as any)[field] ?? rec.data?.[field] ?? fallback;
  };

  const getSafeMoods = (): string[] => {
    const moods = getRecordField("mood") || [];
    return Array.isArray(moods) ? moods : [];
  };

  const moods = record.mood || record.mood_tags || [];
  const safeMoods = Array.isArray(moods) ? moods : [];

  const getSafePhotos = (): string[] => {
    const photos = getRecordField("photos", []);
    return Array.isArray(photos) ? photos : [];
  };

  const getSafeDiary = (): string => {
    return getRecordField("diary", "") || getRecordField("diaryText", "");
  };

  const getSafeMusic = (): string | null => {
    return getRecordField("music") || getRecordField("musicTitle") || null;
  };

  const getSafeActivities = (): string => {
    return getRecordField("activities", "");
  };

  const getSafeWeather = (): string => {
    return getRecordField("weather", "");
  };

  const getSafeLocation = (): string => {
    return getRecordField("location", "");
  };

  // Filter moods to only include those in MOOD_CONFIGS
  const validMoods = safeMoods.filter((m) => Object.keys(MOOD_CONFIGS).includes(m));
  const primaryMood = validMoods.length > 0 ? validMoods[0] : "calm";
  const moodConfig = getSafeMood(primaryMood);
  const photos = getSafePhotos();
  const diary = getSafeDiary();
  const activities = getSafeActivities();
  const music = getSafeMusic();
  const weather = getSafeWeather();
  const location = getSafeLocation();

  return (
    <div className="relative min-h-screen pt-20 pb-10 px-4 overflow-hidden">
      <StarBackground mood={primaryMood} intensity="medium" />
      <FloatingParticles mood={primaryMood} count={30} />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link href="/records">
            <motion.button
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white/70 hover:text-white"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
          </Link>
        </motion.div>

        {/* Date header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <motion.div
            className="inline-block mb-4"
            animate={{ rotate: [0, 8, 0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <Star className="w-10 h-10 mx-auto" style={{ color: moodConfig.color }} />
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: moodConfig.color }}>
            {formatFullDate(record.date)}
          </h1>
          <div className="flex justify-center space-x-2">
            {safeMoods.map((mood) => {
              const mConfig = getSafeMood(mood);
              return (
                <span
                  key={mood}
                  className="px-3 py-1 rounded-full text-sm backdrop-blur-xl border"
                  style={{
                    background: `${mConfig.color}30`,
                    borderColor: `${mConfig.color}50`,
                    color: mConfig.color,
                  }}
                >
                  {mConfig.emoji} {mood}
                </span>
              );
            })}
          </div>
        </motion.div>

        {/* Main content */}
        <div className="space-y-6">
          {/* One-line diary */}
          {diary && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div
                className="p-6 rounded-3xl backdrop-blur-xl border text-center"
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  border: `1px solid ${moodConfig.color}30`,
                  boxShadow: `0 0 30px ${moodConfig.color}20`,
                }}
              >
                <QuoteIcon
                  className="w-8 h-8 mx-auto mb-3"
                  style={{ color: moodConfig.color }}
                />
                <p className="text-lg md:text-xl text-white/90 italic">
                  &ldquo;{diary}&rdquo;
                </p>
              </div>
            </motion.div>
          )}

          {/* Photo scrapbook */}
          {photos.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              <div
                className="p-6 rounded-3xl backdrop-blur-xl border"
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                }}
              >
                <div className="flex items-center space-x-2 mb-4">
                  <Heart className="w-5 h-5" style={{ color: moodConfig.color }} />
                  <h2 className="text-xl font-semibold text-white">
                    Memory Scrapbook
                  </h2>
                </div>
                <div className="min-h-[320px]">
                  <ScrapbookPhotoWall photos={photos} />
                </div>
              </div>
            </motion.div>
          )}

          {/* Music card */}
          {music && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div
                className="p-6 rounded-3xl backdrop-blur-xl border"
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                }}
              >
                <div className="flex items-center space-x-2 mb-4">
                  <MusicIcon className="w-5 h-5" style={{ color: moodConfig.color }} />
                  <h2 className="text-xl font-semibold text-white">
                    Soundtrack
                  </h2>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <p className="text-white/80 font-medium">{music}</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Activities */}
          {activities && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <div
                className="p-6 rounded-3xl backdrop-blur-xl border"
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                }}
              >
                <div className="flex items-center space-x-2 mb-4">
                  <BookOpen className="w-5 h-5" style={{ color: moodConfig.color }} />
                  <h2 className="text-xl font-semibold text-white">
                    Activities
                  </h2>
                </div>
                <p className="text-white/70 leading-relaxed">{activities}</p>
              </div>
            </motion.div>
          )}

          {/* Location & Weather */}
          {(location || weather) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y:0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="grid md:grid-cols-2 gap-4">
                {location && (
                  <div
                    className="p-6 rounded-3xl backdrop-blur-xl border"
                    style={{
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                    }}
                  >
                    <div className="flex items-center space-x-2 mb-2">
                      <MapPin className="w-5 h-5" style={{ color: moodConfig.color }} />
                      <h2 className="text-lg font-semibold text-white">Location</h2>
                    </div>
                    <p className="text-white/70">{location}</p>
                  </div>
                )}
                {weather && (
                  <div
                    className="p-6 rounded-3xl backdrop-blur-xl border"
                    style={{
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                    }}
                  >
                    <div className="flex items-center space-x-2 mb-2">
                      <Cloud className="w-5 h-5" style={{ color: moodConfig.color }} />
                      <h2 className="text-lg font-semibold text-white">Weather</h2>
                    </div>
                    <p className="text-white/70">{weather}</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </div>

        {/* Footer */}
        <motion.div
          className="text-center mt-12 pt-8 border-t border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-white/40 text-sm">
            Recorded on {new Date(record.updatedAt || record.createdAt || new Date().toISOString()).toLocaleString()}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
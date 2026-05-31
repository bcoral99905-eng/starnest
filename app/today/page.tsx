"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Upload, X, MapPin, Cloud, Music as MusicIcon, Save, Plus } from "lucide-react";
import GlowButton from "@/components/GlowButton";
import StarBackground from "@/components/StarBackground";
import FloatingParticles from "@/components/FloatingParticles";
import PhotoWall from "@/components/PhotoWall";
import MusicPlayer from "@/components/MusicPlayer";
import MoodTags from "@/components/MoodTags";
import { Mood, MOOD_OPTIONS, WEATHER_OPTIONS } from "@/lib/mock-data";
import { saveTodayEntry, loadTodayEntry, TodayEntryData } from "@/lib/todayEntryStorage";
import { saveDailyRecord } from "@/lib/recordsStorage";

export default function TodayPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  // Form state
  const [photos, setPhotos] = useState<string[]>([]);
  const [musicUrl, setMusicUrl] = useState<string | null>(null);
  const [musicTitle, setMusicTitle] = useState<string | null>(null);
  const [activities, setActivities] = useState("");
  const [selectedMoods, setSelectedMoods] = useState<Mood[]>([]);
  const [diaryText, setDiaryText] = useState("");
  const [location, setLocation] = useState("");
  const [weather, setWeather] = useState("");

  // Load saved entry on mount
  useEffect(() => {
    const saved = loadTodayEntry();
    if (saved) {
      setPhotos(saved.photos);
      setMusicUrl(saved.musicUrl);
      setMusicTitle(saved.musicTitle);
      setActivities(saved.activities);
      setSelectedMoods(saved.moodTags);
      setDiaryText(saved.diaryText);
      setLocation(saved.location);
      setWeather(saved.weather);
    }
  }, []);

  const handleAddPhoto = (file: File) => {
    // Mock upload - in production, upload to R2
    const mockUrl = URL.createObjectURL(file);
    setPhotos([...photos, mockUrl]);
  };

  const handleRemovePhoto = (url: string) => {
    setPhotos(photos.filter((p) => p !== url));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Save to localStorage
    const entryData: TodayEntryData = {
      photos,
      musicUrl,
      musicTitle,
      activities,
      moodTags: selectedMoods,
      diaryText,
      location,
      weather,
      savedAt: new Date().toISOString(),
    };
    saveTodayEntry(entryData);

    // Save to daily records by date
    const todayDate = new Date().toISOString().split("T")[0];
    saveDailyRecord(todayDate, entryData);

    // Mock API call delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Navigate to world page
    router.push("/world");
  };

  return (
    <div className="relative min-h-screen pt-20 pb-10 px-4 overflow-hidden">
      {/* Background effects */}
      <StarBackground mood="calm" intensity="medium" />
      <FloatingParticles mood="calm" count={25} />

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-yellow-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
            Create Today&apos;s World
          </h1>
          <p className="text-white/60">
            What does your universe look like today?
          </p>
        </motion.div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Photos */}
          <motion.div
            className="p-6 rounded-2xl glass-strong"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <label className="block text-sm font-medium text-white/70 mb-3">
              Photos
            </label>
            <PhotoWall
              photos={photos}
              maxPhotos={10}
              onAddPhoto={handleAddPhoto}
              onRemovePhoto={handleRemovePhoto}
            />
          </motion.div>

          {/* Music */}
          <motion.div
            className="p-6 rounded-2xl glass-strong"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <label className="block text-sm font-medium text-white/70 mb-3">
              Music
            </label>

            {musicUrl ? (
              <div className="relative">
                <MusicPlayer
                  musicUrl={musicUrl}
                  musicTitle={musicTitle}
                  onClear={() => {
                    setMusicUrl(null);
                    setMusicTitle(null);
                  }}
                />
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <input
                    type="text"
                    placeholder="Paste music link (Spotify, Apple Music...)"
                    value={musicUrl || ""}
                    onChange={(e) => setMusicUrl(e.target.value)}
                    className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-purple-400/50 transition-colors"
                  />
                </div>
                <div className="text-center text-white/40 text-sm">or</div>
                <label className="flex items-center justify-center px-4 py-3 rounded-xl bg-white/5 border-2 border-dashed border-white/20 hover:border-white/30 cursor-pointer transition-colors">
                  <Upload className="w-5 h-5 mr-2 text-white/40" />
                  <span className="text-white/60">Upload audio file</span>
                  <input
                    type="file"
                    accept="audio/*"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files?.[0]) {
                        setMusicUrl(URL.createObjectURL(e.target.files[0]));
                        setMusicTitle(e.target.files[0].name);
                      }
                    }}
                  />
                </label>
              </div>
            )}
          </motion.div>

          {/* Activities */}
          <motion.div
            className="p-6 rounded-2xl glass-strong"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <label className="block text-sm font-medium text-white/70 mb-3">
              What did you do today?
            </label>
            <textarea
              value={activities}
              onChange={(e) => setActivities(e.target.value)}
              placeholder="Describe your activities, things you accomplished, moments that stood out..."
              rows={4}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-purple-400/50 transition-colors resize-none"
            />
          </motion.div>

          {/* Mood Tags */}
          <motion.div
            className="p-6 rounded-2xl glass-strong"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <label className="block text-sm font-medium text-white/70 mb-3">
              How are you feeling?
            </label>
            <MoodTags
              selectedMoods={selectedMoods}
              onChange={setSelectedMoods}
            />
          </motion.div>

          {/* Diary Text */}
          <motion.div
            className="p-6 rounded-2xl glass-strong"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <label className="block text-sm font-medium text-white/70 mb-3">
              One line about today
            </label>
            <input
              type="text"
              value={diaryText}
              onChange={(e) => setDiaryText(e.target.value)}
              placeholder="A single sentence to capture today's essence..."
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-purple-400/50 transition-colors"
            />
          </motion.div>

          {/* Location & Weather */}
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <div className="p-6 rounded-2xl glass-strong">
              <label className="block text-sm font-medium text-white/70 mb-3 flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                Location (optional)
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Where are you?"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-purple-400/50 transition-colors"
              />
            </div>

            <div className="p-6 rounded-2xl glass-strong">
              <label className="block text-sm font-medium text-white/70 mb-3 flex items-center">
                <Cloud className="w-4 h-4 mr-1" />
                Weather (optional)
              </label>
              <select
                value={weather}
                onChange={(e) => setWeather(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-400/50 transition-colors"
              >
                <option value="">Select weather</option>
                {WEATHER_OPTIONS.map((option) => (
                  <option key={option} value={option} className="bg-universe-bg">
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <GlowButton type="submit" disabled={isLoading}>
              {isLoading ? "Growing your universe..." : (
                <>
                  <Save className="w-5 h-5 mr-2" />
                  Create Today&apos;s World
                </>
              )}
            </GlowButton>
          </motion.div>
        </form>
      </div>
    </div>
  );
}
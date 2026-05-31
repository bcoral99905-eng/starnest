"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { DiaryCardProps } from "@/types";

export default function DiaryCard({
  diaryText,
  date,
  mood = "calm",
}: DiaryCardProps) {
  const moodGradient: Record<string, string> = {
    happy: "from-yellow-400/20 to-orange-500/20",
    sad: "from-blue-400/20 to-indigo-500/20",
    tired: "from-purple-400/20 to-indigo-700/20",
    calm: "from-indigo-400/20 to-purple-500/20",
    excited: "from-pink-400/20 to-purple-600/20",
    loved: "from-pink-500/20 to-rose-500/20",
  };

  return (
    <motion.div
      className={`
        p-6 rounded-2xl
        bg-gradient-to-br ${moodGradient[mood]}
        border border-white/10 backdrop-blur-md
        relative overflow-hidden
      `}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
    >
      {/* Decorative quote icon */}
      <Quote className="absolute top-4 left-4 w-8 h-8 text-white/10" />

      {/* Content */}
      <div className="relative pl-6">
        <blockquote className="text-lg text-white/90 italic">
          {diaryText}
        </blockquote>

        {/* Date */}
        <div className="mt-4 text-sm text-white/50">
          {new Date(date).toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>

      {/* Sparkle decorations */}
      <div className="absolute bottom-4 right-4 flex space-x-1">
        {[...Array(3)].map((_, i) => (
          <motion.span
            key={i}
            className="text-yellow-400/30 text-xs"
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          >
            ✨
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
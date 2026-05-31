"use client";

import { motion } from "framer-motion";
import { Clock, ChevronRight } from "lucide-react";
import { Memory, MemoryCardProps } from "@/types";
import { formatDateRange } from "@/lib/utils";

export default function MemoryCard({
  memory,
  onView,
}: MemoryCardProps) {
  const typeGradient = {
    daily: "from-blue-500/20 to-cyan-500/20",
    weekly: "from-purple-500/20 to-pink-500/20",
    monthly: "from-indigo-500/20 to-purple-500/20",
    yearly: "from-yellow-500/20 to-orange-500/20",
  };

  const typeIcon = {
    daily: "🌟",
    weekly: "🌙",
    monthly: "🌌",
    yearly: "✨",
  };

  return (
    <motion.div
      onClick={onView}
      className={`
        p-6 rounded-2xl
        bg-gradient-to-br ${typeGradient[memory.type]}
        border border-white/10 backdrop-blur-md
        cursor-pointer
        hover:border-white/20 transition-colors
      `}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{typeIcon[memory.type]}</span>
          <div>
            <h3 className="font-semibold text-white">{memory.title}</h3>
            <div className="flex items-center space-x-2 text-xs text-white/50 mt-1">
              <Clock className="w-3 h-3" />
              <span>{formatDateRange(memory.start_date, memory.end_date)}</span>
            </div>
          </div>
        </div>

        <ChevronRight className="w-5 h-5 text-white/30" />
      </div>

      {/* Content */}
      <p className="text-sm text-white/80 leading-relaxed mb-4 line-clamp-3">
        {memory.content}
      </p>

      {/* Photos preview */}
      {memory.photo_urls.length > 0 && (
        <div className="flex space-x-2 mb-4">
          {memory.photo_urls.slice(0, 3).map((photo, i) => (
            <div
              key={i}
              className="w-16 h-16 rounded-lg overflow-hidden bg-white/10"
            >
              <img
                src={photo}
                alt={`Memory photo ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          {memory.photo_urls.length > 3 && (
            <div className="w-16 h-16 rounded-lg bg-white/10 flex items-center justify-center text-white/50 text-sm">
              +{memory.photo_urls.length - 3}
            </div>
          )}
        </div>
      )}

      {/* Mood badges */}
      {memory.mood_summary.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {memory.mood_summary.map((mood, i) => (
            <span
              key={i}
              className="px-2 py-1 rounded-full bg-white/10 text-white/70 text-xs capitalize"
            >
              {mood}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}
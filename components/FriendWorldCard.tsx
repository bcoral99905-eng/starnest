"use client";

import { motion } from "framer-motion";
import { Star, Heart, MessageCircle } from "lucide-react";
import { Mood } from "@/types";
import { getRelativeTime } from "@/lib/utils";
import { MOOD_CONFIGS } from "@/types";

interface FriendWorldCardProps {
  friend: {
    id: string;
    name: string;
    avatar_url: string | null;
  };
  latestMood: Mood;
  lastActive: string;
  onSendStar?: () => void;
  onComment?: () => void;
  onView?: () => void;
}

export default function FriendWorldCard({
  friend,
  latestMood,
  lastActive,
  onSendStar,
  onComment,
  onView,
}: FriendWorldCardProps) {
  const moodConfig = MOOD_CONFIGS[latestMood];

  return (
    <motion.div
      onClick={onView}
      className={`
        p-5 rounded-2xl
        bg-gradient-to-br from-white/5 to-white/10
        border border-white/10 backdrop-blur-md
        cursor-pointer
        hover:border-white/20 transition-colors
      `}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Friend info */}
      <div className="flex items-center space-x-4 mb-4">
        {/* Avatar */}
        <motion.div
          className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xl font-bold"
          whileHover={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 0.5 }}
        >
          {friend.name.slice(0, 2).toUpperCase()}
        </motion.div>

        {/* Name & status */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-white truncate">{friend.name}</h3>
          <p className="text-sm text-white/50">Active {lastActive}</p>
        </div>

        {/* Mood indicator */}
        <div
          className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"
          title={moodConfig.description}
        >
          <span className="text-xl">{moodConfig.emoji}</span>
        </div>
      </div>

      {/* Mini world preview */}
      <div
        className={`
          h-24 rounded-xl mb-4 overflow-hidden
          bg-gradient-to-br ${moodConfig.gradient}
        `}
      >
        <div className="w-full h-full relative">
          {/* Floating stars */}
          {[...Array(5)].map((_, i) => (
            <motion.span
              key={i}
              className="absolute text-white/30 text-xs"
              style={{
                left: `${20 + i * 15}%`,
                top: `${20 + (i % 3) * 30}%`,
              }}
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
      </div>

      {/* Action buttons */}
      <div className="flex space-x-2">
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            onSendStar?.();
          }}
          className="flex-1 py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors text-sm flex items-center justify-center space-x-1"
          whileTap={{ scale: 0.95 }}
        >
          <Star className="w-4 h-4" />
          <span>Send Star</span>
        </motion.button>

        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            onComment?.();
          }}
          className="flex-1 py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors text-sm flex items-center justify-center space-x-1"
          whileTap={{ scale: 0.95 }}
        >
          <MessageCircle className="w-4 h-4" />
          <span>Comment</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
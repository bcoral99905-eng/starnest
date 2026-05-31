"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, X, Music as MusicIcon } from "lucide-react";
import { MusicPlayerProps } from "@/types";

export default function MusicPlayer({
  musicUrl,
  musicTitle,
  onClear,
}: MusicPlayerProps & { onClear?: () => void }) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (!musicUrl && !musicTitle) {
    return (
      <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
        <div className="flex items-center space-x-3 text-white/40">
          <MusicIcon className="w-12 h-12" />
          <div>
            <p className="font-medium">No music</p>
            <p className="text-sm">Add a song to complete your world&apos;s soundtrack</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Album Art */}
      <div className="flex items-center space-x-4">
        <motion.div
          className={`
            w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500/50 to-pink-500/50
            flex items-center justify-center
            ${isPlaying ? "animate-pulse" : ""}
          `}
          whileHover={{ scale: 1.05 }}
        >
          <MusicIcon className="w-8 h-8 text-white" />
        </motion.div>

        {/* Track Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-white truncate">
            {musicTitle || "Untitled Track"}
          </h3>
          <p className="text-sm text-white/60 truncate">
            {musicUrl ? "Playing in your universe" : "Ready to play"}
          </p>

          {/* Progress Bar */}
          <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
              initial={{ width: 0 }}
              animate={{ width: isPlaying ? "100%" : "30%" }}
              transition={{ duration: isPlaying ? 180 : 0, ease: "linear" }}
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-2">
          <motion.button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5 ml-0.5" />
            )}
          </motion.button>

          <Volume2 className="w-5 h-5 text-white/60" />

          {onClear && (
            <motion.button
              onClick={onClear}
              className="p-2 rounded-full hover:bg-white/10 text-white/40 hover:text-white transition-colors"
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-4 h-4" />
            </motion.button>
          )}
        </div>
      </div>

      {/* Playing indicator */}
      <AnimatePresence>
        {isPlaying && (
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ scaleX: 0 }}
            transition={{ duration: 180, ease: "linear" }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
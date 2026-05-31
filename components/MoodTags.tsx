"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Mood, MoodTagsProps } from "@/types";
import { MOOD_OPTIONS } from "@/lib/mock-data";

export default function MoodTags({
  selectedMoods,
  onChange,
  disabled = false,
}: MoodTagsProps) {
  const toggleMood = (mood: Mood) => {
    if (disabled) return;

    if (selectedMoods.includes(mood)) {
      onChange(selectedMoods.filter((m) => m !== mood));
    } else {
      onChange([...selectedMoods, mood]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {MOOD_OPTIONS.map((option) => {
        const isSelected = selectedMoods.includes(option.value);

        return (
          <motion.button
            key={option.value}
            onClick={() => toggleMood(option.value)}
            disabled={disabled}
            className={`
              relative px-4 py-2 rounded-full
              border border-white/20
              flex items-center space-x-2
              transition-all
              ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
              ${isSelected ? "bg-white/10 border-white/40" : "bg-transparent hover:bg-white/5"}
            `}
            whileHover={disabled ? {} : { scale: 1.05 }}
            whileTap={disabled ? {} : { scale: 0.95 }}
          >
            <span className="text-lg">{option.emoji}</span>
            <span className="font-medium text-white">{option.label}</span>

            {/* Glow effect for selected */}
            <AnimatePresence>
              {isSelected && (
                <motion.div
                  className={`absolute inset-0 rounded-full ${option.color} opacity-20`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.2 }}
                  exit={{ opacity: 0 }}
                />
              )}
            </AnimatePresence>

            {/* Check indicator */}
            {isSelected && (
              <motion.div
                className="absolute -top-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
              >
                <span className="text-xs text-purple-600 font-bold">✓</span>
              </motion.div>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
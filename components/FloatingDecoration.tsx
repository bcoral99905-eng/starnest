"use client";

import { motion } from "framer-motion";
import { FloatingDecorationProps } from "@/types";

const DECORATION_ICONS: Record<string, { emoji: string; size: number }> = {
  star: { emoji: "⭐", size: 24 },
  moon: { emoji: "🌙", size: 32 },
  planet: { emoji: "🪐", size: 28 },
  nebula: { emoji: "🌌", size: 40 },
  meteor: { emoji: "🌠", size: 20 },
  constellation: { emoji: "✨", size: 16 },
  comet: { emoji: "☄️", size: 24 },
  spark: { emoji: "💫", size: 20 },
};

export default function FloatingDecoration({
  type,
  x,
  y,
  size = 1,
}: FloatingDecorationProps) {
  const decoration = DECORATION_ICONS[type] || DECORATION_ICONS.star;
  const actualSize = decoration.size * size;

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
      }}
      animate={{
        y: [0, -10, 0],
        scale: [1, 1.1, 1],
        opacity: [0.6, 1, 0.6],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
        delay: Math.random() * 2,
      }}
    >
      <span
        className="block"
        style={{
          fontSize: `${actualSize}px`,
          filter: "drop-shadow(0 0 6px rgba(255, 255, 255, 0.5))",
        }}
      >
        {decoration.emoji}
      </span>
    </motion.div>
  );
}
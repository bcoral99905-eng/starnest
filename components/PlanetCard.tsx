"use client";

import { motion } from "framer-motion";
import { Mood } from "@/types";

interface PlanetCardProps {
  mood?: Mood;
  size?: "sm" | "md" | "lg" | "xl";
  children?: React.ReactNode;
  className?: string;
  animate?: boolean;
}

export default function PlanetCard({
  mood = "calm",
  size = "md",
  children,
  className = "",
  animate = true,
}: PlanetCardProps) {
  const sizeClasses = {
    sm: "w-16 h-16",
    md: "w-24 h-24",
    lg: "w-32 h-32",
    xl: "w-48 h-48",
  };

  const planetColors: Record<Mood, { bg: string; shadow: string; ring?: string }> = {
    happy: {
      bg: "from-yellow-400 via-orange-500 to-yellow-600",
      shadow: "shadow-glow-gold",
    },
    sad: {
      bg: "from-blue-400 via-indigo-500 to-blue-600",
      shadow: "shadow-glow-blue",
    },
    tired: {
      bg: "from-purple-400 via-purple-600 to-indigo-700",
      shadow: "shadow-glow-purple",
    },
    calm: {
      bg: "from-indigo-400 via-purple-500 to-indigo-600",
      shadow: "shadow-glow-purple",
      ring: "ring-purple-500/30",
    },
    excited: {
      bg: "from-pink-400 via-purple-600 to-pink-600",
      shadow: "shadow-glow-pink",
    },
    loved: {
      bg: "from-pink-500 via-rose-500 to-pink-600",
      shadow: "shadow-glow-pink",
    },
  };

  const colors = planetColors[mood] || planetColors.calm;

  return (
    <motion.div
      className={`relative ${sizeClasses[size]} ${className}`}
      animate={animate ? {
        rotate: [0, 360],
        scale: [1, 1.05, 1],
      } : undefined}
      transition={{
        rotate: { duration: 20, repeat: Infinity, ease: "linear" },
        scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
      }}
    >
      {/* Glow effect */}
      <div
        className="absolute inset-0 rounded-full blur-xl opacity-30 bg-gradient-to-br"
        style={{ backgroundColor: colors.bg }}
      />

      {/* Main planet */}
      <div
        className="absolute inset-0 rounded-full bg-gradient-to-br backdrop-blur-md border border-2"
        style={{
          backgroundColor: colors.bg,
          borderColor: colors.ring ? `${colors.ring}40` : "white/20",
          boxShadow: colors.shadow,
        }}
      >
        {/* Planet surface texture */}
        <div className="absolute inset-0 rounded-full overflow-hidden opacity-30">
          <div className="absolute top-1/4 left-1/4 w-1/3 h-1/4 bg-white/20 rounded-full blur-md" />
          <div className="absolute bottom-1/3 right-1/4 w-1/4 h-1/3 bg-white/20 rounded-full blur-md" />
          <div className="absolute top-1/2 right-1/3 w-1/5 h-1/5 bg-white/10 rounded-full blur-sm" />
        </div>

        {/* Atmosphere glow */}
        <div
          className="absolute inset-0 rounded-full bg-gradient-to-t opacity-50"
          style={{ backgroundColor: colors.bg }}
        />
      </div>

      {/* Rings for certain moods */}
      {(mood === "calm" || mood === "excited") && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{ rotate: [0, -360] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        >
          <div className="w-[160%] h-[160%] border-4 border-white/20 rounded-full" />
        </motion.div>
      )}

      {/* Children */}
      {children && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          {children}
        </div>
      )}
    </motion.div>
  );
}
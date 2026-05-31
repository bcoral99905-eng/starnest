"use client";

import { motion } from "framer-motion";
import { Mood } from "@/types";

interface PetAvatarProps {
  mood?: Mood;
  isSpeaking?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
}

export default function PetAvatar({
  mood = "calm",
  isSpeaking = false,
  size = "lg",
}: PetAvatarProps) {
  const sizeClasses = {
    sm: "w-12 h-12 text-xl",
    md: "w-16 h-16 text-2xl",
    lg: "w-24 h-24 text-4xl",
    xl: "w-32 h-32 text-6xl",
  };

  const eyeColors = {
    happy: "#ffd700",
    sad: "#4a6fa5",
    tired: "#8b7eb5",
    calm: "#6366f1",
    excited: "#ff6b9d",
    loved: "#ff6b9d",
  };

  const color = eyeColors[mood] || eyeColors.calm;

  const getMouthPath = (altPath = false) => {
    if (mood === "happy" || mood === "excited" || mood === "loved") {
      return altPath ? "M42 70 Q50 75 58 70" : "M40 65 Q50 75 60 65";
    }
    if (mood === "sad") {
      return altPath ? "M42 68 Q50 62 58 65" : "M40 70 Q50 60 60 65";
    }
    if (mood === "tired") {
      return altPath ? "M47 70 Q50 67 53 70" : "M45 68 Q50 65 55 68";
    }
    return altPath ? "M40 70 Q50 70 60 70" : "M42 68 Q50 72 58 68";
  };

  return (
    <motion.div
      className={`relative ${sizeClasses[size]}`}
      animate={isSpeaking ? { scale: [1, 1.1, 1] } : { scale: 1 }}
      transition={{
        scale: { duration: 0.3, repeat: isSpeaking ? Infinity : 0 },
      }}
    >
      {/* Glow */}
      <motion.div
        className="absolute inset-0 rounded-full blur-xl"
        style={{ backgroundColor: color, opacity: 0.3 }}
        animate={isSpeaking ? { scale: [1, 1.3, 1] } : { scale: 1 } }
        transition={{
          scale: { duration: 1.5, repeat: Infinity },
        }}
      />

      {/* Main star shape */}
      <div className="relative w-full h-full">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          style={{ filter: `drop-shadow(0 0 10px ${color})` }}
        >
          {/* Star body */}
          <motion.path
            d="M50 0 L61 38 L100 38 L61 0 Z"
            fill={color}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.5, type: "spring" }}
          />

          {/* Eyes */}
          <g>
            {/* Left eye */}
            <circle cx="38" cy="45" r={8} fill="white" />
            <motion.circle
              cx="38"
              cy="45"
              r={5}
              fill="#1a1a3a"
              animate={
                isSpeaking
                  ? { r: [5, 6, 5] }
                  : { r: 5 }
              }
            transition={{ duration: 3, repeat: Infinity }}
            />
            <circle
              cx="38"
              cy="45"
              r={5}
              fill="white"
              opacity={0.3}
            />
            <motion.circle
              cx="38"
              cy="45"
              r={3}
              fill="white"
              animate={
                isSpeaking
                  ? { r: [5, 6, 5] }
                  : { r: 5 }
              }
              transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Right eye */}
            <circle cx="62" cy="45" r={8} fill="white" />
            <motion.circle
              cx="62"
              cy="45"
              r={5}
              fill="#1a1a3a"
              animate={
                isSpeaking
                  ? { r: [5, 6, 5] }
                  : { r: 5 }
              }
            transition={{ duration: 3, repeat: Infinity }}
            />
            <circle
              cx="62"
              cy="45"
              r={5}
              fill="white"
              opacity={0.3}
            />
            <motion.circle
              cx="62"
              cy="45"
              r={3}
              fill="white"
              animate={
                isSpeaking
                  ? { r: [5, 6, 5] }
                  : { r: 5 }
              }
              transition={{ duration: 3, repeat: Infinity }}
            />
          </g>

          {/* Mouth - changes with mood */}
          <motion.path
            d={getMouthPath()}
            stroke={color}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            animate={
              isSpeaking
                ? {
                    d: [getMouthPath(), getMouthPath(true)],
                  }
                : undefined
              }
            transition={{ duration: 0.5, repeat: isSpeaking ? Infinity : 0 }}
          />

          {/* Cheek blush for happy/excited/loved */}
          {(mood === "happy" || mood === "excited" || mood === "loved") && (
            <>
              <circle cx="30" cy="55" r={4} fill="#ffb6c1" opacity={0.6} />
              <circle cx="70" cy="55" r={4} fill="#ffb6c1" opacity={0.6} />
            </>
          )}
        </svg>
      </div>

      {/* Sparkle effects */}
      {isSpeaking && (
        <>
          <motion.span
            className="absolute -top-2 -right-2 text-2xl"
            animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0 }}
          >
            ✨
          </motion.span>
          <motion.span
            className="absolute -bottom-1 -left-1 text-xl"
            animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
          >
            ✨
          </motion.span>
        </>
      )}
    </motion.div>
  );
}
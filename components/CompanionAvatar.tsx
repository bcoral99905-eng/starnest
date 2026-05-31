"use client";

import { motion } from "framer-motion";
import { CompanionConfig } from "@/types/companion";

export type CompanionAvatarSize = "small" | "medium" | "large";

interface CompanionAvatarProps {
  companion: CompanionConfig;
  size?: CompanionAvatarSize;
  isSpeaking?: boolean;
  className?: string;
}

const sizeClasses: Record<CompanionAvatarSize, string> = {
  small: "w-10 h-10 text-2xl",
  medium: "w-16 h-16 text-4xl",
  large: "w-24 h-24 text-6xl",
};

const glowIntensity: Record<CompanionAvatarSize, string> = {
  small: "shadow-lg",
  medium: "shadow-xl",
  large: "shadow-2xl",
};

export default function CompanionAvatar({
  companion,
  size = "medium",
  isSpeaking = false,
  className = "",
}: CompanionAvatarProps) {
  return (
    <motion.div
      className={`relative ${sizeClasses[size]} ${className}`}
      animate={
        isSpeaking
          ? {
              scale: [1, 1.05, 1],
              rotate: [-2, 2, -2],
            }
          : {
              scale: [1, 1.02, 1],
              rotate: [0, 5, 0],
            }
      }
      transition={{
        scale: {
          duration: isSpeaking ? 0.8 : 3,
          repeat: Infinity,
          ease: "easeInOut",
        },
        rotate: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
    >
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full blur-xl"
        style={{
          backgroundColor: companion.colors.glow,
        }}
        animate={
          isSpeaking
            ? {
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.6, 0.3],
              }
            : {
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.5, 0.3],
              }
        }
        transition={{
          duration: isSpeaking ? 1 : 2,
          repeat: Infinity,
        }}
      />

      {/* Main avatar */}
      <div
        className={`
          relative w-full h-full rounded-full
          flex items-center justify-center
          bg-gradient-to-br backdrop-blur-md
          ${glowIntensity[size]}
        `}
        style={{
          background: companion.colors.background,
          boxShadow: `0 0 20px ${companion.colors.glow}`,
        }}
      >
        <span className="select-none">{companion.emoji}</span>
      </div>

      {/* Speaking indicator */}
      {isSpeaking && (
        <>
          <motion.div
            className="absolute -top-1 -right-1 w-3 h-3 rounded-full"
            style={{ backgroundColor: companion.colors.primary }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
            }}
          />
          <motion.div
            className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full"
            style={{ backgroundColor: companion.colors.accent }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              delay: 0.2,
            }}
          />
        </>
      )}
    </motion.div>
  );
}
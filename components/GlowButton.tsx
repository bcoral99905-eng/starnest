"use client";

import { motion } from "framer-motion";
import { GlowButtonProps } from "@/types";

export default function GlowButton({
  children,
  onClick,
  color = "purple",
  disabled = false,
  type = "button",
}: GlowButtonProps) {
  const colorClasses: Record<
    NonNullable<GlowButtonProps["color"]>,
    { bg: string; hover: string; shadow: string; text: string }
  > = {
    gold: {
      bg: "from-yellow-400 to-orange-500",
      hover: "from-yellow-300 to-orange-400",
      shadow: "shadow-glow-gold",
      text: "text-white",
    },
    purple: {
      bg: "from-purple-500 to-indigo-600",
      hover: "from-purple-400 to-indigo-500",
      shadow: "shadow-glow-purple",
      text: "text-white",
    },
    blue: {
      bg: "from-blue-500 to-indigo-600",
      hover: "from-blue-400 to-indigo-500",
      shadow: "shadow-glow-blue",
      text: "text-white",
    },
    pink: {
      bg: "from-pink-500 to-purple-600",
      hover: "from-pink-400 to-purple-500",
      shadow: "shadow-glow-pink",
      text: "text-white",
    },
  };

  const colors = colorClasses[color];

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        relative px-6 py-3 rounded-full
        bg-gradient-to-r ${colors.bg}
        ${colors.text} font-semibold
        ${colors.shadow}
        disabled:opacity-50 disabled:cursor-not-allowed
        overflow-hidden
      `}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Inner glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent" />

      {/* Hover gradient */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-r ${colors.hover} opacity-0`}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      />

      {/* Button content */}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
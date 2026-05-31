"use client";

import { motion } from "framer-motion";
import { MessageCircle, Sparkles } from "lucide-react";
import Link from "next/link";
import { CompanionConfig } from "@/types/companion";

interface LargeCompanionDisplayProps {
  companion: CompanionConfig;
  themeTextColor: string;
  themeCardBackground: string;
  themeCardBorder: string;
  themeCardBackdrop: string;
}

export default function LargeCompanionDisplay({
  companion,
  themeTextColor,
  themeCardBackground,
  themeCardBorder,
  themeCardBackdrop,
}: LargeCompanionDisplayProps) {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      {/* Ambient glow behind companion */}
      <motion.div
        className="absolute -inset-8 rounded-full blur-3xl opacity-40"
        style={{
          background: `radial-gradient(circle, ${companion.colors.glow} 0%, transparent 70%)`,
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Companion card */}
      <div
        className="relative p-8 rounded-3xl backdrop-blur-xl border"
        style={{
          background: themeCardBackground,
          border: themeCardBorder,
          backdropFilter: themeCardBackdrop,
        }}
      >
        {/* Large floating companion */}
        <motion.div
          className="flex justify-center mb-6"
          animate={{
            y: [0, -15, 0],
            rotate: [-3, 3, -3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <motion.div
            className="relative"
            style={{ width: "200px", height: "200px" }}
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Glow ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: `radial-gradient(circle, ${companion.colors.glow} 0%, transparent 70%)`,
                filter: "blur(20px)",
              }}
              animate={{
                opacity: [0.4, 0.7, 0.4],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />

            {/* Main avatar circle */}
            <div
              className="relative w-full h-full rounded-full flex items-center justify-center"
              style={{
                background: `radial-gradient(circle at 30% 30%, ${companion.colors.background}, ${companion.colors.primary})`,
                boxShadow: `0 0 40px ${companion.colors.glow}, inset 0 -10px 30px rgba(0,0,0,0.3)`,
              }}
            >
              <span className="text-[120px] select-none drop-shadow-2xl">
                {companion.emoji}
              </span>
            </div>

            {/* Floating particles around companion */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  background: companion.colors.accent,
                  left: `${50 + Math.cos((i * Math.PI * 2) / 6) * 70}%`,
                  top: `${50 + Math.sin((i * Math.PI * 2) / 6) * 70}%`,
                }}
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* Companion info */}
        <div className="text-center">
          <motion.h2
            className="text-2xl font-bold mb-1"
            style={{ color: themeTextColor }}
            animate={{
              textShadow: [
                `0 0 10px ${companion.colors.glow}40`,
                `0 0 20px ${companion.colors.glow}80`,
                `0 0 10px ${companion.colors.glow}40`,
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          >
            {companion.name}
          </motion.h2>
          <p
            className="text-sm mb-4"
            style={{ color: `${themeTextColor}70` }}
          >
            {companion.species} companion
          </p>

          {/* Greeting message */}
          <motion.div
            className="relative p-4 rounded-2xl mb-6"
            style={{
              background: `${companion.colors.primary}20`,
              border: `1px solid ${companion.colors.primary}40`,
            }}
            animate={{
              scale: [1, 1.02, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          >
            <motion.div
              className="absolute -top-3 left-1/2 -translate-x-1/2"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles
                className="w-6 h-6"
                style={{ color: companion.colors.accent }}
              />
            </motion.div>
            <p
              className="text-lg italic"
              style={{ color: `${themeTextColor}90` }}
            >
              &ldquo;{companion.greeting}&rdquo;
            </p>
          </motion.div>

          {/* Chat button */}
          <Link href="/pet">
            <motion.button
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-full text-white font-medium shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${companion.colors.primary}, ${companion.colors.accent})`,
                boxShadow: `0 4px 20px ${companion.colors.glow}60`,
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: `0 6px 30px ${companion.colors.glow}80`,
              }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageCircle className="w-5 h-5" />
              <span>Chat with {companion.name}</span>
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
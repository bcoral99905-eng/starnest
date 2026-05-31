"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { MessageCircle, Sparkles } from "lucide-react";
import Link from "next/link";
import { CompanionConfig } from "@/types/companion";

interface FloatingCompanionProps {
  companion: CompanionConfig;
  themeTextColor: string;
  themeCardBackground: string;
  themeCardBorder: string;
  themeCardBackdrop: string;
}

export default function FloatingCompanion({
  companion,
  themeTextColor,
  themeCardBackground,
  themeCardBorder,
  themeCardBackdrop,
}: FloatingCompanionProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);

  const springRotateX = useSpring(rotateX, { stiffness: 200, damping: 30 });
  const springRotateY = useSpring(rotateY, { stiffness: 200, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set((e.clientX - centerX) / rect.width);
    mouseY.set((e.clientY - centerY) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      {/* Ambient glow layers */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute -inset-4 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, ${companion.colors.glow} 0%, transparent 70%)`,
            opacity: 0.15 - i * 0.03,
          }}
          animate={{
            scale: [1, 1.2 + i * 0.05, 1],
            opacity: [0.15 - i * 0.03, (0.2 - i * 0.03), 0.15 - i * 0.03],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.2,
          }}
        />
      ))}

      {/* Floating companion card */}
      <motion.div
        className="relative p-8 rounded-3xl backdrop-blur-xl border cursor-pointer"
        style={{
          background: themeCardBackground,
          border: themeCardBorder,
          backdropFilter: themeCardBackdrop,
          transformStyle: "preserve-3d",
          rotateX: springRotateX,
          rotateY: springRotateY,
        } as any}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{ scale: 1.02 }}
      >
        {/* Large floating companion */}
        <motion.div
          className="flex justify-center mb-6"
          animate={{
            y: [0, -12, 0],
            rotate: [-2, 2, -2],
          }}
          transition={{
            y: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 5, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <motion.div
            className="relative"
            style={{ width: "180px", height: "180px" }}
            animate={{
              scale: [1, 1.03, 1],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Outer glow ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: `radial-gradient(circle, ${companion.colors.glow} 0%, transparent 70%)`,
                filter: "blur(25px)",
              }}
              animate={{
                opacity: [0.5, 0.7, 0.5],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Main avatar circle with gradient */}
            <div
              className="relative w-full h-full rounded-full flex items-center justify-center"
              style={{
                background: `radial-gradient(circle at 35% 35%, ${companion.colors.background}, ${companion.colors.primary}, ${companion.colors.accent})`,
                boxShadow: `
                  0 0 50px ${companion.colors.glow}80,
                  0 0 100px ${companion.colors.glow}40,
                  inset -15px -15px 40px rgba(0,0,0,0.4),
                  inset 10px 10px 30px rgba(255,255,255,0.3)
                `,
              }}
            >
              {/* Floating emoji */}
              <motion.span
                className="text-[100px] select-none drop-shadow-2xl"
                animate={{
                  rotate: [0, 10, 0, -10, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {companion.emoji}
              </motion.span>

              {/* Surface texture overlay */}
              <div className="absolute inset-0 rounded-full overflow-hidden opacity-15">
                <div className="absolute top-1/5 left-1/5 w-1/3 h-1/4 bg-white/50 rounded-full blur-md" />
                <div className="absolute bottom-1/4 right-1/5 w-1/4 h-1/3 bg-white/40 rounded-full blur-md" />
              </div>
            </div>

            {/* Orbiting particles */}
            {[...Array(8)].map((_, i) => {
              const angle = (i * Math.PI * 2) / 8;
              const radius = 100;
              return (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full"
                  style={{
                    background: i % 2 === 0 ? companion.colors.primary : companion.colors.accent,
                    left: "50%",
                    top: "50%",
                    filter: "blur(1px)",
                    boxShadow: `0 0 8px ${companion.colors.glow}`,
                  }}
                  animate={{
                    x: [
                      Math.cos(angle) * radius,
                      Math.cos(angle + Math.PI / 4) * radius,
                      Math.cos(angle + Math.PI / 2) * radius,
                      Math.cos(angle + Math.PI * 3 / 4) * radius,
                      Math.cos(angle + Math.PI) * radius,
                    ],
                    y: [
                      Math.sin(angle) * radius,
                      Math.sin(angle + Math.PI / 4) * radius,
                      Math.sin(angle + Math.PI / 2) * radius,
                      Math.sin(angle + Math.PI * 3 / 4) * radius,
                      Math.sin(angle + Math.PI) * radius,
                    ],
                    opacity: [0.4, 1, 0.4],
                    scale: [0.8, 1.2, 0.8],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "linear",
                    delay: i * 0.75,
                  }}
                />
              );
            })}

            {/* Inner glow pulse */}
            <motion.div
              className="absolute inset-4 rounded-full"
              style={{
                background: `radial-gradient(circle, ${companion.colors.primary}40 0%, transparent 70%)`,
              }}
              animate={{
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        </motion.div>

        {/* Companion info */}
        <div className="text-center relative z-10">
          <motion.h2
            className="text-2xl font-bold mb-1"
            style={{ color: themeTextColor }}
            animate={{
              textShadow: [
                `0 0 10px ${companion.colors.glow}30`,
                `0 0 25px ${companion.colors.glow}70`,
                `0 0 10px ${companion.colors.glow}30`,
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          >
            {companion.name}
          </motion.h2>
          <motion.p
            className="text-sm mb-4"
            style={{ color: `${themeTextColor}70` }}
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            {companion.species} companion
          </motion.p>

          {/* Greeting message */}
          <motion.div
            className="relative p-4 rounded-2xl mb-6"
            style={{
              background: `${companion.colors.primary}15`,
              border: `1px solid ${companion.colors.primary}30`,
            }}
            animate={{
              scale: [1, 1.02, 1],
              borderColor: [
                `${companion.colors.primary}30`,
                `${companion.colors.primary}50`,
                `${companion.colors.primary}30`,
              ],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          >
            <motion.div
              className="absolute -top-3 left-1/2 -translate-x-1/2"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles
                className="w-5 h-5"
                style={{ color: companion.colors.accent }}
              />
            </motion.div>
            <p
              className="text-base italic"
              style={{ color: `${themeTextColor}90` }}
            >
              &ldquo;{companion.greeting}&rdquo;
            </p>
          </motion.div>

          {/* Chat button */}
          <Link href="/pet">
            <motion.button
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-full text-white font-medium"
              style={{
                background: `linear-gradient(135deg, ${companion.colors.primary}, ${companion.colors.accent})`,
                boxShadow: `0 4px 20px ${companion.colors.glow}60`,
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: `0 6px 30px ${companion.colors.glow}90`,
              }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageCircle className="w-5 h-5" />
              <span>Chat with {companion.name}</span>
            </motion.button>
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
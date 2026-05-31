"use client";

import { motion } from "framer-motion";
import { Mood } from "@/types";

interface MoodPlanetProps {
  mood?: Mood;
  size?: number;
  orbitSpeed?: number;
  glowIntensity?: number;
}

interface PlanetSurface {
  type: "crater" | "storm" | "cloud" | "band";
  x: number;
  y: number;
  size: number;
  opacity: number;
}

export default function MoodPlanet({
  mood = "calm",
  size = 200,
  orbitSpeed = 1,
  glowIntensity = 0.5,
}: MoodPlanetProps) {
  const planetConfigs: Record<Mood, {
    colors: {
      primary: string;
      secondary: string;
      tertiary: string;
      glow: string;
    };
    surfaces: PlanetSurface[];
    hasRings: boolean;
    ringColor: string;
    emoji: string;
    particleColor: string;
  }> = {
    happy: {
      colors: {
        primary: "#fbbf24",
        secondary: "#f59e0b",
        tertiary: "#d97706",
        glow: "#fef3c7",
      },
      surfaces: [
        { type: "cloud", x: 20, y: 30, size: 40, opacity: 0.3 },
        { type: "cloud", x: 60, y: 20, size: 35, opacity: 0.25 },
        { type: "cloud", x: 40, y: 70, size: 45, opacity: 0.28 },
        { type: "crater", x: 75, y: 60, size: 15, opacity: 0.2 },
      ],
      hasRings: false,
      ringColor: "",
      emoji: "☀️",
      particleColor: "#fbbf24",
    },
    sad: {
      colors: {
        primary: "#60a5fa",
        secondary: "#3b82f6",
        tertiary: "#1d4ed8",
        glow: "#dbeafe",
      },
      surfaces: [
        { type: "crater", x: 25, y: 35, size: 25, opacity: 0.3 },
        { type: "crater", x: 65, y: 55, size: 20, opacity: 0.25 },
        { type: "storm", x: 50, y: 40, size: 50, opacity: 0.2 },
        { type: "cloud", x: 30, y: 65, size: 30, opacity: 0.15 },
      ],
      hasRings: true,
      ringColor: "#93c5fd",
      emoji: "💧",
      particleColor: "#60a5fa",
    },
    tired: {
      colors: {
        primary: "#a78bfa",
        secondary: "#8b5cf6",
        tertiary: "#6d28d9",
        glow: "#ede9fe",
      },
      surfaces: [
        { type: "cloud", x: 35, y: 40, size: 45, opacity: 0.2 },
        { type: "cloud", x: 55, y: 55, size: 35, opacity: 0.18 },
        { type: "crater", x: 70, y: 30, size: 18, opacity: 0.15 },
        { type: "band", x: 45, y: 60, size: 40, opacity: 0.25 },
      ],
      hasRings: false,
      ringColor: "",
      emoji: "💤",
      particleColor: "#a78bfa",
    },
    calm: {
      colors: {
        primary: "#818cf8",
        secondary: "#6366f1",
        tertiary: "#4f46e5",
        glow: "#e0e7ff",
      },
      surfaces: [
        { type: "band", x: 30, y: 35, size: 50, opacity: 0.2 },
        { type: "band", x: 50, y: 55, size: 45, opacity: 0.18 },
        { type: "crater", x: 75, y: 25, size: 12, opacity: 0.15 },
        { type: "cloud", x: 40, y: 70, size: 30, opacity: 0.12 },
      ],
      hasRings: true,
      ringColor: "#a5b4fc",
      emoji: "🌙",
      particleColor: "#818cf8",
    },
    excited: {
      colors: {
        primary: "#f472b6",
        secondary: "#ec4899",
        tertiary: "#db2777",
        glow: "#fce7f3",
      },
      surfaces: [
        { type: "storm", x: 45, y: 35, size: 55, opacity: 0.35 },
        { type: "cloud", x: 25, y: 50, size: 40, opacity: 0.3 },
        { type: "cloud", x: 65, y: 65, size: 38, opacity: 0.28 },
        { type: "crater", x: 80, y: 30, size: 16, opacity: 0.2 },
      ],
      hasRings: false,
      ringColor: "",
      emoji: "✨",
      particleColor: "#f472b6",
    },
    loved: {
      colors: {
        primary: "#fb7185",
        secondary: "#f43f5e",
        tertiary: "#e11d48",
        glow: "#ffe4e6",
      },
      surfaces: [
        { type: "cloud", x: 35, y: 30, size: 42, opacity: 0.3 },
        { type: "cloud", x: 60, y: 50, size: 38, opacity: 0.28 },
        { type: "crater", x: 50, y: 65, size: 22, opacity: 0.2 },
        { type: "band", x: 70, y: 40, size: 35, opacity: 0.25 },
      ],
      hasRings: false,
      ringColor: "",
      emoji: "❤️",
      particleColor: "#fb7185",
    },
  };

  const config = planetConfigs[mood] || planetConfigs.calm;

  return (
    <motion.div
      className="relative"
      style={{ width: size, height: size }}
      animate={{
        y: [0, -15, 0],
        rotate: [0, 360],
      }}
      transition={{
        y: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        },
        rotate: {
          duration: 30 / orbitSpeed,
          repeat: Infinity,
          ease: "linear",
        },
      }}
    >
      {/* Outer glow layers */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute inset-0 rounded-full"
          style={{
            background: `radial-gradient(circle, ${config.colors.glow} 0%, transparent 70%)`,
            filter: `blur(${(i + 1) * 20}px)`,
            opacity: glowIntensity * (1 - i * 0.2),
            transform: `scale(${1 + i * 0.2})`,
          }}
          animate={{
            opacity: [
              glowIntensity * (1 - i * 0.2),
              glowIntensity * (1 - i * 0.2) * 1.3,
              glowIntensity * (1 - i * 0.2),
            ],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Main planet */}
      <div
        className="absolute inset-4 rounded-full"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${config.colors.primary}, ${config.colors.secondary}, ${config.colors.tertiary})`,
          boxShadow: `0 0 40px ${config.colors.glow}60, inset -20px -20px 40px rgba(0,0,0,0.4), inset 10px 10px 30px rgba(255,255,255,0.2)`,
        }}
      >
        {/* Surface details */}
        {config.surfaces.map((surface, i) => {
          const style: React.CSSProperties = {
            left: `${surface.x}%`,
            top: `${surface.y}%`,
            width: `${surface.size}%`,
            height: `${surface.size}%`,
            opacity: surface.opacity,
            borderRadius: surface.type === "band" ? "50%" : "50%",
          };

          if (surface.type === "cloud") {
            style.filter = "blur(8px)";
            style.background = "rgba(255,255,255,0.4)";
          } else if (surface.type === "crater") {
            style.background = "rgba(0,0,0,0.2)";
            style.boxShadow = "inset 0 2px 4px rgba(0,0,0,0.3)";
          } else if (surface.type === "storm") {
            style.filter = "blur(10px)";
            style.background = "rgba(255,255,255,0.3)";
          } else if (surface.type === "band") {
            style.transform = "rotate(-15deg)";
            style.filter = "blur(4px)";
            style.background = "rgba(255,255,255,0.25)";
          }

          return (
            <motion.div
              key={i}
              className="absolute"
              style={style}
              animate={surface.type === "storm" || surface.type === "cloud" ? {
                opacity: [surface.opacity, surface.opacity * 0.7, surface.opacity],
              } : undefined}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          );
        })}

        {/* Atmosphere glow */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3) 0%, transparent 60%)`,
          }}
        />

        {/* Emoji center */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{ rotate: [-360, 0] }}
          transition={{ duration: 30 / orbitSpeed, repeat: Infinity, ease: "linear" }}
        >
          <span className="text-4xl opacity-80 drop-shadow-lg">{config.emoji}</span>
        </motion.div>
      </div>

      {/* Rings */}
      {config.hasRings && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{ rotate: [0, -360] }}
          transition={{ duration: 20 / orbitSpeed, repeat: Infinity, ease: "linear" }}
        >
          <div
            className="rounded-full border-4"
            style={{
              width: `${size * 1.4}px`,
              height: `${size * 1.4}px`,
              borderColor: config.ringColor,
              opacity: 0.4,
              boxShadow: `0 0 20px ${config.ringColor}40`,
            }}
          />
        </motion.div>
      )}

      {/* Floating particles around planet */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            background: config.particleColor,
            left: `50%`,
            top: `50%`,
            filter: "blur(1px)",
          }}
          animate={{
            x: [0, Math.cos((i * Math.PI * 2) / 6) * size * 0.8],
            y: [0, Math.sin((i * Math.PI * 2) / 6) * size * 0.8],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: i * 0.7,
          }}
        />
      ))}
    </motion.div>
  );
}
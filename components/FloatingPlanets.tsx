"use client";

import { motion } from "framer-motion";
import { Mood } from "@/types";

interface FloatingPlanet {
  x: number;
  y: number;
  size: number;
  mood: Mood;
  orbitSpeed: number;
  floatSpeed: number;
  glowIntensity: number;
}

interface FloatingPlanetsProps {
  mood?: Mood;
}

export default function FloatingPlanets({ mood = "calm" }: FloatingPlanetsProps) {
  const planets: FloatingPlanet[] = [
    { x: 10, y: 20, size: 60, mood: "calm", orbitSpeed: 0.5, floatSpeed: 5, glowIntensity: 0.3 },
    { x: 85, y: 30, size: 45, mood: "happy", orbitSpeed: 0.7, floatSpeed: 6, glowIntensity: 0.35 },
    { x: 75, y: 70, size: 55, mood: "excited", orbitSpeed: 0.6, floatSpeed: 4.5, glowIntensity: 0.4 },
    { x: 15, y: 75, size: 40, mood: "tired", orbitSpeed: 0.4, floatSpeed: 7, glowIntensity: 0.25 },
    { x: 50, y: 85, size: 50, mood: "sad", orbitSpeed: 0.55, floatSpeed: 5.5, glowIntensity: 0.3 },
    { x: 90, y: 10, size: 35, mood: "loved", orbitSpeed: 0.65, floatSpeed: 6.5, glowIntensity: 0.35 },
  ];

  const moodColors: Record<Mood, { primary: string; secondary: string; glow: string }> = {
    happy: { primary: "#fbbf24", secondary: "#f59e0b", glow: "#fef3c7" },
    sad: { primary: "#60a5fa", secondary: "#3b82f6", glow: "#dbeafe" },
    tired: { primary: "#a78bfa", secondary: "#8b5cf6", glow: "#ede9fe" },
    calm: { primary: "#818cf8", secondary: "#6366f1", glow: "#e0e7ff" },
    excited: { primary: "#f472b6", secondary: "#ec4899", glow: "#fce7f3" },
    loved: { primary: "#fb7185", secondary: "#f43f5e", glow: "#ffe4e6" },
  };

  return (
    <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 1 }}>
      {planets.map((planet, i) => {
        const colors = moodColors[planet.mood] || moodColors.calm;

        return (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${planet.x}%`,
              top: `${planet.y}%`,
            }}
            animate={{
              y: [0, -20, 0],
              x: [0, 10, 0],
            }}
            transition={{
              y: {
                duration: planet.floatSpeed,
                repeat: Infinity,
                ease: "easeInOut",
              },
              x: {
                duration: planet.floatSpeed * 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          >
            {/* Glow */}
            <motion.div
              className="absolute rounded-full blur-xl"
              style={{
                width: `${planet.size * 1.5}px`,
                height: `${planet.size * 1.5}px`,
                background: `radial-gradient(circle, ${colors.glow} 0%, transparent 70%)`,
                opacity: planet.glowIntensity,
                left: -planet.size * 0.25,
                top: -planet.size * 0.25,
              }}
              animate={{
                opacity: [planet.glowIntensity, planet.glowIntensity * 1.3, planet.glowIntensity],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Planet */}
            <motion.div
              className="rounded-full"
              style={{
                width: `${planet.size}px`,
                height: `${planet.size}px`,
                background: `radial-gradient(circle at 30% 30%, ${colors.primary}, ${colors.secondary})`,
                boxShadow: `0 0 20px ${colors.glow}40, inset -5px -5px 15px rgba(0,0,0,0.3)`,
              }}
              animate={{ rotate: 360 }}
              transition={{
                duration: 30 / planet.orbitSpeed,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {/* Surface texture */}
              <div className="absolute inset-0 rounded-full overflow-hidden opacity-20">
                <div className="absolute top-1/4 left-1/4 w-1/3 h-1/4 bg-white/30 rounded-full blur-md" />
                <div className="absolute bottom-1/3 right-1/4 w-1/4 h-1/3 bg-white/20 rounded-full blur-md" />
              </div>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
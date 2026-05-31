"use client";

import { useEffect, useRef } from "react";
import { Mood } from "@/types";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  type: "circle" | "star";
}

interface FloatingParticlesProps {
  mood?: Mood;
  count?: number;
}

export default function FloatingParticles({
  mood = "calm",
  count = 20,
}: FloatingParticlesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const initParticles = () => {
      particlesRef.current = [];
      for (let i = 0; i < count; i++) {
        particlesRef.current.push({
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 20 + 5,
          speedX: (Math.random() - 0.5) * 0.02,
          speedY: (Math.random() - 0.5) * 0.02,
          opacity: Math.random() * 0.3 + 0.1,
          type: Math.random() > 0.5 ? "circle" : "star",
        });
      }
    };

    const getMoodGradient = () => {
      const gradients: Record<
        Mood,
        { from: string; to: string; emoji?: string }
      > = {
        happy: { from: "#ffd700", to: "#ffa500", emoji: "✨" },
        sad: { from: "#4a6fa5", to: "#6366f1", emoji: "💙" },
        tired: { from: "#8b7eb5", to: "#6366f1", emoji: "🌙" },
        calm: { from: "#6366f1", to: "#a855f7", emoji: "🌌" },
        excited: { from: "#ff6b9d", to: "#ec4899", emoji: "⭐" },
        loved: { from: "#ff6b9d", to: "#f472b6", emoji: "💕" },
      };
      return gradients[mood] || gradients.calm;
    };

    const animate = () => {
      particlesRef.current.forEach((particle) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.x < 0 || particle.x > 100) particle.speedX *= -1;
        if (particle.y < 0 || particle.y > 100) particle.speedY *= -1;
      });

      requestAnimationFrame(animate);
    };

    initParticles();
    animate();

    return () => {};
  }, [mood, count]);

  const gradients: Record<Mood, string> = {
    happy: "from-yellow-400/20 to-orange-500/20",
    sad: "from-blue-400/20 to-indigo-500/20",
    tired: "from-purple-400/20 to-indigo-700/20",
    calm: "from-indigo-400/20 to-purple-500/20",
    excited: "from-pink-400/20 to-purple-600/20",
    loved: "from-pink-500/20 to-rose-500/20",
  };

  const gradient = gradients[mood] || gradients.calm;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 1 }}
    >
      {particlesRef.current.map((particle, i) => (
        <div
          key={i}
          className={`absolute rounded-full bg-gradient-to-br ${gradient} blur-sm animate-float`}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity,
            animationDelay: `${i * 0.2}s`,
          }}
        />
      ))}
    </div>
  );
}
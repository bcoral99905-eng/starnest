"use client";

import { useEffect, useRef } from "react";
import { Mood, StarBackgroundProps } from "@/types";

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
}

export default function StarBackground({
  mood = "calm",
  intensity = "medium",
}: StarBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    const starCount =
      intensity === "low" ? 50 : intensity === "medium" ? 150 : 300;

    const initStars = () => {
      starsRef.current = [];
      for (let i = 0; i < starCount; i++) {
        starsRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 0.5,
          opacity: Math.random() * 0.5 + 0.2,
          twinkleSpeed: Math.random() * 0.02 + 0.01,
        });
      }
    };

    const getMoodColor = () => {
      const colors: Record<Mood, { r: number; g: number; b: number }> = {
        happy: { r: 255, g: 215, b: 0 },
        sad: { r: 74, g: 111, b: 165 },
        tired: { r: 139, g: 126, b: 181 },
        calm: { r: 99, g: 102, b: 241 },
        excited: { r: 255, g: 107, b: 157 },
        loved: { r: 255, g: 107, b: 157 },
      };
      return colors[mood] || colors.calm;
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const moodColor = getMoodColor();

      starsRef.current.forEach((star, i) => {
        star.opacity += star.twinkleSpeed;
        if (star.opacity > 1 || star.opacity < 0.2) {
          star.twinkleSpeed *= -1;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${moodColor.r}, ${moodColor.g}, ${moodColor.b}, ${Math.abs(star.opacity)})`;
        ctx.fill();

        // Add glow to some stars
        if (star.size > 1.5) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size * 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${moodColor.r}, ${moodColor.g}, ${moodColor.b}, ${Math.abs(star.opacity) * 0.3})`;
          ctx.fill();
        }
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    resizeCanvas();
    animate();

    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [mood, intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
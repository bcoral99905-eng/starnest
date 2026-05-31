"use client";

import { useEffect, useRef } from "react";
import { Mood } from "@/types";

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  driftX: number;
  driftY: number;
}

interface NebulaCloud {
  x: number;
  y: number;
  radius: number;
  color: string;
  opacity: number;
  pulseSpeed: number;
}

interface MoonGlow {
  x: number;
  y: number;
  radius: number;
  opacity: number;
}

interface EnhancedUniverseBackgroundProps {
  mood?: Mood;
  intensity?: "low" | "medium" | "high";
}

export default function EnhancedUniverseBackground({
  mood = "calm",
  intensity = "high",
}: EnhancedUniverseBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const animationRef = useRef<number>();
  const timeRef = useRef(0);

  const nebulaCloudsRef = useRef<NebulaCloud[]>([]);
  const moonGlowRef = useRef<MoonGlow>({ x: 0.85, y: 0.15, radius: 120, opacity: 0.4 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
      initNebulaClouds();
    };

    const starCount = intensity === "low" ? 100 : intensity === "medium" ? 250 : 500;

    const initStars = () => {
      starsRef.current = [];
      for (let i = 0; i < starCount; i++) {
        starsRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 0.5,
          opacity: Math.random() * 0.7 + 0.3,
          twinkleSpeed: Math.random() * 0.03 + 0.01,
          driftX: (Math.random() - 0.5) * 0.3,
          driftY: (Math.random() - 0.5) * 0.2,
        });
      }
    };

    const initNebulaClouds = () => {
      nebulaCloudsRef.current = [
        { x: 0.1, y: 0.7, radius: 200, color: "147, 51, 234", opacity: 0.15, pulseSpeed: 0.5 },
        { x: 0.8, y: 0.3, radius: 180, color: "236, 72, 153", opacity: 0.12, pulseSpeed: 0.7 },
        { x: 0.5, y: 0.85, radius: 250, color: "59, 130, 246", opacity: 0.1, pulseSpeed: 0.6 },
        { x: 0.15, y: 0.2, radius: 150, color: "251, 191, 36", opacity: 0.08, pulseSpeed: 0.4 },
      ];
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

    const drawMoonGlow = (ctx: CanvasRenderingContext2D, time: number) => {
      const moon = moonGlowRef.current;
      const centerX = canvas.width * moon.x;
      const centerY = canvas.height * moon.y;

      // Main glow
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, moon.radius * 2);
      gradient.addColorStop(0, `rgba(255, 255, 240, ${moon.opacity + Math.sin(time * 0.5) * 0.1})`);
      gradient.addColorStop(0.3, `rgba(200, 220, 255, ${moon.opacity * 0.6})`);
      gradient.addColorStop(0.6, `rgba(150, 180, 255, ${moon.opacity * 0.3})`);
      gradient.addColorStop(1, "rgba(100, 130, 255, 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Moon itself
      ctx.beginPath();
      ctx.arc(centerX, centerY, 30, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 240, 0.9)";
      ctx.shadowColor = "rgba(255, 255, 255, 0.5)";
      ctx.shadowBlur = 40;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Moon craters (subtle)
      ctx.beginPath();
      ctx.arc(centerX - 8, centerY - 5, 6, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(200, 200, 180, 0.3)";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(centerX + 10, centerY + 8, 4, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(200, 200, 180, 0.2)";
      ctx.fill();
    };

    const drawNebulaCloud = (ctx: CanvasRenderingContext2D, cloud: NebulaCloud, time: number) => {
      const centerX = canvas.width * cloud.x;
      const centerY = canvas.height * cloud.y;
      const pulseOpacity = cloud.opacity + Math.sin(time * cloud.pulseSpeed) * 0.05;

      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, cloud.radius);
      gradient.addColorStop(0, `rgba(${cloud.color}, ${pulseOpacity})`);
      gradient.addColorStop(0.5, `rgba(${cloud.color}, ${pulseOpacity * 0.5})`);
      gradient.addColorStop(1, `rgba(${cloud.color}, 0)`);

      ctx.fillStyle = gradient;
      ctx.fillRect(centerX - cloud.radius, centerY - cloud.radius, cloud.radius * 2, cloud.radius * 2);
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const time = timeRef.current;
      timeRef.current += 0.016;

      // Draw nebula clouds first (background layer)
      nebulaCloudsRef.current.forEach(cloud => {
        drawNebulaCloud(ctx, cloud, time);
      });

      // Draw moon glow
      drawMoonGlow(ctx, time);

      // Draw stars with slow drift
      const moodColor = getMoodColor();

      starsRef.current.forEach((star) => {
        // Slow drift
        star.x += star.driftX;
        star.y += star.driftY;

        // Wrap around edges
        if (star.x < 0) star.x = canvas.width;
        if (star.x > canvas.width) star.x = 0;
        if (star.y < 0) star.y = canvas.height;
        if (star.y > canvas.height) star.y = 0;

        // Twinkle
        star.opacity += star.twinkleSpeed;
        if (star.opacity > 1 || star.opacity < 0.2) {
          star.twinkleSpeed *= -1;
        }

        // Draw star
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${moodColor.r}, ${moodColor.g}, ${moodColor.b}, ${Math.abs(star.opacity)})`;
        ctx.fill();

        // Add glow to larger stars
        if (star.size > 1.5) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${moodColor.r}, ${moodColor.g}, ${moodColor.b}, ${Math.abs(star.opacity) * 0.2})`;
          ctx.fill();
        }
      });

      // Draw shooting stars occasionally
      if (Math.random() < 0.002) {
        drawShootingStar(ctx, time);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    const drawShootingStar = (ctx: CanvasRenderingContext2D, time: number) => {
      const startX = Math.random() * canvas.width;
      const startY = Math.random() * canvas.height * 0.5;
      const length = 50 + Math.random() * 50;
      const angle = Math.PI / 4 + (Math.random() - 0.5) * 0.3;

      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(
        startX + Math.cos(angle) * length,
        startY + Math.sin(angle) * length
      );

      const gradient = ctx.createLinearGradient(
        startX, startY,
        startX + Math.cos(angle) * length,
        startY + Math.sin(angle) * length
      );
      gradient.addColorStop(0, "rgba(255, 255, 255, 0.8)");
      gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

      ctx.strokeStyle = gradient;
      ctx.lineWidth = 2;
      ctx.stroke();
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
"use client";

import { useEffect, useRef, useCallback } from "react";
import { Mood } from "@/types";

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  driftX: number;
  driftY: number;
  layer: number;
}

interface NebulaLayer {
  x: number;
  y: number;
  radius: number;
  color: string;
  opacity: number;
  pulseSpeed: number;
  layer: number;
  driftSpeed: number;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  angle: number;
  speed: number;
  opacity: number;
  life: number;
}

interface MagicalUniverseBackgroundProps {
  mood?: Mood;
  intensity?: "low" | "medium" | "high";
  parallaxStrength?: number;
}

export default function MagicalUniverseBackground({
  mood = "calm",
  intensity = "high",
  parallaxStrength = 0.5,
}: MagicalUniverseBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const nebulaLayersRef = useRef<NebulaLayer[]>([]);
  const shootingStarsRef = useRef<ShootingStar[]>([]);
  const animationRef = useRef<number>();
  const timeRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetMouseRef = useRef({ x: 0, y: 0 });

  const starCount = intensity === "low" ? 150 : intensity === "medium" ? 350 : 600;

  const initStars = useCallback((width: number, height: number) => {
    starsRef.current = [];
    for (let i = 0; i < starCount; i++) {
      const layer = Math.floor(Math.random() * 3);
      const layerMultiplier = 1 - layer * 0.3;

      starsRef.current.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: (Math.random() * 2 + 0.5) * layerMultiplier,
        opacity: Math.random() * 0.7 + 0.3,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        driftX: (Math.random() - 0.5) * 0.2 * layerMultiplier,
        driftY: (Math.random() - 0.5) * 0.15 * layerMultiplier,
        layer,
      });
    }
  }, [starCount]);

  const initNebulaLayers = useCallback(() => {
    nebulaLayersRef.current = [
      // Background layer (slowest, largest)
      { x: 0.1, y: 0.6, radius: 350, color: "147, 51, 234", opacity: 0.08, pulseSpeed: 0.3, layer: 0, driftSpeed: 0.05 },
      { x: 0.85, y: 0.25, radius: 300, color: "236, 72, 153", opacity: 0.07, pulseSpeed: 0.4, layer: 0, driftSpeed: 0.04 },
      { x: 0.5, y: 0.9, radius: 400, color: "59, 130, 246", opacity: 0.06, pulseSpeed: 0.35, layer: 0, driftSpeed: 0.06 },

      // Middle layer
      { x: 0.2, y: 0.3, radius: 200, color: "139, 92, 246", opacity: 0.1, pulseSpeed: 0.5, layer: 1, driftSpeed: 0.1 },
      { x: 0.75, y: 0.65, radius: 180, color: "236, 72, 153", opacity: 0.09, pulseSpeed: 0.6, layer: 1, driftSpeed: 0.12 },
      { x: 0.35, y: 0.8, radius: 220, color: "251, 191, 36", opacity: 0.08, pulseSpeed: 0.45, layer: 1, driftSpeed: 0.08 },

      // Foreground layer (fastest, smallest)
      { x: 0.6, y: 0.2, radius: 150, color: "168, 85, 247", opacity: 0.12, pulseSpeed: 0.7, layer: 2, driftSpeed: 0.2 },
      { x: 0.15, y: 0.5, radius: 130, color: "244, 114, 182", opacity: 0.11, pulseSpeed: 0.65, layer: 2, driftSpeed: 0.18 },
    ];
  }, []);

  const getMoodColor = useCallback((mood: Mood) => {
    const colors: Record<Mood, { r: number; g: number; b: number }> = {
      happy: { r: 255, g: 215, b: 0 },
      sad: { r: 74, g: 111, b: 165 },
      tired: { r: 139, g: 126, b: 181 },
      calm: { r: 99, g: 102, b: 241 },
      excited: { r: 255, g: 107, b: 157 },
      loved: { r: 255, g: 107, b: 157 },
    };
    return colors[mood] || colors.calm;
  }, []);

  const createShootingStar = useCallback((width: number, height: number) => {
    const startSide = Math.random() > 0.5 ? "top" : "left";
    let startX, startY, angle;

    if (startSide === "top") {
      startX = Math.random() * width * 0.8;
      startY = Math.random() * height * 0.3;
    } else {
      startX = Math.random() * width * 0.3;
      startY = Math.random() * height * 0.8;
    }

    angle = Math.PI / 4 + (Math.random() - 0.5) * 0.4;

    return {
      x: startX,
      y: startY,
      length: 60 + Math.random() * 80,
      angle,
      speed: 8 + Math.random() * 6,
      opacity: 1,
      life: 1,
    };
  }, []);

  const drawNebulaLayer = useCallback((
    ctx: CanvasRenderingContext2D,
    layer: NebulaLayer,
    time: number,
    width: number,
    height: number
  ) => {
    const parallaxX = mouseRef.current.x * layer.layer * 5 * parallaxStrength;
    const parallaxY = mouseRef.current.y * layer.layer * 5 * parallaxStrength;

    const centerX = (width * layer.x) + parallaxX + Math.sin(time * layer.driftSpeed * 0.1) * 50;
    const centerY = (height * layer.y) + parallaxY + Math.cos(time * layer.driftSpeed * 0.1) * 30;
    const pulseOpacity = layer.opacity + Math.sin(time * layer.pulseSpeed) * 0.02;

    const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, layer.radius);
    gradient.addColorStop(0, `rgba(${layer.color}, ${pulseOpacity})`);
    gradient.addColorStop(0.4, `rgba(${layer.color}, ${pulseOpacity * 0.5})`);
    gradient.addColorStop(0.7, `rgba(${layer.color}, ${pulseOpacity * 0.2})`);
    gradient.addColorStop(1, `rgba(${layer.color}, 0)`);

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  }, [parallaxStrength]);

  const drawMoonGlow = useCallback((
    ctx: CanvasRenderingContext2D,
    time: number,
    width: number,
    height: number
  ) => {
    const parallaxX = mouseRef.current.x * 3 * parallaxStrength;
    const parallaxY = mouseRef.current.y * 3 * parallaxStrength;

    const moonX = (width * 0.88) + parallaxX;
    const moonY = (height * 0.12) + parallaxY;

    // Outer glow (multiple layers for depth)
    const glowLayers = [0.25, 0.18, 0.1];
    glowLayers.forEach((opacity, i) => {
      const gradient = ctx.createRadialGradient(moonX, moonY, 0, moonX, moonY, 150 + i * 50);
      gradient.addColorStop(0, `rgba(255, 255, 240, ${opacity + Math.sin(time * 0.3) * 0.05})`);
      gradient.addColorStop(0.4, `rgba(200, 220, 255, ${opacity * 0.6})`);
      gradient.addColorStop(0.7, `rgba(150, 180, 255, ${opacity * 0.3})`);
      gradient.addColorStop(1, "rgba(100, 130, 255, 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(moonX - 250, moonY - 250, 500, 500);
    });

    // Moon itself
    ctx.beginPath();
    ctx.arc(moonX, moonY, 35, 0, Math.PI * 2);
    const moonGradient = ctx.createRadialGradient(moonX - 10, moonY - 10, 0, moonX, moonY, 35);
    moonGradient.addColorStop(0, "rgba(255, 255, 250, 0.95)");
    moonGradient.addColorStop(0.7, "rgba(240, 240, 235, 0.9)");
    moonGradient.addColorStop(1, "rgba(200, 200, 195, 0.85)");
    ctx.fillStyle = moonGradient;
    ctx.shadowColor = "rgba(255, 255, 255, 0.6)";
    ctx.shadowBlur = 50;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Moon craters (subtle)
    const craters = [
      { x: -10, y: -5, r: 8 },
      { x: 12, y: 8, r: 6 },
      { x: -5, y: 12, r: 4 },
    ];
    craters.forEach(crater => {
      ctx.beginPath();
      ctx.arc(moonX + crater.x, moonY + crater.y, crater.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(180, 180, 170, 0.15)";
      ctx.fill();
    });
  }, [parallaxStrength]);

  const drawShootingStar = useCallback((
    ctx: CanvasRenderingContext2D,
    star: ShootingStar
  ) => {
    const endX = star.x + Math.cos(star.angle) * star.length;
    const endY = star.y + Math.sin(star.angle) * star.length;

    const gradient = ctx.createLinearGradient(star.x, star.y, endX, endY);
    gradient.addColorStop(0, `rgba(255, 255, 255, ${star.opacity})`);
    gradient.addColorStop(0.1, `rgba(200, 220, 255, ${star.opacity * 0.8})`);
    gradient.addColorStop(0.5, `rgba(150, 180, 255, ${star.opacity * 0.4})`);
    gradient.addColorStop(1, "rgba(100, 130, 255, 0)");

    ctx.beginPath();
    ctx.moveTo(star.x, star.y);
    ctx.lineTo(endX, endY);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.stroke();

    // Bright head
    ctx.beginPath();
    ctx.arc(star.x, star.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
    ctx.shadowColor = "rgba(255, 255, 255, 0.8)";
    ctx.shadowBlur = 20;
    ctx.fill();
    ctx.shadowBlur = 0;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars(canvas.width, canvas.height);
      initNebulaLayers();
    };

    // Shooting star timer (15-30 seconds)
    let shootingStarTimer = 0;
    let nextShootingStarDelay = 15 + Math.random() * 15;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const time = timeRef.current;
      timeRef.current += 0.016;

      shootingStarTimer += 0.016;

      // Smooth mouse following for parallax
      targetMouseRef.current.x += (mouseRef.current.x - targetMouseRef.current.x) * 0.05;
      targetMouseRef.current.y += (mouseRef.current.y - targetMouseRef.current.y) * 0.05;

      // Draw nebula layers by layer (background first)
      nebulaLayersRef.current.forEach(layer => {
        drawNebulaLayer(ctx, layer, time, canvas.width, canvas.height);
      });

      // Draw moon glow
      drawMoonGlow(ctx, time, canvas.width, canvas.height);

      // Draw stars with parallax
      const moodColor = getMoodColor(mood);

      starsRef.current.forEach(star => {
        const parallaxX = targetMouseRef.current.x * star.layer * 3 * parallaxStrength;
        const parallaxY = targetMouseRef.current.y * star.layer * 3 * parallaxStrength;

        let x = star.x + parallaxX;
        let y = star.y + parallaxY;

        // Slow drift
        x += star.driftX;
        y += star.driftY;

        // Wrap around edges
        if (x < -50) x = canvas.width + 50;
        if (x > canvas.width + 50) x = -50;
        if (y < -50) y = canvas.height + 50;
        if (y > canvas.height + 50) y = -50;

        // Twinkle
        star.opacity += star.twinkleSpeed;
        if (star.opacity > 1 || star.opacity < 0.15) {
          star.twinkleSpeed *= -1;
        }

        // Draw star
        const actualOpacity = Math.abs(star.opacity);
        ctx.beginPath();
        ctx.arc(x, y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${moodColor.r}, ${moodColor.g}, ${moodColor.b}, ${actualOpacity})`;
        ctx.fill();

        // Add glow to larger stars
        if (star.size > 1.2) {
          const glowSize = star.size * 2.5 + Math.sin(time * 2 + star.x) * 0.5;
          ctx.beginPath();
          ctx.arc(x, y, glowSize, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${moodColor.r}, ${moodColor.g}, ${moodColor.b}, ${actualOpacity * 0.15})`;
          ctx.fill();
        }

        // Update position
        star.x = x - parallaxX;
        star.y = y - parallaxY;
      });

      // Create shooting star periodically
      if (shootingStarTimer >= nextShootingStarDelay) {
        const newStar = createShootingStar(canvas.width, canvas.height);
        shootingStarsRef.current.push(newStar);
        shootingStarTimer = 0;
        nextShootingStarDelay = 15 + Math.random() * 15;
      }

      // Update and draw shooting stars
      shootingStarsRef.current = shootingStarsRef.current.filter(star => {
        star.x += Math.cos(star.angle) * star.speed;
        star.y += Math.sin(star.angle) * star.speed;
        star.life -= 0.008;
        star.opacity = star.life;

        if (star.life > 0) {
          drawShootingStar(ctx, star);
          return true;
        }
        return false;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      mouseRef.current.x = (e.clientX - centerX) / centerX;
      mouseRef.current.y = (e.clientY - centerY) / centerY;
    };

    resizeCanvas();
    animate();

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [mood, initStars, initNebulaLayers, getMoodColor, createShootingStar, drawNebulaLayer, drawMoonGlow, drawShootingStar, parallaxStrength]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
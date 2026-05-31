"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Check } from "lucide-react";
import { COMPANIONS, getSelectedCompanion, setSelectedCompanion, getCompanionsByPlan } from "@/lib/companions";
import { CompanionConfig } from "@/types/companion";

interface CompanionSelectorProps {
  currentPlan?: "free" | "plus" | "pro";
  onSelect?: (companion: CompanionConfig) => void;
}

export default function CompanionSelector({
  currentPlan = "free",
  onSelect,
}: CompanionSelectorProps) {
  const [selectedCompanion, setSelectedCompanionState] = useState<CompanionConfig>(COMPANIONS.star);

  useEffect(() => {
    const saved = getSelectedCompanion();
    setSelectedCompanionState(saved);
  }, []);

  const handleSelect = (companion: CompanionConfig) => {
    setSelectedCompanionState(companion);
    setSelectedCompanion(companion.id);
    onSelect?.(companion);
  };

  const availableCompanions = getCompanionsByPlan(currentPlan);

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {availableCompanions.map((companion) => {
          const isSelected = selectedCompanion.id === companion.id;
          const isLocked = companion.unlockPlan !== "free" && companion.unlockPlan !== currentPlan;

          return (
            <motion.div
              key={companion.id}
              onClick={() => !isLocked && handleSelect(companion)}
              className={`
                relative overflow-hidden rounded-2xl p-5
                transition-all duration-300
                ${isLocked ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
                ${isSelected ? "ring-2 scale-[1.02]" : "hover:scale-[1.01]"}
                ${isSelected ? `ring-[${companion.colors.primary}] ring-opacity-50` : ""}
              `}
              style={{
                background: `linear-gradient(135deg, ${companion.colors.primary}20, ${companion.colors.accent}20)`,
                backdropFilter: "blur(12px)",
              }}
              whileHover={!isLocked ? { y: -4 } : {}}
              whileTap={!isLocked ? { scale: 0.98 } : {}}
            >
              {/* Selected indicator */}
              {isSelected && (
                <motion.div
                  className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: companion.colors.primary }}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                >
                  <Check className="w-5 h-5 text-white" />
                </motion.div>
              )}

              {/* Locked indicator */}
              {isLocked && (
                <div className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium bg-black/30 text-white/70 backdrop-blur-sm">
                  {companion.unlockPlan === "plus" ? "Plus" : "Pro"}
                </div>
              )}

              {/* Companion emoji */}
              <motion.div
                className="relative w-16 h-16 mx-auto mb-4"
                animate={{
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div
                  className="absolute inset-0 rounded-full blur-md"
                  style={{ backgroundColor: companion.colors.glow }}
                />
                <div
                  className="relative w-full h-full rounded-full flex items-center justify-center bg-gradient-to-br"
                  style={{
                    background: companion.colors.background,
                  }}
                >
                  <span className="text-4xl select-none">{companion.emoji}</span>
                </div>
              </motion.div>

              {/* Name and species */}
              <div className="text-center mb-2">
                <h3
                  className="font-bold text-lg"
                  style={{ color: companion.colors.primary }}
                >
                  {companion.name}
                </h3>
                <p className="text-sm opacity-60 text-white">{companion.species}</p>
              </div>

              {/* Description */}
              <p className="text-sm text-white/70 text-center leading-relaxed">
                {companion.description}
              </p>

              {/* Greeting preview */}
              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    className="mt-4 p-3 rounded-xl bg-white/5 border border-white/10"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="text-xs text-white/60 italic">
                      &ldquo;{companion.greeting}&rdquo;
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Selected companion info */}
      <AnimatePresence mode="wait">
        {selectedCompanion && (
          <motion.div
            key={selectedCompanion.id}
            className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center space-x-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                style={{
                  background: selectedCompanion.colors.background,
                  boxShadow: `0 0 15px ${selectedCompanion.colors.glow}`,
                }}
              >
                {selectedCompanion.emoji}
              </div>
              <div className="flex-1">
                <h4
                  className="font-semibold"
                  style={{ color: selectedCompanion.colors.primary }}
                >
                  {selectedCompanion.name} is ready!
                </h4>
                <p className="text-sm text-white/60">{selectedCompanion.personality}</p>
              </div>
              <Sparkles className="w-5 h-5" style={{ color: selectedCompanion.colors.primary }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
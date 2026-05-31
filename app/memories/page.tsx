"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Sparkles, Calendar } from "lucide-react";
import StarBackground from "@/components/StarBackground";
import FloatingParticles from "@/components/FloatingParticles";
import MemoryCard from "@/components/MemoryCard";
import GlowButton from "@/components/GlowButton";
import { MOCK_MEMORIES } from "@/lib/mock-data";

export default function MemoriesPage() {
  const [filter, setFilter] = useState<"all" | "weekly" | "monthly" | "yearly">("all");

  const filteredMemories =
    filter === "all"
      ? MOCK_MEMORIES
      : MOCK_MEMORIES.filter((m) => m.type === filter);

  const handleGenerateMemory = (type: "weekly" | "monthly" | "yearly") => {
    // Mock generation - in production, call API
    console.log(`Generating ${type} memory...`);
  };

  const filters = [
    { value: "all", label: "All", icon: Clock },
    { value: "weekly", label: "Weekly", icon: Clock },
    { value: "monthly", label: "Monthly", icon: Calendar },
    { value: "yearly", label: "Yearly", icon: Calendar },
  ] as const;

  return (
    <div className="relative min-h-screen pt-20 pb-10 px-4 overflow-hidden">
      {/* Background effects */}
      <StarBackground mood="calm" intensity="medium" />
      <FloatingParticles mood="calm" count={30} />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-center space-x-3 mb-4">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-8 h-8 text-yellow-400" />
            </motion.div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-yellow-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Memories
            </h1>
          </div>
          <p className="text-white/60">
            AI-generated reflections from your universe
          </p>
        </motion.div>

        {/* Generate Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {["weekly", "monthly", "yearly"].map((type, i) => (
            <GlowButton
              key={type}
              color={type === "weekly" ? "purple" : type === "monthly" ? "blue" : "gold"}
              onClick={() => handleGenerateMemory(type as any)}
            >
              <Calendar className="w-4 h-4 mr-2" />
              Generate {type} memory
            </GlowButton>
          ))}
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          className="flex justify-center space-x-2 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {filters.map((f) => {
            const Icon = f.icon;
            const isActive = filter === f.value;

            return (
              <motion.button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`
                  px-6 py-2 rounded-full
                  flex items-center space-x-2
                  transition-colors
                  ${isActive
                    ? "bg-white/20 text-white border border-white/30"
                    : "bg-transparent text-white/50 hover:text-white/80"
                  }
                `}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="w-4 h-4" />
                <span>{f.label}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Memories Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <AnimatePresence>
            {filteredMemories.map((memory, index) => (
              <motion.div
                key={memory.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <MemoryCard memory={memory} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredMemories.length === 0 && (
          <motion.div
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Sparkles className="w-16 h-16 mx-auto mb-4 text-white/30" />
            <h3 className="text-xl font-semibold text-white/70 mb-2">
              No {filter} memories yet
            </h3>
            <p className="text-white/50 mb-6">
              Generate your first {filter} memory to see AI-powered reflections
            </p>
            <GlowButton color="purple" onClick={() => handleGenerateMemory(filter as any)}>
              Generate {filter} Memory
            </GlowButton>
          </motion.div>
        )}
      </div>
    </div>
  );
}
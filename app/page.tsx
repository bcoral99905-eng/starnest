"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, Star, Clock, Users, Crown, ArrowRight } from "lucide-react";
import GlowButton from "@/components/GlowButton";
import StarBackground from "@/components/StarBackground";
import FloatingParticles from "@/components/FloatingParticles";
import PlanetCard from "@/components/PlanetCard";

export default function HomePage() {
  const features = [
    {
      icon: Sparkles,
      title: "AI Pet Companion",
      description: "Meet Star, your emotional companion who lives in your universe",
    },
    {
      icon: Star,
      title: "Photo Wall",
      description: "Capture moments that become stars in your personal galaxy",
    },
    {
      icon: Clock,
      title: "Memories",
      description: "AI-generated weekly, monthly, and yearly reflections",
    },
    {
      icon: Users,
      title: "Social Worlds",
      description: "Visit friends' universes and share starlight",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background effects */}
      <StarBackground mood="calm" intensity="medium" />
      <FloatingParticles mood="calm" count={30} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          {/* Logo */}
          <motion.div
            className="flex items-center justify-center space-x-3 mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <Star className="w-12 h-12 text-yellow-400" />
            </motion.div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              StarNest
            </h1>
          </motion.div>

          {/* Hero Text */}
          <motion.h2
            className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Every day grows into a{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              planet of your own.
            </span>
          </motion.h2>

          <motion.p
            className="text-xl text-white/70 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Your personal universe diary. Upload photos, share music, track moods,
            and watch your little world grow day by day.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Link href="/today">
              <GlowButton color="gold">
                Create Today&apos;s World
                <ArrowRight className="w-5 h-5 ml-2" />
              </GlowButton>
            </Link>
            <Link href="/login">
              <GlowButton color="purple">
                Sign In
              </GlowButton>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Preview Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Planet Preview */}
          <motion.div
            className="flex justify-center mb-16"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <PlanetCard size="xl" mood="calm" />
          </motion.div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  className="p-6 rounded-2xl glass-strong text-center"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                    <Icon className="w-7 h-7 text-purple-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-white/60">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            className="p-10 rounded-3xl bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-purple-500/10 border border-white/20"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Crown className="w-16 h-16 mx-auto mb-6 text-yellow-400" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Unlock Your Universe&apos;s Full Potential
            </h2>
            <p className="text-white/70 mb-8 max-w-xl mx-auto">
              Upgrade to Plus or Pro for unlimited memories, AI-generated letters,
              premium themes, and exclusive decorations.
            </p>
            <Link href="/membership">
              <GlowButton color="gold">
                Explore Premium
                <ArrowRight className="w-5 h-5 ml-2" />
              </GlowButton>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-8 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center text-white/40 text-sm">
          <p>✨ StarNest - Your Personal Universe ✨</p>
          <p className="mt-2">Every day grows into a planet of your own.</p>
        </div>
      </footer>
    </div>
  );
}
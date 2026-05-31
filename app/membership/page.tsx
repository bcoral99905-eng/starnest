"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Crown, Sparkles, Check, X } from "lucide-react";
import StarBackground from "@/components/StarBackground";
import FloatingParticles from "@/components/FloatingParticles";
import MembershipCard from "@/components/MembershipCard";
import GlowButton from "@/components/GlowButton";
import { MEMBERSHIP_CONFIGS, MembershipType } from "@/types";

export default function MembershipPage() {
  const [selectedPlan, setSelectedPlan] = useState<MembershipType>("free");

  const handleSelectPlan = (plan: MembershipType) => {
    setSelectedPlan(plan);
  };

  const handleUpgrade = (plan: "plus" | "pro") => {
    // Mock checkout - in production, call API
    console.log(`Starting checkout for ${plan} plan`);
  };

  return (
    <div className="relative min-h-screen pt-20 pb-10 px-4 overflow-hidden">
      {/* Background effects */}
      <StarBackground mood="calm" intensity="medium" />
      <FloatingParticles mood="calm" count={30} />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-4"
          >
            <Crown className="w-12 h-12 text-yellow-400" />
          </motion.div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Unlock Your Universe&apos;s{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Full Potential
            </span>
          </h1>
          <p className="text-white/60 max-w-2xl mx-auto">
            Upgrade to Plus or Pro for unlimited memories, AI-generated letters,
            premium themes, and exclusive decorations.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {(["free", "plus", "pro"] as MembershipType[]).map((plan, index) => (
            <motion.div
              key={plan}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <MembershipCard
                plan={plan}
                isCurrentPlan={selectedPlan === plan}
                onSelect={() => handleSelectPlan(plan)}
              />
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div
          className="p-6 rounded-2xl glass-strong"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Feature Comparison
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 px-4 text-white/60 font-medium">Feature</th>
                  <th className="text-center py-4 px-4 text-white/60 font-medium">Free</th>
                  <th className="text-center py-4 px-4 text-purple-400 font-medium">Plus</th>
                  <th className="text-center py-4 px-4 text-yellow-400 font-medium">Pro</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "Photos per day", free: "3", plus: "15", pro: "Unlimited" },
                  { feature: "AI chat per day", free: "10", plus: "100", pro: "Unlimited" },
                  { feature: "Daily memories", free: "✓", plus: "✓", pro: "✓" },
                  { feature: "Weekly memories", free: "✕", plus: "✓", pro: "✓" },
                  { feature: "Monthly memories", free: "✕", plus: "✓", pro: "✓" },
                  { feature: "Yearly memories", free: "✕", plus: "✕", pro: "✓" },
                  { feature: "AI letters", free: "✕", plus: "✕", pro: "✓" },
                  { feature: "Premium themes", free: "✕", plus: "✓", pro: "✓" },
                  { feature: "Premium decorations", free: "✕", plus: "✓", pro: "✓" },
                  { feature: "Pet skins", free: "1", plus: "3", pro: "All" },
                  { feature: "Storage", free: "1GB", plus: "100GB", pro: "1TB" },
                  { feature: "Priority support", free: "✕", plus: "✓", pro: "✓" },
                  { feature: "Exclusive spaces", free: "✕", plus: "✕", pro: "✓" },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/5">
                    <td className="py-4 px-4 text-white/80">{row.feature}</td>
                    <td className="py-4 px-4 text-center text-white/60">
                      {row.free === "✕" ? (
                        <X className="w-5 h-5 mx-auto text-white/30" />
                      ) : row.free === "✓" ? (
                        <Check className="w-5 h-5 mx-auto text-white/60" />
                      ) : (
                        row.free
                      )}
                    </td>
                    <td className="py-4 px-4 text-center text-purple-400">
                      {row.plus === "✕" ? (
                        <X className="w-5 h-5 mx-auto text-white/30" />
                      ) : row.plus === "✓" ? (
                        <Check className="w-5 h-5 mx-auto text-purple-400" />
                      ) : (
                        row.plus
                      )}
                    </td>
                    <td className="py-4 px-4 text-center text-yellow-400">
                      {row.pro === "✕" ? (
                        <X className="w-5 h-5 mx-auto text-white/30" />
                      ) : row.pro === "✓" ? (
                        <Check className="w-5 h-5 mx-auto text-yellow-400" />
                      ) : (
                        row.pro
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Frequently Asked Questions
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                q: "Can I cancel anytime?",
                a: "Yes! You can cancel your subscription at any time. Your benefits continue until the end of your billing period.",
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept credit/debit cards via Stripe, Apple Pay, Google Pay, and Alipay.",
              },
              {
                q: "Do I lose my data if I downgrade?",
                a: "No! Your entries, memories, and universe are always safe. You'll just lose access to premium features.",
              },
              {
                q: "Is there a free trial?",
                a: "Plus and Pro plans include a 7-day free trial. No payment is required until after the trial period.",
              },
            ].map((faq, i) => (
              <motion.div
                key={i}
                className="p-5 rounded-xl glass"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
                <p className="text-white/60 text-sm">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-white/50 mb-4">Ready to upgrade your universe?</p>
          <GlowButton
            color={selectedPlan === "pro" ? "gold" : "purple"}
            onClick={() => handleUpgrade(selectedPlan === "free" ? "plus" : selectedPlan)}
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Upgrade to {selectedPlan === "free" ? "Plus" : selectedPlan}
          </GlowButton>
        </motion.div>
      </div>
    </div>
  );
}
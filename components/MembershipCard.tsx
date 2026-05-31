"use client";

import { motion } from "framer-motion";
import { Check, Crown, Sparkles } from "lucide-react";
import { MembershipType, MembershipCardProps } from "@/types";
import { MEMBERSHIP_CONFIGS } from "@/types";

export default function MembershipCard({
  plan,
  isCurrentPlan,
  onSelect,
}: MembershipCardProps) {
  const config = MEMBERSHIP_CONFIGS[plan];

  const planStyles = {
    free: {
      gradient: "from-white/5 to-white/10",
      border: "border-white/10",
      accent: "text-gray-400",
      glow: "",
    },
    plus: {
      gradient: "from-purple-500/10 to-pink-500/10",
      border: "border-purple-400/30",
      accent: "text-purple-400",
      glow: "shadow-glow-purple",
    },
    pro: {
      gradient: "from-yellow-500/10 to-orange-500/10",
      border: "border-yellow-400/30",
      accent: "text-yellow-400",
      glow: "shadow-glow-gold",
    },
  };

  const styles = planStyles[plan];

  return (
    <motion.div
      onClick={onSelect}
      className={`
        relative p-6 rounded-2xl
        bg-gradient-to-br ${styles.gradient}
        border ${styles.border} backdrop-blur-md
        ${isCurrentPlan ? styles.glow : ""}
        ${plan !== "free" ? "cursor-pointer hover:border-white/30" : ""}
        transition-all
      `}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={plan !== "free" ? { scale: 1.02, y: -4 } : {}}
      whileTap={plan !== "free" ? { scale: 0.98 } : {}}
    >
      {/* Premium badge */}
      {plan !== "free" && (
        <motion.div
          className="absolute -top-3 left-1/2 -translate-x-1/2"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div
            className={`
              px-3 py-1 rounded-full text-xs font-semibold
              ${plan === "pro" ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-white" : "bg-gradient-to-r from-purple-500 to-pink-500 text-white"}
              shadow-lg
            `}
          >
            {plan === "pro" ? (
              <span className="flex items-center space-x-1">
                <Crown className="w-3 h-3" />
                <span>Premium</span>
              </span>
            ) : (
              <span className="flex items-center space-x-1">
                <Sparkles className="w-3 h-3" />
                <span>Upgrade</span>
              </span>
            )}
          </div>
        </motion.div>
      )}

      {/* Plan name & price */}
      <div className="text-center mb-6 mt-4">
        <h3
          className={`text-2xl font-bold ${styles.accent}`}
        >
          {config.name}
        </h3>
        <p className="text-4xl font-bold text-white mt-2">{config.price}</p>
        {plan !== "free" && <p className="text-sm text-white/50">per month</p>}
      </div>

      {/* Features */}
      <ul className="space-y-3 mb-6">
        {config.features.map((feature, i) => (
          <motion.li
            key={i}
            className="flex items-start space-x-3"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * i }}
          >
            <Check
              className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan === "pro" ? "text-yellow-400" : plan === "plus" ? "text-purple-400" : "text-gray-400"}`}
            />
            <span className="text-sm text-white/80">{feature}</span>
          </motion.li>
        ))}
      </ul>

      {/* CTA button */}
      {isCurrentPlan ? (
        <div className="text-center py-3 px-4 rounded-full bg-white/10 text-white/50 text-sm">
          Current Plan
        </div>
      ) : plan === "free" ? (
        <div className="text-center py-3 px-4 rounded-full text-white/40 text-sm">
          Free Forever
        </div>
      ) : (
        <motion.button
          className="w-full py-3 px-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold shadow-lg hover:shadow-glow-purple transition-shadow"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Upgrade to {config.name}
        </motion.button>
      )}
    </motion.div>
  );
}
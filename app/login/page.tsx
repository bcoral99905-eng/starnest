"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import GlowButton from "@/components/GlowButton";
import StarBackground from "@/components/StarBackground";
import FloatingParticles from "@/components/FloatingParticles";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Mock authentication
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Store mock user in localStorage
    localStorage.setItem("starnest_user_id", "mock-user-1");
    localStorage.setItem("starnest_user_email", email);

    setIsLoading(false);
    router.push("/today");
  };

  const handleGoogleLogin = () => {
    // Mock Google login
    localStorage.setItem("starnest_user_id", "mock-user-1");
    localStorage.setItem("starnest_user_email", "google@example.com");
    router.push("/today");
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background effects */}
      <StarBackground mood="calm" intensity="low" />
      <FloatingParticles mood="calm" count={20} />

      {/* Login Card */}
      <motion.div
        className="relative z-10 w-full max-w-md mx-4 p-8 rounded-3xl glass-strong"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Logo */}
        <motion.div
          className="flex items-center justify-center space-x-3 mb-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="w-10 h-10 text-yellow-400" />
          </motion.div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            StarNest
          </h1>
        </motion.div>

        {/* Welcome text */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Welcome back</h2>
          <p className="text-white/60">Enter your universe</p>
        </div>

        {/* Email Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-white/70 mb-2">
              Email address
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-purple-400/50 focus:bg-white/10 transition-colors"
              />
            </div>
          </div>

          <GlowButton type="submit" disabled={isLoading || !email}>
            {isLoading ? "Entering universe..." : "Continue"}
          </GlowButton>
        </form>

        {/* Divider */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-universe-bg/50 text-white/40">or</span>
          </div>
        </div>

        {/* Google Login */}
        <motion.button
          onClick={handleGoogleLogin}
          className="w-full py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-center space-x-3"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="currentColor"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="currentColor"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="currentColor"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          <span>Continue with Google</span>
        </motion.button>

        {/* Sign up link */}
        <p className="mt-8 text-center text-sm text-white/50">
          Don&apos;t have an account?{" "}
          <button className="text-purple-400 hover:text-purple-300 transition-colors">
            Create your universe
          </button>
        </p>
      </motion.div>
    </div>
  );
}
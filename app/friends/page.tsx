"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Search, UserPlus, Sparkles } from "lucide-react";
import StarBackground from "@/components/StarBackground";
import FloatingParticles from "@/components/FloatingParticles";
import FriendWorldCard from "@/components/FriendWorldCard";
import GlowButton from "@/components/GlowButton";
import { MOCK_FRIENDS } from "@/lib/mock-data";

export default function FriendsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFriends = MOCK_FRIENDS.filter((friend) =>
    friend.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
              <Users className="w-8 h-8 text-purple-400" />
            </motion.div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-yellow-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Friends
            </h1>
          </div>
          <p className="text-white/60">
            Explore the universes of your friends
          </p>
        </motion.div>

        {/* Search and Add */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              placeholder="Search friends..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl glass text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-400/50"
            />
          </div>

          {/* Add Friend Button */}
          <GlowButton color="purple">
            <UserPlus className="w-5 h-5 mr-2" />
            Add Friend
          </GlowButton>
        </motion.div>

        {/* Friends Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFriends.map((friend, index) => (
            <motion.div
              key={friend.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <FriendWorldCard
                friend={friend}
                latestMood={friend.latestMood}
                lastActive={friend.lastActive}
              />
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredFriends.length === 0 && (
          <motion.div
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Sparkles className="w-16 h-16 mx-auto mb-4 text-white/30" />
            <h3 className="text-xl font-semibold text-white/70 mb-2">
              No friends found
            </h3>
            <p className="text-white/50 mb-6">
              {searchQuery
                ? "Try a different search term"
                : "Add friends to start exploring their universes"}
            </p>
            {!searchQuery && (
              <GlowButton color="purple">
                <UserPlus className="w-5 h-5 mr-2" />
                Add Your First Friend
              </GlowButton>
            )}
          </motion.div>
        )}

        {/* Pending Requests (mock) */}
        <motion.div
          className="mt-12 p-6 rounded-2xl glass-strong"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-lg font-semibold text-white mb-4">Pending Requests</h3>
          <div className="text-white/50 text-center py-8">
            No pending friend requests
          </div>
        </motion.div>
      </div>
    </div>
  );
}
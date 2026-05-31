"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, MessageCircle, Send, RefreshCw, PawPrint, Trash2, Heart, Zap } from "lucide-react";
import StarBackground from "@/components/StarBackground";
import FloatingParticles from "@/components/FloatingParticles";
import CompanionAvatar from "@/components/CompanionAvatar";
import { ThemeProvider, useTheme } from "@/contexts/ThemeContext";
import { getSelectedCompanion, COMPANIONS, setSelectedCompanion } from "@/lib/companions";
import { MOCK_ENTRIES } from "@/lib/mock-data";
import { CompanionConfig, ChatMessage, TodayEntryContext } from "@/types/companion";

const STORAGE_KEY = "starnest_chat_messages";

function PetContent() {
  const { currentTheme } = useTheme();
  const [companion, setCompanion] = useState<CompanionConfig>(COMPANIONS.star);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [todayEntry, setTodayEntry] = useState<TodayEntryContext | undefined>(undefined);
  const [showCompanions, setShowCompanions] = useState(false);
  const [emotionalState, setEmotionalState] = useState<"happy" | "calm" | "excited">("calm");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load companion and initialize messages
  useEffect(() => {
    const selectedCompanion = getSelectedCompanion();
    setCompanion(selectedCompanion);

    // Load saved messages
    const savedMessages = localStorage.getItem(STORAGE_KEY);
    if (savedMessages) {
      try {
        const parsed = JSON.parse(savedMessages);
        // Only show messages from current companion
        const companionMessages = parsed.filter(
          (msg: ChatMessage) => msg.companionId === selectedCompanion.id
        );
        if (companionMessages.length > 0) {
          setMessages(companionMessages);
        } else {
          initializeWithGreeting(selectedCompanion);
        }
      } catch {
        initializeWithGreeting(selectedCompanion);
      }
    } else {
      initializeWithGreeting(selectedCompanion);
    }

    // Get today's entry for context
    const entry = MOCK_ENTRIES[0];
    if (entry) {
      setTodayEntry({
        mood_tags: entry.mood_tags as any,
        diary_text: entry.diary_text,
        activities: entry.activities,
        music_title: entry.music_title || undefined,
        weather: entry.weather || undefined,
        location: entry.location || undefined,
        photo_urls: entry.photo_urls,
      });
    }
  }, []);

  // Initialize with companion greeting
  function initializeWithGreeting(selectedCompanion: CompanionConfig) {
    const initialMessage: ChatMessage = {
      id: `greeting-${Date.now()}`,
      role: "assistant",
      content: selectedCompanion.greeting,
      timestamp: new Date().toISOString(),
      companionId: selectedCompanion.id,
    };
    setMessages([initialMessage]);
  }

  // Save messages to localStorage
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    }
  }, [messages]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle companion change
  const handleCompanionChange = (newCompanion: CompanionConfig) => {
    setSelectedCompanion(newCompanion.id);
    setCompanion(newCompanion);
    setShowCompanions(false);

    // Load or initialize messages for new companion
    const savedMessages = localStorage.getItem(STORAGE_KEY);
    if (savedMessages) {
      try {
        const parsed = JSON.parse(savedMessages);
        const companionMessages = parsed.filter(
          (msg: ChatMessage) => msg.companionId === newCompanion.id
        );
        if (companionMessages.length > 0) {
          setMessages(companionMessages);
        } else {
          initializeWithGreeting(newCompanion);
        }
      } catch {
        initializeWithGreeting(newCompanion);
      }
    } else {
      initializeWithGreeting(newCompanion);
    }
  };

  // Clear chat history
  const handleClearChat = () => {
    initializeWithGreeting(companion);
    localStorage.removeItem(STORAGE_KEY);
  };

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: input.trim(),
      timestamp: new Date().toISOString(),
      companionId: companion.id,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/pet/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage.content,
          companionId: companion.id,
          todayEntry,
          history: messages,
        }),
      });

      const data = await response.json();

      if (data.success && data.data?.aiMessage) {
        const aiMessage: ChatMessage = {
          id: data.data.aiMessage.id || `msg-${Date.now() + 1}`,
          role: "assistant",
          content: data.data.aiMessage.content,
          timestamp: data.data.aiMessage.timestamp || new Date().toISOString(),
          companionId: companion.id,
        };
        setMessages((prev) => [...prev, aiMessage]);
      }
    } catch (error) {
      console.error("Failed to send message:", error);
      // Fallback response
      const fallbackMessage: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: companion.quickResponses?.[0] || "I'm here with you, always.",
        timestamp: new Date().toISOString(),
        companionId: companion.id,
      };
      setMessages((prev) => [...prev, fallbackMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickPrompt = (prompt: string) => {
    setInput(prompt);
    // Auto-send after a short delay
    setTimeout(() => {
      handleSendMessage();
    }, 100);
  };

  const quickPrompts = [
    "How was my day?",
    "Comfort me",
    "Summarize today",
    "Describe my universe",
    "Give me a quote",
    "Tell me something magical",
  ];

  const themeConfig = currentTheme || COMPANIONS.star;

  return (
    <div
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{
        background: themeConfig.backgroundImage,
      }}
    >
      {/* Background effects */}
      <StarBackground mood="calm" intensity="medium" />
      <FloatingParticles
        mood="calm"
        count={themeConfig.particleStyle.count}
      />

      {/* Gradient overlay */}
      <div
        className="fixed inset-0 z-0"
        style={{ background: themeConfig.gradientOverlay }}
      />

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <motion.div
          className="pt-24 pb-4 px-4 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-center space-x-3 mb-2">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <PawPrint className="w-8 h-8" style={{ color: companion.colors.primary }} />
            </motion.div>
            <h1
              className="text-3xl md:text-4xl font-bold"
              style={{ color: themeConfig.textColor }}
            >
              {companion.name}
            </h1>
          </div>
          <p className="text-white/60">
            {companion.species} • {companion.personality}
          </p>
        </motion.div>

        {/* Companion Avatar */}
        <motion.div
          className="flex justify-center py-4"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
        >
          <CompanionAvatar companion={companion} size="large" isSpeaking={isLoading} />
        </motion.div>

        {/* Companion greeting */}
        {messages.length === 1 && (
          <motion.div
            className="max-w-lg mx-auto px-4 pb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <p
              className="text-center text-white/80 italic"
              style={{ color: `${themeConfig.textColor}70` }}
            >
              &ldquo;{messages[0].content}&rdquo;
            </p>
          </motion.div>
        )}

        {/* Chat Container */}
        <motion.div
          className="flex-1 max-w-3xl w-full mx-auto px-4 pb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div
            className="h-[50vh] overflow-y-auto rounded-2xl"
            style={{
              background: themeConfig.cardStyle.background,
              border: themeConfig.cardStyle.border,
              backdropFilter: themeConfig.cardStyle.backdrop,
            }}
          >
            {/* Messages */}
            <div className="p-4 space-y-4">
              <AnimatePresence mode="popLayout">
                {messages.map((message) => {
                  const isUser = message.role === "user";

                  return (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`flex items-start space-x-3 max-w-[80%] ${isUser ? "flex-row-reverse space-x-reverse" : ""}`}>
                        {!isUser && (
                          <div className="flex-shrink-0">
                            <CompanionAvatar companion={companion} size="small" />
                          </div>
                        )}

                        <motion.div
                          className={`px-4 py-3 rounded-2xl`}
                          style={{
                            background: isUser
                              ? `${companion.colors.primary}30`
                              : "bg-white/5",
                            color: themeConfig.textColor,
                          }}
                          whileHover={{ scale: 1.02 }}
                        >
                          <p className="text-sm leading-relaxed">{message.content}</p>
                          <div className="mt-1 text-xs opacity-50">
                            {new Date(message.timestamp).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  );
                })}

                {/* Loading indicator */}
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <CompanionAvatar companion={companion} size="small" isSpeaking={true} />
                      </div>
                      <div
                        className="px-4 py-3 rounded-2xl bg-white/5"
                        style={{ color: themeConfig.textColor }}
                      >
                        <div className="flex space-x-1">
                          {[...Array(3)].map((_, i) => (
                            <motion.span
                              key={i}
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: companion.colors.primary }}
                              animate={{
                                scale: [1, 1.5, 1],
                                opacity: [0.4, 1, 0.4],
                              }}
                              transition={{
                                duration: 1,
                                repeat: Infinity,
                                delay: i * 0.2,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/10">
              <div className="flex items-center space-x-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder={`Talk to ${companion.name}...`}
                  disabled={isLoading}
                  className="flex-1 px-4 py-3 rounded-full bg-white/5 border border-white/20 focus:outline-none focus:border-purple-400/50 transition-colors"
                  style={{
                    color: themeConfig.textColor,
                    borderColor: `${companion.colors.primary}30`,
                  }}
                />

                <motion.button
                  onClick={handleSendMessage}
                  disabled={!input.trim() || isLoading}
                  className="p-3 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    background: `linear-gradient(to right, ${companion.colors.primary}, ${companion.colors.accent})`,
                    boxShadow: `0 0 20px ${companion.colors.glow}`,
                  }}
                  whileHover={{ scale: !input.trim() || isLoading ? 1 : 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isLoading ? (
                    <RefreshCw className="w-5 h-5 text-white animate-spin" />
                  ) : (
                    <Send className="w-5 h-5 text-white" />
                  )}
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Prompts */}
        <motion.div
          className="px-4 pb-8 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="text-sm text-white/50 mb-3 flex items-center space-x-2">
            <MessageCircle className="w-4 h-4" />
            <span>Try asking:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {quickPrompts.map((prompt, i) => (
              <motion.button
                key={prompt}
                onClick={() => handleQuickPrompt(prompt)}
                className="px-4 py-2 rounded-full text-sm transition-colors"
                style={{
                  background: "bg-white/5",
                  border: "border-white/20",
                  color: `${themeConfig.textColor}70`,
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {prompt}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function PetPage() {
  return (
    <ThemeProvider>
      <PetContent />
    </ThemeProvider>
  );
}
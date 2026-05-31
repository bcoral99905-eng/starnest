"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles } from "lucide-react";
import { PetMessage, ChatBoxProps } from "@/types";
import PetAvatar from "./PetAvatar";

export default function ChatBox({
  messages,
  onSendMessage,
  isLoading = false,
}: ChatBoxProps) {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput("");
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 p-4">
        <AnimatePresence mode="popLayout">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className={`flex items-start space-x-3 max-w-[80%] ${message.role === "user" ? "flex-row-reverse space-x-reverse" : ""}`}>
                {message.role === "star" && (
                  <PetAvatar size="sm" mood="calm" isSpeaking={false} />
                )}

                <motion.div
                  className={`
                    px-4 py-3 rounded-2xl
                    ${message.role === "user"
                      ? "bg-white/10 border border-white/20 text-white rounded-br-none"
                      : "bg-white/5 border border-white/10 text-white/90 rounded-bl-none"
                    }
                    backdrop-blur-md
                  `}
                  whileHover={{ scale: 1.02 }}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  <div className="mt-1 text-xs text-white/30">
                    {new Date(message.created_at).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}

          {/* Loading indicator */}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="flex items-start space-x-3">
                <PetAvatar size="sm" mood="calm" isSpeaking={true} />
                <div className="px-4 py-3 rounded-2xl rounded-bl-none bg-white/5 border border-white/10 backdrop-blur-md">
                  <div className="flex space-x-1">
                    {[...Array(3)].map((_, i) => (
                      <motion.span
                        key={i}
                        className="w-2 h-2 bg-white/40 rounded-full"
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

          <div ref={messagesEndRef} />
        </AnimatePresence>
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-white/10">
        <div className="flex items-center space-x-3">
          <motion.input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Talk to Star..."
            disabled={isLoading}
            className={`
              flex-1 px-4 py-3 rounded-full
              bg-white/5 border border-white/20
              text-white placeholder-white/40
              focus:outline-none focus:border-purple-400/50
              disabled:opacity-50
              backdrop-blur-md
            `}
            whileFocus={{ scale: 1.01 }}
          />

          <motion.button
            type="submit"
            disabled={!input.trim() || isLoading}
            className={`
              p-3 rounded-full
              ${!input.trim() || isLoading
                ? "bg-white/10 text-white/30 cursor-not-allowed"
                : "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-glow-purple hover:shadow-glow-pink"
              }
              transition-colors
            `}
            whileHover={!input.trim() || isLoading ? {} : { scale: 1.05 }}
            whileTap={!input.trim() || isLoading ? {} : { scale: 0.95 }}
          >
            {isLoading ? (
              <Sparkles className="w-5 h-5" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </motion.button>
        </div>

        {/* Suggested prompts */}
        {messages.length === 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              "How was my day?",
              "Summarize today",
              "Comfort me",
              "Give me a quote",
            ].map((prompt) => (
              <motion.button
                key={prompt}
                type="button"
                onClick={() => {
                  onSendMessage(prompt);
                  setInput("");
                }}
                className={`
                  px-3 py-1.5 rounded-full text-xs
                  bg-white/5 border border-white/10
                  text-white/60 hover:text-white hover:border-white/20
                  transition-colors
                `}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {prompt}
              </motion.button>
            ))}
          </div>
        )}
      </form>
    </div>
  );
}
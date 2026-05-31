/**
 * Utility Functions
 */

import { Mood, MOOD_CONFIGS } from "@/types";

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
}

export function cn(...inputs: string[]): string {
  return inputs.filter(Boolean).join(" ");
}
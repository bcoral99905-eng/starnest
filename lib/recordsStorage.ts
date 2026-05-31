/**
 * localStorage utilities for storing all daily records by date
 */

import { Mood } from "@/types";

const RECORDS_STORAGE_KEY = "starnest_records";

export interface TodayEntryData {
  photos: string[];
  musicUrl: string | null;
  musicTitle: string | null;
  activities: string;
  moodTags: Mood[];
  diaryText: string;
  location: string;
  weather: string;
  savedAt: string;
}

export interface DailyRecord {
  date: string; // YYYY-MM-DD format
  photos: string[];
  diary: string;
  activities: string;
  mood: Mood[];
  mood_tags?: Mood[]; // Legacy field name
  music: string | null;
  weather: string;
  location: string;
  createdAt: string;
  updatedAt: string;
}

function isClient(): boolean {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

export function saveDailyRecord(date: string, data: TodayEntryData): void {
  if (!isClient()) return;
  try {
    // Get existing records
    let allRecords: DailyRecord[] = [];
    const saved = localStorage.getItem(RECORDS_STORAGE_KEY);
    if (saved) {
      try {
        allRecords = JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse existing records:", e);
      }
    }

    // Create or update record with simplified structure
    const record: DailyRecord = {
      date,
      photos: data.photos || [],
      diary: data.diaryText || "",
      activities: data.activities || "",
      mood: data.moodTags || [],
      music: data.musicTitle || null,
      weather: data.weather || "",
      location: data.location || "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Check if record exists and update, or add new
    const existingIndex = allRecords.findIndex((r) => r.date === date);
    if (existingIndex >= 0) {
      record.createdAt = allRecords[existingIndex].createdAt;
      allRecords[existingIndex] = record;
    } else {
      allRecords.push(record);
    }

    // Sort by date descending (newest first)
    allRecords.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    // Save back to localStorage
    localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(allRecords));
    console.log("Saved record for date:", date, "Total records:", allRecords.length);
  } catch (error) {
    console.error("Failed to save daily record:", error);
  }
}

export function getDailyRecord(date: string): DailyRecord | null {
  if (!isClient()) return null;
  try {
    const allRecords = getAllRecords();
    const found = allRecords.find((r) => r.date === date);
    if (found) {
      console.log("Found record for date:", date, found);
    }
    return found || null;
  } catch (error) {
    console.error("Failed to get daily record:", error);
    return null;
  }
}

export function getAllRecords(): DailyRecord[] {
  if (!isClient()) return [];
  try {
    const saved = localStorage.getItem(RECORDS_STORAGE_KEY);
    if (!saved) {
      console.log("No records found in localStorage");
      return [];
    }
    const parsed = JSON.parse(saved);
    console.log("Loaded records:", parsed.length, "records");
    return parsed;
  } catch (error) {
    console.error("Failed to get all records:", error);
    return [];
  }
}

export function deleteDailyRecord(date: string): void {
  if (!isClient()) return;
  try {
    const allRecords = getAllRecords();
    const filtered = allRecords.filter((r) => r.date !== date);
    localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error("Failed to delete daily record:", error);
  }
}

export function clearAllRecords(): void {
  if (!isClient()) return;
  try {
    localStorage.removeItem(RECORDS_STORAGE_KEY);
    console.log("Cleared all records");
  } catch (error) {
    console.error("Failed to clear all records:", error);
  }
}

export function hasAnyRecords(): boolean {
  return getAllRecords().length > 0;
}

export function getRecordCount(): number {
  return getAllRecords().length;
}

export function formatDate(date: string): string {
  const d = new Date(date);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date === today.toISOString().split("T")[0]) {
    return "Today";
  }
  if (date === yesterday.toISOString().split("T")[0]) {
    return "Yesterday";
  }

  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: d.getFullYear() !== today.getFullYear() ? "numeric" : undefined,
  });
}

export function formatFullDate(date: string): string {
  const d = new Date(date);
  return d.toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
import { NextRequest, NextResponse } from "next/server";
import { generateDailySummary, petChat } from "@/lib/openai";
import { generateId } from "@/lib/utils";
import type { DailyEntry } from "@/types";

// Mock storage
const entries = new Map<string, DailyEntry>();

// GET - Retrieve entries
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");
    const limit = parseInt(searchParams.get("limit") || "10");

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "User ID required" },
        { status: 400 }
      );
    }

    const userEntries = Array.from(entries.values())
      .filter((e) => e.user_id === userId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, limit);

    return NextResponse.json({ success: true, data: userEntries });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to retrieve entries" },
      { status: 500 }
    );
  }
}

// POST - Create a new entry
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      user_id,
      photo_urls = [],
      music_url,
      music_title,
      activities,
      mood_tags,
      diary_text,
      location,
      weather,
    } = body;

    if (!user_id) {
      return NextResponse.json(
        { success: false, error: "User ID required" },
        { status: 400 }
      );
    }

    // Generate AI summary
    const ai_summary = await generateDailySummary({
      activities: activities || "",
      mood_tags: mood_tags || [],
      diary_text: diary_text || "",
    });

    // Determine world theme from dominant mood
    const world_theme = mood_tags?.[0] || "calm";

    const entry: DailyEntry = {
      id: generateId(),
      user_id,
      date: new Date().toISOString().split("T")[0],
      photo_urls,
      music_url,
      music_title,
      activities: activities || "",
      mood_tags: mood_tags || [],
      diary_text: diary_text || "",
      location: location || null,
      weather: weather || null,
      ai_summary,
      world_theme,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    entries.set(entry.id, entry);

    return NextResponse.json({ success: true, data: entry }, { status: 201 });
  } catch (error) {
    console.error("Error creating entry:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create entry" },
      { status: 500 }
    );
  }
}
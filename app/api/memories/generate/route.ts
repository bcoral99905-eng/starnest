import { NextRequest, NextResponse } from "next/server";
import { generateMemory } from "@/lib/openai";
import { getEntriesByUserId } from "@/lib/db";
import { generateId } from "@/lib/utils";
import type { Memory } from "@/types";

// In-memory memory storage (use database in production)
const memories = new Map<string, Memory[]>();

// POST - Generate a memory for a time period
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { user_id, type = "weekly" } = body;

    if (!user_id) {
      return NextResponse.json(
        { success: false, error: "User ID required" },
        { status: 400 }
      );
    }

    // Calculate date range
    const end_date = new Date();
    const start_date = new Date();

    switch (type) {
      case "weekly":
        start_date.setDate(end_date.getDate() - 7);
        break;
      case "monthly":
        start_date.setMonth(end_date.getMonth() - 1);
        break;
      case "yearly":
        start_date.setFullYear(end_date.getFullYear() - 1);
        break;
    }

    // Get entries in date range
    const entries = await getEntriesByUserId(user_id, 100);
    const filteredEntries = entries.filter((e) => {
      const entryDate = new Date(e.date);
      return entryDate >= start_date && entryDate <= end_date;
    });

    if (filteredEntries.length === 0) {
      return NextResponse.json(
        { success: false, error: "No entries found for this period" },
        { status: 400 }
      );
    }

    // Generate AI memory
    const aiResult = await generateMemory(filteredEntries, type);

    const memory: Memory = {
      id: generateId(),
      user_id,
      type,
      start_date: start_date.toISOString().split("T")[0],
      end_date: end_date.toISOString().split("T")[0],
      title: aiResult.title,
      content: aiResult.summary,
      photo_urls: filteredEntries.flatMap((e) => e.photo_urls).slice(0, 3),
      music_summary: aiResult.summary,
      mood_summary: [...new Set(filteredEntries.flatMap((e) => e.mood_tags))].slice(0, 5) as any,
      ai_letter: aiResult.ai_letter,
      created_at: new Date().toISOString(),
    };

    // Store memory
    if (!memories.has(user_id)) {
      memories.set(user_id, []);
    }
    memories.get(user_id)!.push(memory);

    return NextResponse.json({ success: true, data: memory }, { status: 201 });
  } catch (error) {
    console.error("Memory generation error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to generate memory" },
      { status: 500 }
    );
  }
}

// GET - Get user's memories
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");
    const type = searchParams.get("type") as Memory["type"] | null;

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "User ID required" },
        { status: 400 }
      );
    }

    const userMemories = memories.get(userId) || [];

    const filtered = type
      ? userMemories.filter((m) => m.type === type)
      : userMemories;

    return NextResponse.json({
      success: true,
      data: filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()),
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to retrieve memories" },
      { status: 500 }
    );
  }
}
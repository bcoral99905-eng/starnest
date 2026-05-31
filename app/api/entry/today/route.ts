import { NextRequest, NextResponse } from "next/server";
import { MOCK_ENTRIES } from "@/lib/mock-data";

// GET - Get today's entry
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "User ID required" },
        { status: 400 }
      );
    }

    const today = new Date().toISOString().split("T")[0];
    const todayEntry = MOCK_ENTRIES.find(
      (e) => e.user_id === userId && e.date === today
    );

    if (todayEntry) {
      return NextResponse.json({ success: true, data: todayEntry });
    }

    return NextResponse.json({ success: true, data: null });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to retrieve today's entry" },
      { status: 500 }
    );
  }
}
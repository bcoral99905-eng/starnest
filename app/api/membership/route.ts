import { NextRequest, NextResponse } from "next/server";
import { getSubscriptionStatus } from "@/lib/stripe";

// GET - Get user's membership status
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

    const status = await getSubscriptionStatus(userId);

    return NextResponse.json({
      success: true,
      data: status,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to retrieve membership status" },
      { status: 500 }
    );
  }
}
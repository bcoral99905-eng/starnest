import { NextRequest, NextResponse } from "next/server";
import { MOCK_FRIENDS } from "@/lib/mock-data";
import { generateId } from "@/lib/utils";

// GET - Get user's friends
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

    // Return mock friends
    return NextResponse.json({
      success: true,
      data: MOCK_FRIENDS,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to retrieve friends" },
      { status: 500 }
    );
  }
}

// POST - Send a friend request
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { user_id, friend_id } = body;

    if (!user_id || !friend_id) {
      return NextResponse.json(
        { success: false, error: "User ID and friend ID required" },
        { status: 400 }
      );
    }

    // Mock response
    return NextResponse.json({
      success: true,
      data: {
        id: generateId(),
        user_id,
        friend_id,
        status: "pending",
        created_at: new Date().toISOString(),
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to send friend request" },
      { status: 500 }
    );
  }
}

// PATCH - Accept/reject friend request
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { request_id, status } = body;

    if (!request_id || !status) {
      return NextResponse.json(
        { success: false, error: "Request ID and status required" },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      data: { id: request_id, status },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to update friend request" },
      { status: 500 }
    );
  }
}

// DELETE - Remove friend
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const friendId = searchParams.get("friendId");

    if (!friendId) {
      return NextResponse.json(
        { success: false, error: "Friend ID required" },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      data: { message: "Friend removed" },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to remove friend" },
      { status: 500 }
    );
  }
}
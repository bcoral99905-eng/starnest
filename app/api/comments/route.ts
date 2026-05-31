import { NextRequest, NextResponse } from "next/server";
import { MOCK_COMMENTS } from "@/lib/mock-data";
import { generateId } from "@/lib/utils";

// In-memory comment storage (use database in production)
const comments = [...MOCK_COMMENTS];

// GET - Get comments for an entry
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const entryId = searchParams.get("entryId");

    if (!entryId) {
      return NextResponse.json(
        { success: false, error: "Entry ID required" },
        { status: 400 }
      );
    }

    const entryComments = comments.filter((c) => c.id === entryId);

    return NextResponse.json({
      success: true,
      data: entryComments,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to retrieve comments" },
      { status: 500 }
    );
  }
}

// POST - Add a comment
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { user_id, target_user_id, entry_id, content } = body;

    if (!user_id || !entry_id || !content) {
      return NextResponse.json(
        { success: false, error: "User ID, entry ID, and content required" },
        { status: 400 }
      );
    }

    const comment = {
      id: generateId(),
      user_id,
      user_name: "Current User", // Would fetch from user record
      target_user_id: target_user_id || user_id,
      entry_id,
      content,
      created_at: new Date().toISOString(),
    };

    comments.push(comment);

    return NextResponse.json({ success: true, data: comment }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to add comment" },
      { status: 500 }
    );
  }
}

// DELETE - Remove a comment
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const commentId = searchParams.get("commentId");
    const userId = searchParams.get("userId");

    if (!commentId || !userId) {
      return NextResponse.json(
        { success: false, error: "Comment ID and user ID required" },
        { status: 400 }
      );
    }

    // In production, check if user owns the comment
    const index = comments.findIndex((c) => c.id === commentId);
    if (index > -1) {
      comments.splice(index, 1);
    }

    return NextResponse.json({
      success: true,
      data: { message: "Comment removed" },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to remove comment" },
      { status: 500 }
    );
  }
}
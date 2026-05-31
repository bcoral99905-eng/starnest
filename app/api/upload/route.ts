import { NextRequest, NextResponse } from "next/server";
import { uploadPhoto, uploadMusic, uploadMultiplePhotos } from "@/lib/r2";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const type = formData.get("type") as "photo" | "music";

    if (!type || (type !== "photo" && type !== "music")) {
      return NextResponse.json(
        { success: false, error: "Invalid upload type" },
        { status: 400 }
      );
    }

    // Handle multiple photo uploads
    if (type === "photo") {
      const files = formData.getAll("files") as File[];
      if (files.length === 0) {
        return NextResponse.json(
          { success: false, error: "No files provided" },
          { status: 400 }
        );
      }

      const results = await uploadMultiplePhotos(files);
      const successful = results.filter((r) => r.success);

      if (successful.length === 0) {
        return NextResponse.json(
          { success: false, error: "All uploads failed" },
          { status: 500 }
        );
      }

      return NextResponse.json({
        success: true,
        data: {
          urls: successful.map((r) => r.url),
          failed: results.filter((r) => !r.success).map((r) => r.error),
        },
      });
    }

    // Handle single music upload
    if (type === "music") {
      const file = formData.get("file") as File;
      if (!file) {
        return NextResponse.json(
          { success: false, error: "No file provided" },
          { status: 400 }
        );
      }

      const result = await uploadMusic(file);

      if (!result.success) {
        return NextResponse.json(
          { success: false, error: result.error },
          { status: 500 }
        );
      }

      return NextResponse.json({
        success: true,
        data: { url: result.url },
      });
    }

    return NextResponse.json(
      { success: false, error: "Invalid request" },
      { status: 400 }
    );
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { success: false, error: "Upload failed" },
      { status: 500 }
    );
  }
}
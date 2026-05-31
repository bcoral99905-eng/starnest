/**
 * Cloudflare R2 Storage Client
 * Handles file uploads for photos and music
 */

import { randomBytes } from "crypto";
import { v4 as uuidv4 } from "uuid";

interface UploadResult {
  success: boolean;
  url?: string;
  error?: string;
}

// Mock upload function for development
async function mockUpload(file: File, type: "photo" | "music"): Promise<UploadResult> {
  // Simulate upload delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const id = uuidv4();
  const extension = file.name.split(".").pop();
  const mockUrl = `/api/placeholder/${type}/${id}.${extension}`;

  // Store in localStorage for mock persistence
  if (typeof window !== "undefined") {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      localStorage.setItem(`starnest_${type}_${id}`, base64);
    };
    reader.readAsDataURL(file);
  }

  return {
    success: true,
    url: `https://r2.starnest.com/${type}/${id}.${extension}`,
  };
}

export async function uploadPhoto(file: File): Promise<UploadResult> {
  if (!file.type.startsWith("image/")) {
    return { success: false, error: "File must be an image" };
  }

  const maxSize = 10 * 1024 * 1024; // 10MB
  if (file.size > maxSize) {
    return { success: false, error: "Image must be under 10MB" };
  }

  return mockUpload(file, "photo");
}

export async function uploadMusic(file: File): Promise<UploadResult> {
  if (!file.type.startsWith("audio/")) {
    return { success: false, error: "File must be an audio file" };
  }

  const maxSize = 50 * 1024 * 1024; // 50MB
  if (file.size > maxSize) {
    return { success: false, error: "Audio must be under 50MB" };
  }

  return mockUpload(file, "music");
}

export async function uploadMultiplePhotos(files: File[]): Promise<UploadResult[]> {
  const results = await Promise.all(files.map(uploadPhoto));
  return results;
}

export function getMockPhotoUrl(seed: string, width = 400, height = 400): string {
  return `https://placehold.co/${width}x${height}/1a1a3a/ffd700?text=✨`;
}

export function getMockMusicCover(seed: string): string {
  return `https://placehold.co/300x300/4a1a6b/ffffff?text=🎵`;
}
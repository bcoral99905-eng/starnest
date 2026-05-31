import { Track, MusicStorage, DEFAULT_MUSIC_STORAGE, MUSIC_STORAGE_KEY, MUSIC_PLAYLIST_KEY } from "@/types/music";

export function loadMusicStorage(): MusicStorage {
  if (typeof window === "undefined") {
    return DEFAULT_MUSIC_STORAGE;
  }

  try {
    const stored = localStorage.getItem(MUSIC_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored) as MusicStorage;
    }
  } catch (error) {
    console.error("Failed to load music storage:", error);
  }

  return DEFAULT_MUSIC_STORAGE;
}

export function saveMusicStorage(storage: MusicStorage): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(MUSIC_STORAGE_KEY, JSON.stringify(storage));
  } catch (error) {
    console.error("Failed to save music storage:", error);
  }
}

export function loadPlaylist(): Track[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const stored = localStorage.getItem(MUSIC_PLAYLIST_KEY);
    if (stored) {
      return JSON.parse(stored) as Track[];
    }
  } catch (error) {
    console.error("Failed to load playlist:", error);
  }

  return [];
}

export function savePlaylist(playlist: Track[]): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(MUSIC_PLAYLIST_KEY, JSON.stringify(playlist));
  } catch (error) {
    console.error("Failed to save playlist:", error);
  }
}

export function addTrackToPlaylist(track: Track): Track[] {
  const playlist = loadPlaylist();
  const exists = playlist.find(t => t.id === track.id);

  if (!exists) {
    playlist.push(track);
    savePlaylist(playlist);
  }

  return playlist;
}

export function removeTrackFromPlaylist(trackId: string): Track[] {
  const playlist = loadPlaylist();
  const filtered = playlist.filter(t => t.id !== trackId);
  savePlaylist(filtered);
  return filtered;
}

export function clearPlaylist(): void {
  savePlaylist([]);
}

// Parse music links
export function parseMusicLink(url: string): {
  source: "spotify" | "netease" | "apple";
  id?: string;
  type?: "track" | "album" | "playlist";
} | null {
  if (!url) return null;

  // Spotify
  const spotifyMatch = url.match(/spotify\.com\/(track|album|playlist)\/([a-zA-Z0-9]+)/);
  if (spotifyMatch) {
    return {
      source: "spotify",
      id: spotifyMatch[2],
      type: spotifyMatch[1] as "track" | "album" | "playlist",
    };
  }

  // NetEase Music (163.com)
  const neteaseMatch = url.match(/163\.com\/song\/(\d+)/);
  if (neteaseMatch) {
    return {
      source: "netease",
      id: neteaseMatch[1],
      type: "track",
    };
  }

  // Apple Music
  const appleMatch = url.match(/music\.apple\.com\/.*\/(album|song)\/[^\/]+\/(\d+)/);
  if (appleMatch) {
    return {
      source: "apple",
      id: appleMatch[2],
      type: appleMatch[1] as "album" | "song" as any,
    };
  }

  return null;
}

// Generate a default cover image based on the track
export function getCoverImageForTrack(track: Track): string {
  if (track.coverUrl) return track.coverUrl;

  // Generate a gradient-based cover
  const gradients = [
    "from-purple-500 to-pink-500",
    "from-blue-500 to-cyan-500",
    "from-orange-500 to-red-500",
    "from-green-500 to-teal-500",
    "from-indigo-500 to-purple-500",
  ];

  const index = track.title.length % gradients.length;
  return `bg-gradient-to-br ${gradients[index]}`;
}
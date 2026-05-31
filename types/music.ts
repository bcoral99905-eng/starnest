// Music Types

export interface Track {
  id: string;
  title: string;
  artist: string;
  coverUrl: string | null;
  audioUrl: string | null;
  source: "mp3" | "spotify" | "netease" | "apple";
  externalUrl?: string;
  duration?: number;
  addedAt: string;
}

export interface MusicStorage {
  currentTrack: Track | null;
  volume: number;
  isPlaying: boolean;
  currentTime: number;
  playlist: Track[];
}

export const DEFAULT_MUSIC_STORAGE: MusicStorage = {
  currentTrack: null,
  volume: 70,
  isPlaying: false,
  currentTime: 0,
  playlist: [],
};

// Storage keys
export const MUSIC_STORAGE_KEY = "starnest_music";
export const MUSIC_PLAYLIST_KEY = "starnest_music_playlist";
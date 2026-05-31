"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  X,
  Music as MusicIcon,
  Upload,
  Link as LinkIcon,
  ChevronUp,
  Plus,
} from "lucide-react";
import { Track } from "@/types/music";
import {
  loadMusicStorage,
  saveMusicStorage,
  loadPlaylist,
  savePlaylist,
  parseMusicLink,
  addTrackToPlaylist,
  removeTrackFromPlaylist,
} from "@/lib/musicStorage";

interface FloatingMusicPlayerProps {
  themeColors: {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
  };
  initialTrack?: Track | null;
}

export default function FloatingMusicPlayer({
  themeColors,
  initialTrack,
}: FloatingMusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [storage, setStorage] = useState(() => loadMusicStorage());
  const [playlist, setPlaylist] = useState(() => loadPlaylist());
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAddMusic, setShowAddMusic] = useState(false);
  const [inputType, setInputType] = useState<"upload" | "link">("upload");
  const [linkInput, setLinkInput] = useState("");
  const [linkError, setLinkError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync with initial track if provided
  useEffect(() => {
    if (initialTrack && !storage.currentTrack) {
      const updatedStorage = {
        ...storage,
        currentTrack: initialTrack,
        isPlaying: false,
      };
      setStorage(updatedStorage);
      saveMusicStorage(updatedStorage);
      addTrackToPlaylist(initialTrack);
      setPlaylist(loadPlaylist());
    }
  }, [initialTrack]);

  // Audio handling
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !storage.currentTrack) return;

    if (storage.currentTrack.source === "mp3" && storage.currentTrack.audioUrl) {
      audio.src = storage.currentTrack.audioUrl;
      audio.volume = storage.volume / 100;

      if (storage.isPlaying) {
        audio.play().catch(console.error);
      } else {
        audio.pause();
      }
    }
  }, [storage.currentTrack?.id, storage.currentTrack?.audioUrl, storage.isPlaying, storage.volume]);

  // Update progress
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      if (storage.currentTrack?.source === "mp3") {
        const updatedStorage = {
          ...storage,
          currentTime: audio.currentTime,
        };
        setStorage(updatedStorage);
        saveMusicStorage(updatedStorage);
      }
    };

    const handleEnded = () => {
      // Play next track when current ends
      if (playlist.length > 1) {
        const currentIndex = playlist.findIndex(t => t.id === storage.currentTrack?.id);
        const nextIndex = (currentIndex + 1) % playlist.length;
        selectTrack(playlist[nextIndex]);
      }
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [storage.currentTrack?.id, storage.isPlaying, playlist]);

  const togglePlay = useCallback(() => {
    if (!storage.currentTrack) return;

    const newIsPlaying = !storage.isPlaying;
    const updatedStorage = {
      ...storage,
      isPlaying: newIsPlaying,
    };
    setStorage(updatedStorage);
    saveMusicStorage(updatedStorage);

    const audio = audioRef.current;
    if (audio) {
      if (newIsPlaying) {
        audio.play().catch(console.error);
      } else {
        audio.pause();
      }
    }
  }, [storage.currentTrack?.id, storage.isPlaying]);

  const setVolume = useCallback((volume: number) => {
    setStorage(prev => {
      const updatedStorage = { ...prev, volume };
      saveMusicStorage(updatedStorage);
      return updatedStorage;
    });

    const audio = audioRef.current;
    if (audio) {
      audio.volume = volume / 100;
    }
  }, []);

  const seek = useCallback((time: number) => {
    setStorage(prev => {
      const updatedStorage = { ...prev, currentTime: time };
      saveMusicStorage(updatedStorage);
      return updatedStorage;
    });

    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = time;
    }
  }, []);

  const selectTrack = useCallback((track: Track) => {
    const updatedStorage = {
      ...storage,
      currentTrack: track,
      isPlaying: true,
      currentTime: 0,
    };
    setStorage(updatedStorage);
    saveMusicStorage(updatedStorage);
  }, [storage]);

  const removeTrack = useCallback((trackId: string) => {
    const updatedPlaylist = removeTrackFromPlaylist(trackId);
    setPlaylist(updatedPlaylist);

    if (storage.currentTrack?.id === trackId) {
      const newStorage = {
        ...storage,
        currentTrack: updatedPlaylist[0] || null,
        isPlaying: false,
      };
      setStorage(newStorage);
      saveMusicStorage(newStorage);
    }
  }, [storage.currentTrack?.id]);

  // File upload handling
  const handleFileUpload = useCallback((file: File) => {
    if (!file.type.startsWith("audio/")) {
      alert("Please upload an audio file (MP3, WAV, etc.)");
      return;
    }

    const url = URL.createObjectURL(file);
    const newTrack: Track = {
      id: `upload-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title: file.name.replace(/\.[^/.]+$/, ""),
      artist: "Local Upload",
      coverUrl: null,
      audioUrl: url,
      source: "mp3",
      addedAt: new Date().toISOString(),
    };

    addTrackToPlaylist(newTrack);
    setPlaylist(loadPlaylist());

    const updatedStorage = {
      ...storage,
      currentTrack: newTrack,
      isPlaying: true,
      currentTime: 0,
    };
    setStorage(updatedStorage);
    saveMusicStorage(updatedStorage);

    setShowAddMusic(false);
  }, [storage]);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  }, [handleFileUpload]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileUpload(file);
    }
  }, [handleFileUpload]);

  // Link handling
  const handleLinkSubmit = useCallback(() => {
    const parsed = parseMusicLink(linkInput);

    if (!parsed) {
      setLinkError("Please enter a valid Spotify, NetEase Music, or Apple Music link");
      return;
    }

    let title = "Unknown Track";
    let artist = "Unknown Artist";
    let coverUrl: string | null = null;
    let externalUrl = linkInput;

    if (parsed.source === "spotify") {
      title = "Spotify Track";
      artist = "From Spotify";
    } else if (parsed.source === "netease") {
      title = "NetEase Track";
      artist = "From NetEase Music";
    } else if (parsed.source === "apple") {
      title = "Apple Music Track";
      artist = "From Apple Music";
    }

    const newTrack: Track = {
      id: `${parsed.source}-${parsed.id}`,
      title,
      artist,
      coverUrl,
      audioUrl: null,
      source: parsed.source,
      externalUrl,
      addedAt: new Date().toISOString(),
    };

    addTrackToPlaylist(newTrack);
    setPlaylist(loadPlaylist());

    const updatedStorage = {
      ...storage,
      currentTrack: newTrack,
      isPlaying: false,
      currentTime: 0,
    };
    setStorage(updatedStorage);
    saveMusicStorage(updatedStorage);

    setLinkInput("");
    setLinkError("");
    setShowAddMusic(false);
  }, [linkInput, storage]);

  // Progress calculation
  const progress = storage.currentTrack?.duration
    ? (storage.currentTime / storage.currentTrack.duration) * 100
    : storage.isPlaying ? 30 : 0;

  // Format time
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <>
      <audio ref={audioRef} />

      {/* Floating Player Container */}
      <div className="fixed z-20 lg:bottom-8 lg:left-8 bottom-4 left-1/2 -translate-x-1/2 lg:translate-x-0">
        <motion.div
          className="relative"
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Empty State */}
          {!storage.currentTrack && playlist.length === 0 ? (
            <motion.div
              className="p-4 rounded-full backdrop-blur-xl border flex items-center space-x-3 shadow-2xl cursor-pointer hover:scale-105 transition-transform"
              style={{
                background: `${themeColors.primary}20`,
                border: `1px solid ${themeColors.primary}40`,
                boxShadow: `0 0 30px ${themeColors.glow}40, 0 8px 32px ${themeColors.primary}20`,
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => setShowAddMusic(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <MusicIcon className="w-6 h-6" style={{ color: themeColors.secondary }} />
              <div className="hidden sm:block">
                <p className="text-sm font-medium" style={{ color: themeColors.secondary }}>
                  No music yet
                </p>
                <p className="text-xs" style={{ color: `${themeColors.secondary}60` }}>
                  Add your first song
                </p>
              </div>
              <motion.div
                className="p-2 rounded-full"
                style={{ background: themeColors.primary }}
                whileHover={{ scale: 1.1 }}
              >
                <Plus className="w-4 h-4 text-white" />
              </motion.div>
            </motion.div>
          ) : (
            /* Mini Player */
            <motion.div
              className="p-3 rounded-full backdrop-blur-xl border flex items-center space-x-3 shadow-2xl"
              style={{
                background: `${themeColors.primary}20`,
                border: `1px solid ${themeColors.primary}40`,
                boxShadow: `0 0 30px ${themeColors.glow}40, 0 8px 32px ${themeColors.primary}20`,
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02 }}
            >
              {/* Album Art */}
              <motion.div
                className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                  storage.currentTrack?.coverUrl
                    ? ""
                    : "bg-gradient-to-br from-purple-500 to-pink-500"
                }`}
                animate={{ rotate: storage.isPlaying ? 360 : 0 }}
                transition={{
                  duration: 8,
                  repeat: storage.isPlaying ? Infinity : 0,
                  ease: "linear",
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlay();
                }}
                style={{ cursor: "pointer" }}
              >
                {storage.currentTrack?.coverUrl ? (
                  <img
                    src={storage.currentTrack.coverUrl}
                    alt={storage.currentTrack.title}
                    className="w-full h-full object-cover rounded-full"
                  />
                ) : (
                  <MusicIcon className="w-6 h-6 text-white" />
                )}
              </motion.div>

              {/* Track Info */}
              <div className="flex-1 min-w-0 max-w-[140px] md:max-w-[200px]" onClick={(e) => e.stopPropagation()}>
                <h3
                  className="font-medium text-sm truncate"
                  style={{ color: themeColors.secondary }}
                >
                  {storage.currentTrack?.title || "Untitled Track"}
                </h3>
                <p className="text-xs truncate" style={{ color: `${themeColors.secondary}70` }}>
                  {storage.currentTrack?.artist || "Unknown Artist"}
                </p>

                {/* Progress Bar */}
                {storage.currentTrack?.source === "mp3" && (
                  <div
                    className="mt-1.5 h-1 rounded-full overflow-hidden cursor-pointer"
                    style={{ background: `${themeColors.primary}20` }}
                    onClick={(e) => {
                      e.stopPropagation();
                      const rect = e.currentTarget.getBoundingClientRect();
                      const percent = (e.clientX - rect.left) / rect.width;
                      const duration = storage.currentTrack?.duration || 180;
                      seek(duration * percent);
                    }}
                  >
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: themeColors.primary }}
                      initial={{ width: "0%" }}
                      animate={{ width: `${progress}%` }}
                    />
                  </div>
                )}
              </div>

              {/* Controls */}
              <div className="flex items-center space-x-1" onClick={(e) => e.stopPropagation()}>
                {/* Volume */}
                <div className="relative group">
                  <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
                    {storage.volume === 0 ? (
                      <VolumeX className="w-4 h-4" style={{ color: themeColors.secondary }} />
                    ) : (
                      <Volume2 className="w-4 h-4" style={{ color: themeColors.secondary }} />
                    )}
                  </button>
                  <div
                    className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 p-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                    style={{
                      background: `${themeColors.primary}30`,
                      backdropFilter: "blur(10px)",
                    }}
                  >
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={storage.volume}
                      onChange={(e) => setVolume(Number(e.target.value))}
                      className="w-16 accent-purple-500"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                </div>

                {/* Play/Pause */}
                <motion.button
                  onClick={togglePlay}
                  className="p-3 rounded-full transition-colors"
                  style={{ background: themeColors.primary }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  disabled={storage.currentTrack?.source !== "mp3"}
                >
                  {storage.isPlaying ? (
                    <Pause className="w-4 h-4 text-white" />
                  ) : (
                    <Play className="w-4 h-4 text-white ml-0.5" />
                  )}
                </motion.button>

                {/* Expand/Collapse */}
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="p-2 rounded-full hover:bg-white/10 transition-colors"
                >
                  {isExpanded ? (
                    <X className="w-4 h-4" style={{ color: themeColors.secondary }} />
                  ) : (
                    <ChevronUp className="w-4 h-4" style={{ color: themeColors.secondary }} />
                  )}
                </button>
              </div>

              {/* External link button */}
              {storage.currentTrack?.externalUrl && (
                <a
                  href={storage.currentTrack.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute -top-2 -right-2 text-xs px-2 py-1 rounded-full opacity-0 hover:opacity-100 transition-opacity"
                  style={{
                    background: `${themeColors.primary}80`,
                    color: "white",
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  Open
                </a>
              )}
            </motion.div>
          )}
        </motion.div>

        {/* Expanded View */}
        <AnimatePresence>
          {isExpanded && storage.currentTrack && (
            <motion.div
              className="mt-3 p-4 rounded-3xl backdrop-blur-xl border shadow-2xl"
              style={{
                background: `${themeColors.primary}15`,
                border: `1px solid ${themeColors.primary}30`,
                boxShadow: `0 0 40px ${themeColors.glow}50`,
              }}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Large Album Art */}
              <div className="flex justify-center mb-4">
                <motion.div
                  className={`w-32 h-32 rounded-3xl flex items-center justify-center ${
                    storage.currentTrack?.coverUrl
                      ? ""
                      : "bg-gradient-to-br from-purple-500 to-pink-500"
                  }`}
                  animate={{ rotate: storage.isPlaying ? 360 : 0 }}
                  transition={{
                    duration: 12,
                    repeat: storage.isPlaying ? Infinity : 0,
                    ease: "linear",
                  }}
                  style={{
                    boxShadow: `0 0 40px ${themeColors.glow}60`,
                  }}
                >
                  {storage.currentTrack?.coverUrl ? (
                    <img
                      src={storage.currentTrack.coverUrl}
                      alt={storage.currentTrack.title}
                      className="w-full h-full object-cover rounded-3xl"
                    />
                  ) : (
                    <MusicIcon className="w-16 h-16 text-white" />
                  )}
                </motion.div>
              </div>

              {/* Track Info */}
              <div className="text-center mb-4">
                <h2
                  className="text-lg font-bold mb-1"
                  style={{ color: themeColors.secondary }}
                >
                  {storage.currentTrack?.title || "Untitled Track"}
                </h2>
                <p className="text-sm" style={{ color: `${themeColors.secondary}70` }}>
                  {storage.currentTrack?.artist || "Unknown Artist"}
                </p>
              </div>

              {/* Time Display */}
              {storage.currentTrack?.source === "mp3" && (
                <div className="flex items-center justify-center space-x-3 mb-4 text-xs" style={{ color: `${themeColors.secondary}70` }}>
                  <span>{formatTime(storage.currentTime)}</span>
                  <div
                    className="flex-1 h-2 rounded-full overflow-hidden cursor-pointer"
                    style={{ background: `${themeColors.primary}20` }}
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const percent = (e.clientX - rect.left) / rect.width;
                      const duration = storage.currentTrack?.duration || 180;
                      seek(duration * percent);
                    }}
                  >
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: themeColors.primary }}
                      initial={{ width: "0%" }}
                      animate={{ width: `${progress}%` }}
                    />
                  </div>
                  <span>{formatTime(storage.currentTrack?.duration || 180)}</span>
                </div>
              )}

              {/* Volume Control */}
              <div className="flex items-center justify-center space-x-3 mb-4">
                {storage.volume === 0 ? (
                  <VolumeX className="w-5 h-5" style={{ color: themeColors.secondary }} />
                ) : (
                  <Volume2 className="w-5 h-5" style={{ color: themeColors.secondary }} />
                )}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={storage.volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="flex-1"
                  style={{ accentColor: themeColors.primary }}
                />
                <span className="text-xs" style={{ color: `${themeColors.secondary}70` }}>
                  {storage.volume}%
                </span>
              </div>

              {/* Playlist */}
              <div className="space-y-2 max-h-40 overflow-y-auto mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium" style={{ color: themeColors.secondary }}>
                    Playlist ({playlist.length})
                  </span>
                  <button
                    onClick={() => setShowAddMusic(true)}
                    className="text-xs flex items-center space-x-1 hover:underline"
                    style={{ color: themeColors.accent }}
                  >
                    <Upload className="w-3 h-3" />
                    <span>Add</span>
                  </button>
                </div>

                {playlist.map((track, index) => (
                  <motion.div
                    key={track.id}
                    className={`flex items-center space-x-3 p-2 rounded-xl transition-colors ${
                      storage.currentTrack?.id === track.id ? "" : "hover:bg-white/5"
                    }`}
                    style={{
                      background: storage.currentTrack?.id === track.id
                        ? `${themeColors.primary}25`
                        : "transparent",
                    }}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03 }}
                  >
                    <span
                      className="text-xs w-5"
                      style={{ color: `${themeColors.secondary}50` }}
                    >
                      {index + 1}
                    </span>

                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        track.coverUrl ? "" : "bg-gradient-to-br from-purple-500 to-pink-500"
                      }`}
                    >
                      {track.coverUrl ? (
                        <img
                          src={track.coverUrl}
                          alt={track.title}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      ) : (
                        <MusicIcon className="w-4 h-4 text-white" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p
                        className="font-medium text-xs truncate"
                        style={{
                          color: storage.currentTrack?.id === track.id
                            ? themeColors.secondary
                            : `${themeColors.secondary}80`,
                        }}
                      >
                        {track.title}
                      </p>
                      <p
                        className="text-xs truncate"
                        style={{ color: `${themeColors.secondary}50` }}
                      >
                        {track.artist}
                      </p>
                    </div>

                    {track.source !== "mp3" && (
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{
                          background: `${themeColors.primary}30`,
                          color: themeColors.secondary,
                        }}
                      >
                        {track.source}
                      </span>
                    )}

                    <motion.button
                      onClick={() => removeTrack(track.id)}
                      className="p-1 rounded-full hover:bg-white/10 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <X className="w-3 h-3" style={{ color: `${themeColors.secondary}50` }} />
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Add Music Modal */}
      <AnimatePresence>
        {showAddMusic && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAddMusic(false)}
            style={{ backdropFilter: "blur(4px)" }}
          >
            <motion.div
              className="relative w-full max-w-sm p-6 rounded-3xl backdrop-blur-xl border shadow-2xl"
              style={{
                background: `${themeColors.primary}15`,
                border: `1px solid ${themeColors.primary}30`,
                boxShadow: `0 0 60px ${themeColors.glow}60`,
              }}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3
                className="text-lg font-bold mb-4 text-center"
                style={{ color: themeColors.secondary }}
              >
                Add Music
              </h3>

              <div className="flex space-x-2 mb-4">
                <button
                  onClick={() => setInputType("upload")}
                  className={`flex-1 px-3 py-2 rounded-xl transition-colors text-sm ${
                    inputType === "upload"
                      ? "text-white"
                      : "text-white/60 hover:text-white/80"
                  }`}
                  style={{
                    background: inputType === "upload"
                      ? themeColors.primary
                      : `${themeColors.primary}30`,
                  }}
                >
                  <Upload className="w-4 h-4 inline mr-1" />
                  Upload
                </button>
                <button
                  onClick={() => setInputType("link")}
                  className={`flex-1 px-3 py-2 rounded-xl transition-colors text-sm ${
                    inputType === "link"
                      ? "text-white"
                      : "text-white/60 hover:text-white/80"
                  }`}
                  style={{
                    background: inputType === "link"
                      ? themeColors.primary
                      : `${themeColors.primary}30`,
                  }}
                >
                  <LinkIcon className="w-4 h-4 inline mr-1" />
                  Link
                </button>
              </div>

              {inputType === "upload" ? (
                <div
                  className={`p-6 rounded-2xl border-2 border-dashed text-center cursor-pointer transition-colors ${
                    isDragging
                      ? "border-purple-400 bg-purple-400/10"
                      : "border-white/20 hover:border-white/40 hover:bg-white/5"
                  }`}
                  onDragEnter={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="w-10 h-10 mx-auto mb-2 text-white/40" />
                  <p className="text-xs text-white/60 mb-1">
                    Drag & drop or click to upload
                  </p>
                  <p className="text-xs text-white/40">
                    MP3, WAV, OGG supported
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="audio/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </div>
              ) : (
                <div>
                  <input
                    type="text"
                    value={linkInput}
                    onChange={(e) => setLinkInput(e.target.value)}
                    placeholder="Paste Spotify, NetEase, or Apple Music link..."
                    className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-purple-400 mb-2 text-sm"
                  />
                  {linkError && (
                    <p className="text-xs text-red-400 mb-2">{linkError}</p>
                  )}
                  <div className="text-xs text-white/40 mb-3">
                    Supported: Spotify, NetEase Music, Apple Music
                  </div>
                  <button
                    onClick={handleLinkSubmit}
                    className="w-full px-4 py-2 rounded-xl text-white text-sm font-medium transition-colors"
                    style={{ background: themeColors.primary }}
                    disabled={!linkInput.trim()}
                  >
                    Add Track
                  </button>
                </div>
              )}

              <button
                onClick={() => setShowAddMusic(false)}
                className="absolute top-4 right-4 p-1 rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4 text-white/60" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
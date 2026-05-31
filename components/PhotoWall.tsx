"use client";

import { motion } from "framer-motion";
import { X, Plus } from "lucide-react";
import { PhotoWallProps } from "@/types";
import { useState } from "react";

export default function PhotoWall({
  photos = [],
  maxPhotos = 10,
  onAddPhoto,
  onRemovePhoto,
}: PhotoWallProps & {
  onAddPhoto?: (file: File) => void;
  onRemovePhoto?: (url: string) => void;
}) {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onAddPhoto?.(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onAddPhoto?.(e.target.files[0]);
    }
  };

  return (
    <div className="w-full">
      <div
        className={`
          grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3
          ${dragActive ? "ring-2 ring-yellow-400/50" : ""}
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        {/* Add Photo Button */}
        {photos.length < maxPhotos && (
          <motion.label
            className={`
              relative aspect-square rounded-2xl
              bg-white/5 border-2 border-dashed border-white/20
              flex flex-col items-center justify-center
              cursor-pointer overflow-hidden
              transition-colors
              ${dragActive ? "border-yellow-400 bg-yellow-400/10" : "hover:border-white/40 hover:bg-white/10"}
            `}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Plus className="w-8 h-8 text-white/40" />
            <span className="text-sm text-white/40 mt-2">Add Photo</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </motion.label>
        )}

        {/* Photos */}
        {photos.map((photo, index) => (
          <motion.div
            key={photo}
            className="relative aspect-square rounded-2xl overflow-hidden group"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <img
              src={photo}
              alt={`Photo ${index + 1}`}
              className="w-full h-full object-cover"
            />

            {/* Glass overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            {/* Remove button */}
            {onRemovePhoto && (
              <motion.button
                onClick={() => onRemovePhoto(photo)}
                className="absolute top-2 right-2 p-1.5 rounded-full bg-black/50 hover:bg-red-500/80 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                whileTap={{ scale: 0.9 }}
              >
                <X className="w-4 h-4" />
              </motion.button>
            )}
          </motion.div>
        ))}
      </div>

      {/* Progress indicator */}
      <div className="mt-3 flex items-center justify-between text-xs text-white/40">
        <span>{photos.length} / {maxPhotos} photos</span>
        {photos.length >= maxPhotos && (
          <span className="text-yellow-400">Maximum reached</span>
        )}
      </div>
    </div>
  );
}
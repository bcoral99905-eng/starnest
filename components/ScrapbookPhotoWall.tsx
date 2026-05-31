"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ImageLightbox, { LightboxImage } from "./ImageLightbox";

interface ScrapbookPhotoWallProps {
  photos: string[];
}

const rotations = [-3, -2, -1, 0, 1, 2, 3];
const delays = [0, 0.1, 0.2, 0.15, 0.25, 0.05, 0.3];

export default function ScrapbookPhotoWall({ photos = [] }: ScrapbookPhotoWallProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const lightboxImages: LightboxImage[] = photos.map((photo, index) => ({
    url: photo,
    title: `Memory #${index + 1}`,
    date: new Date().toISOString(),
  }));

  const handlePhotoClick = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  if (photos.length === 0) {
    return (
      <div className="text-center text-white/40 py-8">
        <p className="text-sm italic">No memories captured yet...</p>
      </div>
    );
  }

  return (
    <>
      <div className="relative w-full min-h-[300px]">
        {photos.map((photo, index) => {
          const rotation = rotations[index % rotations.length];
          const delay = delays[index % delays.length];
          const xOffset = (index % 5) * 15 - 30;
          const yOffset = Math.floor(index / 5) * 20;

          return (
            <motion.div
              key={photo}
              className="absolute cursor-pointer"
              style={{
                left: `${20 + xOffset + (index * 8) % 40}%`,
                top: `${10 + yOffset}px`,
                width: "140px",
                transform: `rotate(${rotation}deg)`,
              }}
              initial={{ opacity: 0, y: 30, rotate: rotation }}
              animate={{
                opacity: 1,
                y: 0,
                rotate: rotation,
              }}
              whileHover={{
                scale: 1.15,
                rotate: 0,
                zIndex: 50,
                transition: { duration: 0.3 }
              }}
              transition={{
                delay: delay * 2,
                type: "spring",
                stiffness: 200,
                damping: 20
              }}
              onClick={() => handlePhotoClick(index)}
            >
              {/* Polaroid frame */}
              <div className="relative bg-white shadow-2xl" style={{ paddingBottom: "20px" }}>
                {/* Photo area */}
                <div className="relative overflow-hidden" style={{ padding: "8px 8px 0 8px" }}>
                  <img
                    src={photo}
                    alt={`Memory ${index + 1}`}
                    className="w-full h-[120px] object-cover"
                  />
                </div>
                {/* Caption area */}
                <div className="px-2 pt-2 text-center">
                  <p className="text-xs text-gray-700 font-handwriting" style={{ fontFamily: "'Comic Sans MS', cursive, sans-serif" }}>
                    Memory #{index + 1}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <ImageLightbox
        images={lightboxImages}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
}
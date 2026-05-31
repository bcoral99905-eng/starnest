"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Calendar, Image as ImageIcon } from "lucide-react";

export interface LightboxImage {
  url: string;
  title?: string;
  date?: string;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;
}

export default function ImageLightbox({
  images,
  initialIndex = 0,
  isOpen,
  onClose,
}: ImageLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        goToPrevious();
      } else if (e.key === "ArrowRight") {
        goToNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, onClose]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  const currentImage = images[currentIndex];

  if (!currentImage) return null;

  const hasMultipleImages = images.length > 1;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            backdropFilter: "blur(12px)",
          }}
        >
          {/* Dark backdrop */}
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "rgba(0, 0, 0, 0.85)" }}
          />

          {/* Content container */}
          <div
            className="relative w-full h-full flex flex-col items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <motion.button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
              style={{ backdropFilter: "blur(10px)" }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </motion.button>

            {/* Previous button */}
            {hasMultipleImages && (
              <motion.button
                onClick={goToPrevious}
                className="absolute left-4 z-10 p-4 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
                style={{ backdropFilter: "blur(10px)" }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </motion.button>
            )}

            {/* Next button */}
            {hasMultipleImages && (
              <motion.button
                onClick={goToNext}
                className="absolute right-4 z-10 p-4 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
                style={{ backdropFilter: "blur(10px)" }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </motion.button>
            )}

            {/* Image container */}
            <motion.div
              className="relative max-w-full max-h-full flex items-center justify-center"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              <img
                src={currentImage.url}
                alt={currentImage.title || "Memory photo"}
                className="max-w-full max-h-[calc(100vh-120px)] object-contain rounded-2xl shadow-2xl"
                style={{ maxHeight: "calc(100vh - 120px)" }}
              />
            </motion.div>

            {/* Image info */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-center"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              style={{
                background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
              }}
            >
              <div className="flex items-center justify-center space-x-3 mb-2">
                <ImageIcon className="w-4 h-4 text-white/70" />
                <h3 className="text-lg md:text-xl font-semibold text-white">
                  {currentImage.title || "Memory Photo"}
                </h3>
              </div>
              {currentImage.date && (
                <div className="flex items-center justify-center space-x-2 text-white/70 text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>
                    {new Date(currentImage.date).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
              )}
              {hasMultipleImages && (
                <div className="text-white/50 text-xs mt-2">
                  {currentIndex + 1} of {images.length}
                </div>
              )}
            </motion.div>

            {/* Navigation dots (for mobile) */}
            {hasMultipleImages && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentIndex
                        ? "bg-white w-6"
                        : "bg-white/40 hover:bg-white/60"
                    }`}
                    aria-label={`Go to image ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
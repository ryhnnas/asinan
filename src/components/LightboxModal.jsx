import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function LightboxModal({ items, currentIndex, onClose, onNavigate }) {
  const isOpen = Array.isArray(items) && items.length > 0 && currentIndex !== null;
  const activeItem = isOpen ? items[currentIndex] : null;
  const hasMultiple = isOpen && items.length > 1;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % items.length);
      }
      if (hasMultiple && e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, hasMultiple, currentIndex, items, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && activeItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-[#2A1508]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau foto produk"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-[#2A1508]/70 hover:bg-[#EE6200] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer z-20"
            aria-label="Tutup pratinjau"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Desktop Side Navigation Arrows */}
          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((currentIndex - 1 + items.length) % items.length);
                }}
                className="hidden sm:flex absolute left-4 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#2A1508]/70 hover:bg-[#EE6200] border border-white/20 text-white items-center justify-center transition-colors cursor-pointer z-20"
                aria-label="Foto sebelumnya"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((currentIndex + 1) % items.length);
                }}
                className="hidden sm:flex absolute right-4 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#2A1508]/70 hover:bg-[#EE6200] border border-white/20 text-white items-center justify-center transition-colors cursor-pointer z-20"
                aria-label="Foto berikutnya"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Content Container */}
          <motion.div
            key={activeItem.src}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full flex flex-col items-center"
          >
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-black/30 shadow-2xl border-2 border-white/20 max-h-[68vh] sm:max-h-[76vh]">
              <img
                src={activeItem.src}
                alt={activeItem.caption || 'Foto Asinan Buah Mantap'}
                className="max-h-[67vh] sm:max-h-[75vh] w-auto max-w-full object-contain mx-auto"
              />
            </div>

            <div className="mt-4 text-center max-w-2xl px-2 sm:px-4">
              {activeItem.tag && (
                <span className="inline-block rounded-full bg-[#EE6200] text-white text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 mb-2">
                  {activeItem.tag}
                </span>
              )}
              {activeItem.caption && (
                <p className="text-[#FFFBF2] text-xs sm:text-base font-medium leading-relaxed">
                  {activeItem.caption}
                </p>
              )}

              {/* Mobile Bottom Nav Controls */}
              {hasMultiple && (
                <div className="mt-3.5 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate((currentIndex - 1 + items.length) % items.length)
                    }
                    className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 active:bg-[#EE6200] text-white"
                    aria-label="Foto sebelumnya"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <p className="text-[#F7D794]/90 text-xs font-bold">
                    {currentIndex + 1} / {items.length}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate((currentIndex + 1) % items.length)}
                    className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 active:bg-[#EE6200] text-white"
                    aria-label="Foto berikutnya"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

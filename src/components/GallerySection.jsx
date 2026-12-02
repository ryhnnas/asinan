import React from 'react';
import { motion } from 'framer-motion';
import { ZoomIn, Instagram } from 'lucide-react';
import { BRAND, GALLERY_ITEMS } from '../data/portfolioData';

export default function GallerySection({ onOpenGalleryLightbox }) {
  return (
    <section
      id="galeri"
      className="relative py-16 sm:py-20 lg:py-28 bg-gingham-warm border-y border-[#F7D794]/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-9 sm:mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-[#EE6200] border border-[#FBA17E]/60 shadow-xs">
              Galeri Visual Asli
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#2A1508] leading-tight">
              Kesegaran Nyata di Setiap{' '}
              <span className="text-[#EE6200]">Potret Produk</span>
            </h2>
            <p className="text-[#634230] text-sm sm:text-base">
              Dokumentasi asli kemasan cup, round bowl, hingga sharing box Asinan Buah Mantap.
              Ketuk foto mana saja untuk melihat detailnya lebih dekat.
            </p>
          </div>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 self-stretch sm:self-start md:self-auto rounded-full bg-white hover:bg-[#EE6200] text-[#2A1508] hover:text-white border-2 border-[#F7D794] hover:border-[#EE6200] font-bold text-sm px-5 py-3 shadow-xs transition-all"
          >
            <Instagram className="w-4 h-4" />
            <span>Ikuti {BRAND.instagramHandle}</span>
          </a>
        </div>

        {/* Responsive Bento Gallery Grid (2 cols on mobile, 4 cols on md+) */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[175px] sm:auto-rows-[215px] md:auto-rows-[230px] gap-3 sm:gap-4 md:gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              onClick={() => onOpenGalleryLightbox?.(GALLERY_ITEMS, idx)}
              className={`group relative rounded-2xl sm:rounded-[1.75rem] overflow-hidden border-3 border-white shadow-[0_10px_26px_rgba(42,21,8,0.09)] bg-white text-left cursor-pointer ${item.span}`}
            >
              <img
                src={item.src}
                alt={item.caption}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-107 transition-transform duration-700"
              />

              {/* Hover Scrim & Details */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2A1508]/80 via-[#2A1508]/15 to-transparent opacity-80 sm:opacity-65 group-hover:opacity-95 transition-opacity duration-300" />

              <span className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 rounded-full bg-[#FFFBF2]/92 text-[#EE6200] text-[10px] sm:text-[11px] font-extrabold px-2.5 sm:px-3 py-0.5 sm:py-1 shadow-xs">
                {item.tag}
              </span>

              <span className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 text-[#2A1508] flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 sm:scale-90 sm:group-hover:scale-100 transition-all duration-300">
                <ZoomIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </span>

              <div className="absolute bottom-2.5 left-3 right-3 sm:bottom-3.5 sm:left-4 sm:right-4">
                <p className="text-white text-[11px] sm:text-sm font-semibold leading-snug line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

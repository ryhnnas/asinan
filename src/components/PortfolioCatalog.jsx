import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, Package } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
} from '../data/portfolioData';
import { WaveDivider } from './BrandAssets';

export default function PortfolioCatalog({ onOpenLightbox }) {
  const [activeCategory, setActiveCategory] = useState('semua');

  const filteredItems =
    activeCategory === 'semua'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="portofolio" className="relative bg-[#FFF3E2]">
      <WaveDivider fill="#FFF3E2" className="bg-[#FFFBF2] -mt-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-24">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-[#EE6200] border border-[#FBA17E]/50">
              Portofolio Produk & Kemasan
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-[2.7rem] font-extrabold tracking-tight text-[#2A1508] leading-[1.12]">
              Ragam Varian Buah & Sajian{' '}
              <span className="text-[#EE6200]">Asinan Buah Mantap</span>
            </h2>
            <p className="text-[#634230] text-sm sm:text-base leading-relaxed">
              Foto asli produk kami — mulai dari Signature Sealed Cup praktis, Round Bowl
              berporsi puas, hingga Sharing Box untuk dinikmati bersama.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2">
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-[#634230] bg-white/85 hover:bg-white border border-[#F7D794]/80'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activePortfolioTab"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#EE6200] shadow-[0_8px_18px_rgba(238,98,0,0.3)]"
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Portfolio Grid — Pure Visual Showcase */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const isPedas = item.category === 'pedas';

              const handlePreview = () =>
                onOpenLightbox?.({
                  src: item.image,
                  caption: `${item.title} — ${item.description}`,
                  tag: `${item.kuahType} • ${item.packaging}`,
                });

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35 }}
                  className="group flex flex-col rounded-[1.75rem] sm:rounded-[2rem] bg-white border border-[#F7D794]/80 overflow-hidden shadow-[0_10px_28px_rgba(42,21,8,0.06)] hover:shadow-[0_20px_44px_rgba(238,98,0,0.14)] hover:-translate-y-1.5 transition-all duration-300"
                >
                  {/* Image Container */}
                  <div
                    onClick={handlePreview}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handlePreview();
                      }
                    }}
                    className="relative aspect-[4/3.6] sm:aspect-[4/4.2] overflow-hidden bg-[#FFFBF2] cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* Gradient bottom scrim */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#2A1508]/65 via-[#2A1508]/15 to-transparent" />

                    {/* Top Left Badge */}
                    <span
                      className={`absolute top-3.5 left-3.5 rounded-full px-3 py-1 text-[11px] font-extrabold tracking-wide shadow-sm ${
                        isPedas
                          ? 'bg-[#EE6200] text-white'
                          : item.category === 'kiamboy'
                          ? 'bg-[#FF9A00] text-[#2A1508]'
                          : 'bg-[#2A1508] text-[#F7D794]'
                      }`}
                    >
                      {item.badge}
                    </span>

                    {/* Zoom Button */}
                    <span
                      className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 group-hover:bg-[#EE6200] text-[#2A1508] group-hover:text-white flex items-center justify-center shadow-sm transition-colors"
                      aria-hidden="true"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </span>

                    {/* Packaging Tag Bottom Left */}
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full">
                        <Package className="w-3 h-3 text-[#F7D794]" />
                        {item.packaging}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-col flex-1 p-5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#EE6200]">
                      {item.kuahType}
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#2A1508] leading-snug mt-1">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#634230] leading-relaxed mt-2.5 flex-1">
                      {item.description}
                    </p>

                    {/* Taste chips */}
                    <div className="mt-4 pt-3.5 border-t border-[#FFF3E2] flex flex-wrap gap-1.5">
                      {item.tasteTags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-bold text-[#634230] bg-[#FFF3E2] px-2.5 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <WaveDivider fill="#FFFBF2" className="bg-[#FFF3E2] -mb-1" />
    </section>
  );
}

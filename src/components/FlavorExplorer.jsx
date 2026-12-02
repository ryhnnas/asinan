import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Citrus, Snowflake, Award } from 'lucide-react';
import { BROTH_PROFILES, FRESH_FRUITS } from '../data/portfolioData';

export default function FlavorExplorer() {
  const [activeId, setActiveId] = useState(BROTH_PROFILES[0].id);
  const activeProfile =
    BROTH_PROFILES.find((b) => b.id === activeId) || BROTH_PROFILES[0];

  return (
    <section id="racikan" className="relative py-16 sm:py-20 lg:py-28 bg-[#FFFBF2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#F7D794]/50 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-[#EE6200]">
            Identitas Rasa Salty Sours
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#2A1508] leading-tight">
            Dua Racikan Kuah Khas, Satu Kesegaran{' '}
            <span className="font-serif italic font-semibold text-[#EE6200]">
              Tak Terlupakan
            </span>
          </h2>
          <p className="text-[#634230] text-sm sm:text-base">
            Eksplorasi karakter rasa dari dua kuah andalan Asinan Buah Mantap yang diracik
            dengan takaran konsisten.
          </p>
        </div>

        {/* Interactive Broth Switcher Tabs — Stacks cleanly on mobile */}
        <div className="flex justify-center mb-8 sm:mb-10">
          <div className="flex flex-col sm:inline-flex sm:flex-row w-full sm:w-auto p-1.5 rounded-3xl sm:rounded-full bg-[#FFF3E2] border border-[#F7D794] shadow-xs gap-1.5">
            {BROTH_PROFILES.map((broth) => {
              const selected = broth.id === activeId;
              return (
                <button
                  key={broth.id}
                  type="button"
                  onClick={() => setActiveId(broth.id)}
                  className={`relative flex items-center justify-center gap-2 px-5 sm:px-7 py-3 rounded-2xl sm:rounded-full text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                    selected ? 'text-white' : 'text-[#634230] hover:text-[#2A1508]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="brothSwitcherPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-2xl sm:rounded-full shadow-md"
                      style={{ backgroundColor: broth.color }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    {broth.id === 'pedas' ? (
                      <Flame className="w-4 h-4 shrink-0" />
                    ) : (
                      <Citrus className="w-4 h-4 shrink-0" />
                    )}
                    <span>{broth.name}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Flavor Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProfile.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="rounded-[2rem] sm:rounded-[2.5rem] border-2 border-[#F7D794]/80 overflow-hidden shadow-[0_20px_50px_rgba(42,21,8,0.08)]"
            style={{ backgroundColor: activeProfile.bgSoft }}
          >
            <div className="grid lg:grid-cols-12 items-stretch">
              {/* Photo Side */}
              <div className="lg:col-span-5 relative min-h-[250px] sm:min-h-[320px] lg:min-h-[430px] overflow-hidden">
                <img
                  src={activeProfile.image}
                  alt={activeProfile.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A1508]/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex items-center justify-between">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold text-white shadow-md"
                    style={{ backgroundColor: activeProfile.color }}
                  >
                    <Award className="w-3.5 h-3.5" />
                    {activeProfile.badgeText}
                  </span>
                </div>
              </div>

              {/* Flavor Profile Breakdown Side — Descriptive Notes (No Percentages) */}
              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6 sm:space-y-7 bg-white/85 backdrop-blur-xs">
                <div className="space-y-2.5 sm:space-y-3">
                  <p
                    className="text-xs font-extrabold uppercase tracking-[0.18em]"
                    style={{ color: activeProfile.color }}
                  >
                    {activeProfile.subtitle}
                  </p>
                  <h3 className="text-xl sm:text-3xl font-extrabold text-[#2A1508]">
                    {activeProfile.name}
                  </h3>
                  <p className="text-[#634230] text-sm sm:text-base leading-relaxed">
                    {activeProfile.description}
                  </p>
                </div>

                {/* Culinary Character Notes Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {activeProfile.flavorNotes.map((note) => (
                    <div
                      key={note.title}
                      className="rounded-2xl bg-[#FFFBF2] border border-[#F7D794]/65 p-4 flex items-start gap-3"
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0 mt-1.5 ring-4 ring-[#FFF3E2]"
                        style={{ backgroundColor: activeProfile.color }}
                      />
                      <div>
                        <p className="text-sm font-extrabold text-[#2A1508]">
                          {note.title}
                        </p>
                        <p className="text-xs text-[#634230] leading-relaxed mt-1">
                          {note.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Recommended Pairings & Serving Tip */}
                <div className="space-y-4 pt-2 border-t border-[#F7D794]/60">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#634230] mr-1">
                      Cocok dipadu dengan:
                    </span>
                    {activeProfile.pairing.map((fruit) => (
                      <span
                        key={fruit}
                        className="rounded-full bg-[#FFF3E2] border border-[#FBA17E]/50 px-3 py-1 text-xs font-bold text-[#2A1508]"
                      >
                        {fruit}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl bg-[#FFF3E2]/80 px-4 py-3 text-xs sm:text-sm text-[#634230]">
                    <Snowflake className="w-5 h-5 text-[#EE6200] shrink-0 mt-0.5" />
                    <p>
                      <strong className="text-[#2A1508]">Tips Nikmat:</strong>{' '}
                      {activeProfile.servingTip}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Fresh Fruit Ingredients Strip */}
        <div className="mt-12 sm:mt-14">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-4 sm:mb-5">
            <h3 className="text-lg sm:text-xl font-extrabold text-[#2A1508]">
              Buah-Buahan & Bahan Pilihan Kami
            </h3>
            <span className="text-xs font-bold text-[#EE6200]">
              Dipotong segar & higienis setiap hari
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3.5">
            {FRESH_FRUITS.map((fruit) => (
              <div
                key={fruit.name}
                className="w-[calc(50%-0.35rem)] sm:w-[calc(25%-0.7rem)] flex items-center gap-2.5 sm:gap-3 rounded-2xl bg-white border border-[#F7D794]/70 px-3 sm:px-4 py-3 sm:py-3.5 shadow-[0_4px_14px_rgba(42,21,8,0.03)] hover:border-[#EE6200]/50 transition-colors"
              >
                <span
                  className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full shrink-0 ring-4 ring-[#FFF3E2]"
                  style={{ backgroundColor: fruit.tone }}
                />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-extrabold text-[#2A1508] truncate">
                    {fruit.name}
                  </p>
                  <p className="text-[11px] text-[#634230] truncate">{fruit.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

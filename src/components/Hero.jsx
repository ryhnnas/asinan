import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Snowflake, CheckCircle2 } from 'lucide-react';
import {
  BRAND,
  EDITORIAL_MEDIA,
  HALAL_CERTIFICATE,
  MARQUEE_ITEMS,
  createWhatsAppUrl,
} from '../data/portfolioData';
import {
  CircularBrandSeal,
  MangoSticker,
  ChiliSplashSticker,
  CitrusBulletIcon,
  HalalSealIcon,
  WhatsAppIcon,
} from './BrandAssets';

export default function Hero({ onOpenLightbox }) {
  const waOrderUrl = createWhatsAppUrl(
    'Halo Asinan Buah Mantap by Salty Sours! Saya mau pesan Asinan Buah Mantap, boleh info menu & stok hari ini?'
  );

  return (
    <section
      id="beranda"
      className="relative pt-24 sm:pt-32 lg:pt-36 overflow-hidden bg-gradient-to-b from-[#FFFBF2] via-[#FFF6E7] to-[#FFFBF2]"
    >
      {/* Warm organic sunlight blobs */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] rounded-full bg-[#F7D794]/45 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-40 -left-24 w-[240px] sm:w-[320px] h-[240px] sm:h-[320px] rounded-full bg-[#FBA17E]/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-16 lg:pb-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-6 sm:space-y-7 relative z-10"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#FBA17E]/60 px-3.5 sm:px-4 py-1.5 sm:py-2 shadow-xs max-w-full">
              <span className="flex h-2.5 w-2.5 rounded-full bg-[#EE6200] animate-pulse shrink-0" />
              <span className="text-[11px] sm:text-sm font-bold tracking-wide text-[#EE6200] truncate">
                {BRAND.fullTitle}
              </span>
            </div>

            <div className="space-y-3.5 sm:space-y-4">
              <h1 className="text-[2.15rem] sm:text-5xl lg:text-[3.55rem] font-extrabold tracking-tight text-[#2A1508] leading-[1.08]">
                Kesegaran Buah Pilihan dalam Setiap{' '}
                <span className="relative inline-block">
                  <span className="font-serif italic font-semibold text-[#EE6200]">
                    Cup
                  </span>
                  <svg
                    viewBox="0 0 120 14"
                    fill="none"
                    className="absolute -bottom-1.5 left-0 w-full h-2.5 sm:h-3"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10C34 2.5 84 2 117 9.5"
                      stroke="#FF9A00"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                .
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-[#634230] leading-relaxed max-w-xl">
                Perpaduan buah-buahan segar pilihan dan resep racikan kuah asinan khas{' '}
                <strong className="text-[#2A1508] font-bold">Salty Sours</strong> — menghadirkan sensasi
                asam, manis, dan pedas segar yang konsisten dan selalu bikin nagih.
              </p>
            </div>

            {/* CTAs — Full-width friendly on small mobile */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 pt-1">
              <a
                href={waOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#EE6200] hover:bg-[#d55600] text-white font-bold px-6 sm:px-7 py-3.5 sm:py-4 text-sm sm:text-base shadow-[0_12px_28px_rgba(238,98,0,0.32)] hover:shadow-[0_16px_34px_rgba(238,98,0,0.42)] transition-all hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Pesan via WhatsApp</span>
              </a>

              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#FFF3E2] text-[#2A1508] border-2 border-[#F7D794] hover:border-[#FF9A00] font-bold px-6 py-3 sm:py-3.5 text-sm sm:text-base transition-all"
              >
                <span>Lihat Menu & Varian</span>
                <ArrowDownRight className="w-5 h-5 text-[#EE6200]" />
              </a>
            </div>

            {/* Compact Micro-Trust Highlights (including Halal Certificate) */}
            <div className="pt-2 sm:pt-4 grid grid-cols-2 gap-2.5 sm:gap-3 max-w-xl">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox?.({
                    src: HALAL_CERTIFICATE.image,
                    caption: `Sertifikat Halal Resmi ${HALAL_CERTIFICATE.issuer} — No. ${HALAL_CERTIFICATE.number} (Terbit ${HALAL_CERTIFICATE.issuedDate})`,
                    tag: 'Sertifikat Halal Resmi',
                  })
                }
                className="flex items-start gap-2.5 rounded-2xl bg-emerald-50/90 hover:bg-emerald-100/80 border border-emerald-600/25 px-3.5 py-2.5 sm:py-3 shadow-[0_2px_10px_rgba(21,128,61,0.06)] text-left transition-colors cursor-pointer"
              >
                <HalalSealIcon className="w-6 h-6 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-emerald-900">Bersertifikat Halal</p>
                  <p className="text-[11px] text-emerald-800/80 mt-0.5 truncate">
                    Klik lihat sertifikat
                  </p>
                </div>
              </button>
              {[
                { title: 'Buah Segar Pilihan', desc: 'Irisan pas & renyah' },
                { title: '2 Racikan Kuah Khas', desc: 'Pedas & Kiamboy Segar' },
                { title: 'Harian & Acara', desc: 'Cup, Bowl & Sharing Box' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-2.5 rounded-2xl bg-white/85 border border-[#F7D794]/65 px-3.5 py-2.5 sm:py-3 shadow-[0_2px_10px_rgba(42,21,8,0.03)]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#EE6200] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-extrabold text-[#2A1508]">{item.title}</p>
                    <p className="text-[11px] text-[#634230] mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Editorial Visual Collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-6 relative pt-2 sm:pt-0 sm:pb-6 lg:pb-0"
          >
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Background Decorative Offset Frame */}
              <div
                className="absolute -inset-2 sm:-inset-4 rounded-[2rem] sm:rounded-[2.6rem] bg-gradient-to-tr from-[#FBA17E]/45 via-[#F7D794]/50 to-[#FF9A00]/30 -rotate-1 sm:-rotate-2"
                aria-hidden="true"
              />

              {/* Primary Hero Studio Image */}
              <div className="relative rounded-[1.75rem] sm:rounded-[2.25rem] overflow-hidden border-4 border-white shadow-[0_24px_60px_rgba(42,21,8,0.16)] bg-[#FFF3E2]">
                <img
                  src={EDITORIAL_MEDIA.heroAsinan}
                  alt="Sajian segar Asinan Buah Mantap penuh buah pilihan dalam kuah oranye menggugah selera"
                  className="w-full aspect-[4/3] object-cover hover:scale-[1.03] transition-transform duration-700 cursor-pointer"
                  onClick={() =>
                    onOpenLightbox?.({
                      src: EDITORIAL_MEDIA.heroAsinan,
                      caption:
                        'Asinan Buah Mantap by Salty Sours — Perpaduan buah segar pilihan dalam kuah racikan khas.',
                      tag: 'Editorial Signature',
                    })
                  }
                />

                {/* Top Left Pill Overlay — Snowflake icon instead of AI star */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 inline-flex items-center gap-1.5 rounded-full bg-[#2A1508]/82 backdrop-blur-md text-[#FFFBF2] text-[11px] sm:text-xs font-bold px-3 sm:px-3.5 py-1.5">
                  <Snowflake className="w-3.5 h-3.5 text-[#FF9A00] shrink-0" />
                  <span>Segar Maksimal Disajikan Dingin</span>
                </div>
              </div>

              {/* Authentic Branded Cup Card — Stacked neatly on mobile, floating on sm+ */}
              <motion.button
                type="button"
                whileHover={{ y: -4, rotate: -1 }}
                onClick={() =>
                  onOpenLightbox?.({
                    src: EDITORIAL_MEDIA.cupPedasSunlight,
                    caption:
                      'Foto asli Signature Sealed Cup Asinan Buah Mantap (@asinan_buahmantap / @saltysours_official)',
                    tag: 'Real Product Cup',
                  })
                }
                className="relative mt-4 w-full sm:w-auto sm:mt-0 flex items-center gap-3.5 sm:absolute sm:-bottom-7 sm:-left-5 bg-[#FFFBF2] rounded-2xl sm:rounded-3xl p-2.5 pr-5 shadow-[0_14px_34px_rgba(42,21,8,0.15)] border-2 border-white text-left cursor-pointer group"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl overflow-hidden shrink-0 bg-[#FFF3E2]">
                  <img
                    src={EDITORIAL_MEDIA.cupPedasSunlight}
                    alt="Kemasan asli cup Asinan Buah Mantap"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div>
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-[#EE6200] bg-[#FFF0E5] px-2 py-0.5 rounded-full">
                    Real Product
                  </span>
                  <p className="text-sm font-extrabold text-[#2A1508] mt-1">
                    Signature Sealed Cup
                  </p>
                  <p className="text-xs text-[#634230]">
                    Praktis, segar & anti tumpah
                  </p>
                </div>
              </motion.button>

              {/* Rotating Brand Seal Top-Right — Scales cleanly for mobile */}
              <div className="absolute -top-6 -right-2 sm:-top-9 sm:-right-5 z-20 drop-shadow-md">
                <CircularBrandSeal className="w-20 h-20 sm:w-28 sm:h-28" />
              </div>

              {/* Playful Custom SVG Stickers */}
              <div className="hidden md:block absolute -bottom-9 right-8 animate-float">
                <MangoSticker className="w-16 h-16" />
              </div>
              <div className="hidden xl:block absolute top-1/2 -left-10 animate-float-delayed">
                <ChiliSplashSticker className="w-14 h-14" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Vibrant Signature #EE6200 Scrolling Flavor Marquee */}
      <div className="relative bg-[#EE6200] text-[#FFFBF2] py-3.5 sm:py-4 border-y-2 border-[#2A1508]/10 overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-6 sm:gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-6 sm:gap-8 shrink-0">
              <span className="font-display text-xs sm:text-base font-extrabold tracking-[0.14em] uppercase">
                {item}
              </span>
              <CitrusBulletIcon className="w-4 h-4 shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

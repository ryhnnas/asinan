import React from 'react';
import { motion } from 'framer-motion';
import { Quote, ShieldCheck, ZoomIn } from 'lucide-react';
import {
  ABOUT_COPY,
  BRAND_PILLARS,
  EDITORIAL_MEDIA,
  HALAL_CERTIFICATE,
} from '../data/portfolioData';
import { BrandLogoSticker, CitrusSliceIcon, HalalBadge } from './BrandAssets';

export default function AboutSection({ onOpenLightbox }) {
  return (
    <section id="tentang" className="relative py-16 sm:py-20 lg:py-28 bg-[#FFFBF2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-14 items-center">
          {/* Left Editorial Photography Stack */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 relative sm:pb-12 lg:pb-0"
          >
            <div className="relative">
              {/* Main Flatlay Ingredients Image */}
              <div className="rounded-[1.75rem] sm:rounded-[2.25rem] overflow-hidden border-4 border-white shadow-[0_22px_50px_rgba(42,21,8,0.12)] bg-[#FFF3E2]">
                <img
                  src={EDITORIAL_MEDIA.craftFruits}
                  alt="Bahan baku buah segar pilihan Asinan Buah Mantap: mangga, kelengkeng, jambu citra, salak, jeruk kunci, kiamboy, dan kuah asinan"
                  className="w-full aspect-[4/3] object-cover hover:scale-[1.03] transition-transform duration-700 cursor-pointer"
                  onClick={() =>
                    onOpenLightbox?.({
                      src: EDITORIAL_MEDIA.craftFruits,
                      caption:
                        'Komposisi buah segar pilihan dan bahan racikan khas Asinan Buah Mantap by Salty Sours.',
                      tag: 'Bahan Baku Pilihan',
                    })
                  }
                />
              </div>

              {/* Secondary Real Bowl Photo Overlap */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-10 sm:-right-4 lg:-right-6 w-full sm:w-56 rounded-2xl sm:rounded-3xl overflow-hidden border-4 border-white shadow-[0_18px_38px_rgba(42,21,8,0.16)] bg-white">
                <img
                  src={EDITORIAL_MEDIA.bowlManggaKiamboy}
                  alt="Irisan mangga muda dan kiamboy dalam bowl Asinan Buah Mantap"
                  className="w-full h-44 sm:h-40 object-cover hover:scale-105 transition-transform duration-500 cursor-pointer"
                  onClick={() =>
                    onOpenLightbox?.({
                      src: EDITORIAL_MEDIA.bowlManggaKiamboy,
                      caption:
                        'Potongan mangga segar, kelengkeng, dan kiamboy dengan stiker resmi Asinan Buah Mantap.',
                      tag: 'Real Serving',
                    })
                  }
                />
                <div className="px-3.5 py-2.5 bg-[#FFFBF2] flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-[#2A1508]">
                    Fresh Cut Daily
                  </span>
                  <span className="text-[10px] font-bold text-[#EE6200] bg-[#FFF0E5] px-2 py-0.5 rounded-full">
                    Asli Segar
                  </span>
                </div>
              </div>

              {/* Floating Brand Badge */}
              <div className="inline-flex items-center gap-2 absolute -top-4 left-3 sm:-top-5 sm:-left-4 bg-white rounded-full px-3 sm:px-3.5 py-1.5 sm:py-2 shadow-md border border-[#F7D794]">
                <CitrusSliceIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="text-[11px] sm:text-xs font-extrabold text-[#2A1508]">
                  Cita Rasa Khas
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Brand Story Copy */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7 space-y-5 sm:space-y-6"
          >
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F7D794]/45 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-[#EE6200]">
                <span>{ABOUT_COPY.eyebrow}</span>
              </div>
              <HalalBadge />
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-[#2A1508] leading-[1.14]">
              Menghadirkan Pengalaman Menikmati Asinan Buah yang{' '}
              <span className="text-[#EE6200]">Berbeda & Berkarakter</span>
            </h2>

            <div className="space-y-3.5 sm:space-y-4 text-[#634230] text-sm sm:text-base leading-relaxed">
              {ABOUT_COPY.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? 'text-base sm:text-lg font-medium text-[#2A1508]/90' : ''}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Signature Brand Manifesto Quote Card */}
            <div className="relative rounded-3xl bg-gradient-to-br from-[#FFF3E2] via-[#FFFBF2] to-[#F7D794]/35 border-2 border-[#FBA17E]/50 p-5 sm:p-7 shadow-[0_12px_30px_rgba(238,98,0,0.08)]">
              <Quote className="hidden sm:block w-8 h-8 text-[#EE6200]/30 absolute top-5 right-6" />
              <p className="font-serif italic text-base sm:text-xl text-[#2A1508] leading-relaxed sm:pr-6">
                “{ABOUT_COPY.quote}”
              </p>
              <div className="mt-5 pt-4 border-t border-[#FBA17E]/40 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                <div>
                  <p className="font-display text-xs sm:text-sm font-extrabold tracking-wide text-[#EE6200]">
                    {ABOUT_COPY.signature}
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#634230] mt-0.5">
                    Kualitas • Rasa • Kreativitas • Kepuasan Pelanggan
                  </p>
                </div>
                <BrandLogoSticker className="h-8 sm:h-9" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4 Brand Pillars */}
        <div className="mt-14 sm:mt-20 lg:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {BRAND_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group rounded-3xl bg-white border border-[#F7D794]/80 p-5 sm:p-6 shadow-[0_8px_24px_rgba(42,21,8,0.04)] hover:shadow-[0_16px_36px_rgba(238,98,0,0.11)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-3.5 sm:mb-4">
                <span
                  className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-2xl font-display font-extrabold text-sm text-white shadow-sm"
                  style={{ backgroundColor: pillar.accent }}
                >
                  {pillar.number}
                </span>
                <span
                  className="w-8 h-1.5 rounded-full opacity-50 group-hover:w-12 transition-all duration-300"
                  style={{ backgroundColor: pillar.accent }}
                />
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#2A1508] mb-1.5 sm:mb-2">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#634230] leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Official BPJPH Halal Certificate Showcase */}
        <motion.div
          id="halal"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-10 sm:mt-14 rounded-[2rem] bg-gradient-to-br from-emerald-50/90 via-white to-[#FFF3E2]/70 border-2 border-emerald-600/20 p-5 sm:p-8 shadow-[0_14px_36px_rgba(21,128,61,0.08)]"
        >
          <div className="grid md:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* Certificate Preview Thumbnail */}
            <div className="md:col-span-4 lg:col-span-3">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox?.({
                    src: HALAL_CERTIFICATE.image,
                    caption: `Sertifikat Halal Resmi ${HALAL_CERTIFICATE.issuer} — No. ${HALAL_CERTIFICATE.number} (Diterbitkan ${HALAL_CERTIFICATE.issuedDate})`,
                    tag: 'Sertifikat Halal Resmi',
                  })
                }
                className="group relative block w-full max-w-[230px] mx-auto rounded-2xl overflow-hidden border-4 border-white shadow-[0_14px_30px_rgba(42,21,8,0.14)] bg-white cursor-pointer"
              >
                <img
                  src={HALAL_CERTIFICATE.image}
                  alt={`Sertifikat Halal Resmi Asinan Buah Mantap Nomor ${HALAL_CERTIFICATE.number}`}
                  loading="lazy"
                  className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-emerald-950/15 group-hover:bg-emerald-950/35 flex items-center justify-center transition-colors">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 text-emerald-900 text-xs font-extrabold px-3.5 py-2 shadow-md">
                    <ZoomIn className="w-3.5 h-3.5" />
                    Lihat Sertifikat
                  </span>
                </div>
              </button>
            </div>

            {/* Official Certificate Details */}
            <div className="md:col-span-8 lg:col-span-9 space-y-4 text-center md:text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 text-emerald-900 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>Terjamin Halal Resmi BPJPH RI</span>
              </div>

              <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#2A1508] leading-tight">
                Bersertifikat Halal Resmi — Aman & Tenang Dinikmati Setiap Hari
              </h3>

              <p className="text-sm sm:text-base text-[#634230] leading-relaxed max-w-2xl mx-auto md:mx-0">
                Asinan Buah Mantap telah memenuhi ketentuan jaminan produk halal dari{' '}
                <strong className="text-[#2A1508]">{HALAL_CERTIFICATE.issuer}</strong>,
                memastikan seluruh bahan baku dan proses pengolahan higienis serta halal.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-left">
                <div className="rounded-2xl bg-white border border-emerald-600/15 px-4 py-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    Nomor Sertifikat
                  </p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#2A1508] mt-0.5 break-all">
                    {HALAL_CERTIFICATE.number}
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-emerald-600/15 px-4 py-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    Tanggal Terbit
                  </p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#2A1508] mt-0.5">
                    {HALAL_CERTIFICATE.issuedDate}
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-emerald-600/15 px-4 py-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    Kategori Produk
                  </p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#2A1508] mt-0.5">
                    Olahan Buah & Sayur
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

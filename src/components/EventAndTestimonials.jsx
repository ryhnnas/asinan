import React from 'react';
import { motion } from 'framer-motion';
import { Star, MessageSquareQuote, CalendarHeart, ZoomIn, BadgeCheck } from 'lucide-react';
import {
  EDITORIAL_MEDIA,
  TESTIMONIALS,
  REAL_TESTI_PROOFS,
  createWhatsAppUrl,
} from '../data/portfolioData';
import { WhatsAppIcon } from './BrandAssets';

export default function EventAndTestimonials({ onOpenGalleryLightbox }) {
  const waEventUrl = createWhatsAppUrl(
    'Halo Asinan Buah Mantap by Salty Sours! Saya mau konsultasi pesanan jumlah banyak / acara (arisan / gathering / hampers). Boleh info paketnya?'
  );

  const proofLightboxItems = REAL_TESTI_PROOFS.map((proof) => ({
    src: proof.src,
    caption: `${proof.title} — ${proof.subtitle}`,
    tag: '#TestiReal Asli',
  }));

  return (
    <section id="testimoni" className="relative py-16 sm:py-20 lg:py-28 bg-[#FFFBF2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
        {/* Event & Catering Editorial Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden bg-[#2A1508] text-white shadow-[0_24px_60px_rgba(42,21,8,0.18)]"
        >
          <div className="grid lg:grid-cols-12 items-stretch">
            {/* Editorial Spread Photo */}
            <div className="lg:col-span-6 relative min-h-[230px] sm:min-h-[300px] lg:min-h-[420px]">
              <img
                src={EDITORIAL_MEDIA.eventSpread}
                alt="Sajian acara dan catering Asinan Buah Mantap tersusun dingin di atas es"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#2A1508] via-[#2A1508]/25 to-transparent lg:from-transparent lg:via-transparent lg:to-[#2A1508]" />
              <span className="absolute top-4 left-4 sm:top-5 sm:left-5 inline-flex items-center gap-1.5 rounded-full bg-[#FFFBF2]/95 text-[#EE6200] text-[11px] sm:text-xs font-extrabold px-3.5 sm:px-4 py-1.5 shadow-md">
                <CalendarHeart className="w-3.5 h-3.5" />
                Acara, Arisan & Gathering
              </span>
            </div>

            {/* Event Copy */}
            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center space-y-4 sm:space-y-5 relative">
              <div
                className="pointer-events-none absolute -bottom-16 -right-16 w-60 h-60 rounded-full bg-[#EE6200]/25 blur-3xl"
                aria-hidden="true"
              />

              <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.18em] text-[#F7D794]">
                Siap Meriahkan Momen Spesial
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight">
                Bikin Tamu Makin{' '}
                <span className="text-[#FF9A00]">Segar & Happy</span> di Setiap Acara!
              </h2>
              <p className="text-[#FFFBF2]/80 text-sm sm:text-base leading-relaxed">
                Cocok untuk arisan keluarga, pengajian, rapat kantor, acara sekolah/instansi,
                hingga hantaran hampers segar. Setiap pesanan disiapkan khusus dari buah potong
                segar hari itu juga dan bisa dikirim langsung via kurir.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {['Cup Personal', 'Round Bowl', 'Sharing Box', 'Pre-Order Acara'].map(
                  (chip) => (
                    <span
                      key={chip}
                      className="rounded-full bg-white/10 border border-[#F7D794]/30 px-3 sm:px-3.5 py-1 sm:py-1.5 text-[11px] sm:text-xs font-bold text-[#F7D794]"
                    >
                      {chip}
                    </span>
                  )
                )}
              </div>

              <div className="pt-2 sm:pt-3">
                <a
                  href={waEventUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#EE6200] hover:bg-[#FF9A00] text-white hover:text-[#2A1508] font-extrabold text-sm sm:text-base px-6 sm:px-7 py-3.5 shadow-[0_10px_24px_rgba(238,98,0,0.35)] transition-all hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Konsultasi Pesanan Acara</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Testimonials Section */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF0E5] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-[#EE6200] border border-[#FBA17E]/50">
                <BadgeCheck className="w-4 h-4" />
                #TestiReal Pelanggan Kami
              </span>
              <h2 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#2A1508] leading-tight">
                Cerita Jujur dari Mereka yang Sudah{' '}
                <span className="text-[#EE6200]">Ketagihan</span>
              </h2>
            </div>

            <p className="text-sm text-[#634230] max-w-sm">
              Setiap pelanggan adalah bagian dari perjalanan kami. Berikut sebagian kecil
              ulasan asli dari pelanggan setia Asinan Buah Mantap.
            </p>
          </div>

          {/* 4 Testimonial Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {TESTIMONIALS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`relative flex flex-col justify-between rounded-[1.75rem] sm:rounded-[2rem] p-5 sm:p-6 border transition-all duration-300 ${
                  item.featured
                    ? 'bg-gradient-to-br from-[#EE6200] to-[#FF9A00] text-white border-[#EE6200] shadow-[0_18px_40px_rgba(238,98,0,0.25)]'
                    : 'bg-white text-[#2A1508] border-[#F7D794]/80 shadow-[0_10px_28px_rgba(42,21,8,0.05)] hover:shadow-[0_16px_36px_rgba(238,98,0,0.1)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className={`w-4 h-4 fill-current ${
                            item.featured ? 'text-[#F7D794]' : 'text-[#FF9A00]'
                          }`}
                        />
                      ))}
                    </div>
                    <MessageSquareQuote
                      className={`w-6 h-6 ${
                        item.featured ? 'text-white/40' : 'text-[#FBA17E]/60'
                      }`}
                    />
                  </div>

                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[11px] font-extrabold mb-3 ${
                      item.featured
                        ? 'bg-white/20 text-white'
                        : 'bg-[#FFF3E2] text-[#EE6200]'
                    }`}
                  >
                    {item.highlight}
                  </span>

                  <p
                    className={`text-sm leading-relaxed ${
                      item.featured ? 'text-white/95 font-medium' : 'text-[#634230]'
                    }`}
                  >
                    “{item.quote}”
                  </p>
                </div>

                <div
                  className={`mt-5 sm:mt-6 pt-4 border-t ${
                    item.featured ? 'border-white/20' : 'border-[#FFF3E2]'
                  }`}
                >
                  <p className="font-display font-extrabold text-sm">{item.author}</p>
                  <p
                    className={`text-xs mt-0.5 ${
                      item.featured ? 'text-white/80' : 'text-[#634230]'
                    }`}
                  >
                    {item.context}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Authentic #TestiReal WhatsApp Screenshot Strip */}
          <div className="mt-8 sm:mt-10 rounded-[1.75rem] sm:rounded-[2rem] bg-[#FFF3E2] border border-[#F7D794] p-5 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 sm:mb-6">
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-[#2A1508]">
                  Arsip Bukti Chat Asli (#TestiReal)
                </h3>
                <p className="text-xs sm:text-sm text-[#634230]">
                  Ketuk kartu di bawah untuk melihat tangkapan layar testimoni langsung dari pelanggan kami.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#EE6200] border border-[#FBA17E]/50">
                100% Testimoni Asli
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
              {REAL_TESTI_PROOFS.map((proof, idx) => (
                <button
                  key={proof.id}
                  type="button"
                  onClick={() => onOpenGalleryLightbox?.(proofLightboxItems, idx)}
                  className="group relative flex items-center gap-3.5 sm:gap-4 rounded-2xl bg-white p-3 border border-[#F7D794]/80 hover:border-[#EE6200] shadow-xs hover:shadow-md transition-all text-left cursor-pointer"
                >
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 bg-[#FFF3E2]">
                    <img
                      src={proof.src}
                      alt={proof.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-[#2A1508]/25 group-hover:bg-[#EE6200]/35 flex items-center justify-center transition-colors">
                      <ZoomIn className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-[#2A1508] group-hover:text-[#EE6200] transition-colors line-clamp-2">
                      {proof.title}
                    </p>
                    <p className="text-xs text-[#634230] mt-1 line-clamp-2">
                      {proof.subtitle}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { Instagram } from 'lucide-react';
import { BRAND, createWhatsAppUrl } from '../data/portfolioData';
import {
  BrandLogoSticker,
  WaveDivider,
  HalalBadge,
  WhatsAppIcon,
  TikTokIcon,
} from './BrandAssets';

export default function Footer() {
  return (
    <>
      <div className="bg-[#FFFBF2]">
        <WaveDivider fill="#2A1508" className="-mb-1" />
      </div>

      <footer className="bg-[#2A1508] text-[#FFFBF2] pt-12 sm:pt-16 pb-24 sm:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-9 sm:gap-10 pb-10 sm:pb-12 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <BrandLogoSticker variant="sticker" className="h-12 sm:h-14" />
              <p className="font-display text-xs sm:text-sm font-extrabold tracking-wider uppercase text-[#F7D794]">
                {BRAND.fullTitle}
              </p>
              <p className="text-sm text-[#FFFBF2]/75 leading-relaxed max-w-md">
                Bagi kami, setiap cup memiliki cerita, setiap rasa memiliki keistimewaan,
                dan setiap pelanggan adalah bagian dari perjalanan kami.
              </p>
              <a href="#halal" className="inline-block hover:opacity-90 transition-opacity">
                <HalalBadge variant="dark" />
              </a>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#FF9A00]">
                Navigasi
              </h4>
              <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2.5 gap-x-4 text-sm text-[#FFFBF2]/80">
                {[
                  ['#beranda', 'Beranda'],
                  ['#tentang', 'Tentang Kami'],
                  ['#menu', 'Varian & Kemasan'],
                  ['#racikan', 'Racikan Kuah Khas'],
                  ['#galeri', 'Galeri Produk'],
                  ['#testimoni', 'Testimoni #TestiReal'],
                ].map(([href, label]) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="hover:text-[#F7D794] transition-colors inline-block py-0.5"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#FF9A00]">
                Hubungi Kami
              </h4>
              <div className="space-y-3 text-sm text-[#FFFBF2]/85">
                <a
                  href={createWhatsAppUrl('Halo Asinan Buah Mantap by Salty Sours!')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-[#F7D794] transition-colors py-0.5"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#FF9A00] shrink-0" />
                  <span>{BRAND.whatsappDisplay}</span>
                </a>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-[#F7D794] transition-colors py-0.5"
                >
                  <Instagram className="w-4 h-4 text-[#FBA17E] shrink-0" />
                  <span>{BRAND.instagramHandle}</span>
                </a>
                <a
                  href={BRAND.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-[#F7D794] transition-colors py-0.5"
                >
                  <TikTokIcon className="w-4 h-4 text-[#F7D794] shrink-0" />
                  <span>{BRAND.tiktokHandle}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-7 sm:pt-8 text-center sm:text-left text-xs text-[#FFFBF2]/60">
            <p>© {new Date().getFullYear()} {BRAND.fullTitle}. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick Action */}
      <a
        href={createWhatsAppUrl(
          'Halo Asinan Buah Mantap by Salty Sours! Saya mau pesan asinan buah hari ini.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp Asinan Buah Mantap"
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#EE6200] hover:bg-[#d55600] text-white font-extrabold text-sm px-4 sm:pl-4 sm:pr-5 py-3 sm:py-3.5 shadow-[0_12px_28px_rgba(238,98,0,0.42)] hover:scale-105 transition-all"
      >
        <WhatsAppIcon className="w-5 h-5" />
        <span>Order WA</span>
      </a>
    </>
  );
}

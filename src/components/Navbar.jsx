import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BRAND, createWhatsAppUrl } from '../data/portfolioData';
import { BrandLogoSticker, WhatsAppIcon } from './BrandAssets';

const NAV_LINKS = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#portofolio', label: 'Varian & Kemasan' },
  { href: '#racikan', label: 'Racikan Khas' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#testimoni', label: 'Testimoni' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const waQuickLink = createWhatsAppUrl(
    'Halo Asinan Buah Mantap! Saya tertarik untuk mengetahui info stok & pesan asinan hari ini.'
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#FFFBF2]/95 backdrop-blur-md shadow-[0_6px_28px_rgba(42,21,8,0.08)] border-b border-[#F7D794]/60 py-2.5'
          : 'bg-transparent py-3.5 sm:py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <a
          href="#beranda"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-2.5 sm:gap-3 focus:outline-none min-w-0"
          aria-label="Asinan Buah Mantap Beranda"
        >
          <BrandLogoSticker className="h-10 sm:h-12 transition-transform duration-300 group-hover:scale-[1.03]" />
          <div className="hidden sm:flex flex-col leading-tight border-l border-[#FBA17E]/60 pl-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EE6200]">
              by Salty Sours
            </span>
            <span className="text-xs font-medium text-[#634230]">
              Brand Portfolio
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 rounded-full bg-white/80 backdrop-blur-sm px-2 py-1.5 border border-[#F7D794]/70 shadow-xs">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 rounded-full text-sm font-semibold text-[#634230] hover:text-[#EE6200] hover:bg-[#FFF3E2] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={waQuickLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#EE6200] hover:bg-[#d55600] text-white font-bold text-sm px-5 py-2.5 shadow-[0_8px_20px_rgba(238,98,0,0.28)] hover:shadow-[0_10px_24px_rgba(238,98,0,0.38)] transition-all hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Pesan via WA</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 border border-[#F7D794] text-[#2A1508] hover:text-[#EE6200] shadow-xs transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mx-4 mt-3 rounded-3xl bg-[#FFFBF2] border border-[#F7D794] shadow-xl p-4 sm:p-5 space-y-1.5 max-h-[82vh] overflow-y-auto"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 rounded-2xl text-sm font-bold text-[#2A1508] hover:bg-[#FFF3E2] hover:text-[#EE6200] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2.5 mt-1 border-t border-[#F7D794]/60">
              <a
                href={waQuickLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#EE6200] text-white font-bold text-sm py-3.5 px-4 shadow-md"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Pesan Sekarang ({BRAND.whatsappDisplay})</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

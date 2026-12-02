import React from 'react';
import { BRAND } from '../data/portfolioData';

/**
 * Die-cut Brand Logo Sticker echoing the real sticker used on Asinan Buah Mantap bowls & boxes.
 */
export function BrandLogoSticker({ className = 'h-12', variant = 'blend' }) {
  if (variant === 'sticker') {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-2xl bg-[#FFFBF2] px-3 py-1.5 shadow-md ring-2 ring-white/90 ${className}`}
      >
        <img
          src={BRAND.logo}
          alt="Asinan Buah Mantap"
          className="h-full w-auto object-contain mix-blend-multiply"
        />
      </span>
    );
  }

  return (
    <img
      src={BRAND.logo}
      alt="Asinan Buah Mantap"
      className={`w-auto object-contain mix-blend-multiply ${className}`}
    />
  );
}

/**
 * Custom rotating SVG Brand Stamp inspired by artisanal F&B seals
 */
export function CircularBrandSeal({ className = 'w-28 h-28' }) {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 140 140"
        className="w-full h-full animate-spin-slow"
        aria-hidden="true"
      >
        <defs>
          <path
            id="brandSealCircle"
            d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
          />
        </defs>
        <circle cx="70" cy="70" r="66" fill="#FFFBF2" stroke="#EE6200" strokeWidth="2.5" strokeDasharray="6 4" />
        <circle cx="70" cy="70" r="37" fill="#F7D794" fillOpacity="0.45" />
        <text
          fill="#2A1508"
          fontSize="10.2"
          fontWeight="800"
          letterSpacing="2.3"
          fontFamily="Bricolage Grotesque, sans-serif"
        >
          <textPath href="#brandSealCircle" startOffset="0%">
            ASINAN BUAH MANTAP • BY SALTY SOURS • FRESH DAILY •
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <CitrusSliceIcon className="w-[38%] h-[38%]" />
      </div>
    </div>
  );
}

/**
 * Custom SVG Citrus Half-Slice echoing the official Asinan Buah Mantap brand mark
 */
export function CitrusSliceIcon({ className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path d="M40 6C22.327 6 8 18.536 8 34C8 49.464 22.327 62 40 62V6Z" fill="#FF9A00" />
      <path d="M37 11C23.5 11 13.5 21.3 13.5 34C13.5 46.7 23.5 57 37 57V11Z" fill="#FFFBF2" />
      <path d="M35 14.5C28.5 15 23 18.7 20 24.5L35 30V14.5Z" fill="#F7D794" />
      <path d="M18.6 27C17.4 30.2 17.2 33.7 17.9 37L35 33L18.6 27Z" fill="#EE6200" />
      <path d="M19.2 39.8C21.4 45.2 26 49.4 32 51.3L35 36.2L19.2 39.8Z" fill="#E63946" />
      <circle cx="26.5" cy="43.5" r="1.4" fill="#FFFBF2" />
      <circle cx="29.8" cy="45.8" r="1.3" fill="#FFFBF2" />
      <path d="M35 52C31.5 52 28.4 50.8 26 49L35 42V52Z" fill="#70B912" />
      <path d="M45 19C45 12 51 8.5 57 9.5C56.8 15.8 52 20 45 19Z" fill="#70B912" />
      <path d="M43 19C38.5 15 39 10.5 42.2 8.5C45.5 11.8 45.2 16.5 43 19Z" fill="#92CF23" />
    </svg>
  );
}

/**
 * Custom SVG Mango Illustration Sticker
 */
export function MangoSticker({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={`sticker-shadow ${className}`} aria-hidden="true">
      <circle cx="40" cy="40" r="36" fill="#FFFBF2" stroke="#F7D794" strokeWidth="3" />
      <path
        d="M46 19C56 21 61 32 58 45C55 57 43 64 32 61C23 58 20 49 23 40C26 31 35 17 46 19Z"
        fill="url(#mangoGrad)"
      />
      <path d="M35 28C39 24 45 23 48 25" stroke="#FFFBF2" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.65" />
      <path d="M45 19C47 13 53 11 58 13C56 18 51 21 45 19Z" fill="#70B912" />
      <path d="M44 19L41 13" stroke="#634230" strokeWidth="2.5" strokeLinecap="round" />
      <defs>
        <linearGradient id="mangoGrad" x1="22" y1="20" x2="58" y2="62" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F7D794" />
          <stop offset="0.5" stopColor="#FF9A00" />
          <stop offset="1" stopColor="#EE6200" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Custom SVG Chili & Splash Illustration Sticker
 */
export function ChiliSplashSticker({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={`sticker-shadow ${className}`} aria-hidden="true">
      <circle cx="40" cy="40" r="36" fill="#FFFBF2" stroke="#FBA17E" strokeWidth="3" />
      <path
        d="M52 24C56 35 51 50 38 57C29 62 21 60 19 56C27 54 36 47 41 37C44 31 45 25 47 22L52 24Z"
        fill="#EE6200"
      />
      <path
        d="M46 28C47 36 43 45 34 51"
        stroke="#FF9A00"
        strokeWidth="3"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
      <path d="M49 23C50 18 54 16 58 18" stroke="#5CA904" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="28" cy="30" r="3.5" fill="#FF9A00" />
      <circle cx="22" cy="39" r="2.2" fill="#FBA17E" />
      <circle cx="57" cy="48" r="2.8" fill="#F7D794" />
    </svg>
  );
}

/**
 * Small organic citrus wheel bullet for marquee separator
 */
export function CitrusBulletIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" stroke="#F7D794" strokeWidth="2.2" />
      <circle cx="12" cy="12" r="2.5" fill="#F7D794" />
      <path d="M12 3.5V8.5M12 15.5V20.5M3.5 12H8.5M15.5 12H20.5" stroke="#F7D794" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Organic Wavy Section Divider
 */
export function WaveDivider({ fill = '#FFF3E2', flip = false, className = '' }) {
  return (
    <div className={`w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''} ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1440 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-8 sm:h-12 md:h-16 block"
        preserveAspectRatio="none"
      >
        <path
          d="M0 36C180 76 360 -4 540 32C720 68 900 4 1080 34C1260 64 1360 22 1440 36V72H0V36Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

/**
 * Custom WhatsApp SVG Icon (clean brand glyph)
 */
export function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.49 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L0 24l6.33-1.66a11.85 11.85 0 0 0 5.72 1.46h.01c6.56 0 11.9-5.33 11.9-11.89 0-3.18-1.24-6.16-3.44-8.43Zm-8.47 18.3h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.84 9.84 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.46-4.44 9.89-9.88 9.89Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.1 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

/**
 * Custom TikTok SVG Icon
 */
export function TikTokIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
    </svg>
  );
}

/**
 * Clean Halal Certified Emblem Icon
 */
export function HalalSealIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="#ECFDF3" stroke="#15803D" strokeWidth="2.2" />
      <circle cx="24" cy="24" r="18" stroke="#15803D" strokeWidth="1" strokeDasharray="3 2.5" strokeOpacity="0.6" />
      <path
        d="M17.5 24.5L22 29L31.5 18.5"
        stroke="#15803D"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Reusable Halal Certified Pill / Card Badge
 */
export function HalalBadge({ variant = 'light', className = '' }) {
  if (variant === 'dark') {
    return (
      <div
        className={`inline-flex items-center gap-2.5 rounded-2xl bg-emerald-950/70 border border-emerald-400/35 px-3.5 py-2 ${className}`}
      >
        <HalalSealIcon className="w-7 h-7 shrink-0" />
        <div className="leading-tight">
          <p className="text-xs font-extrabold tracking-wide text-emerald-300 uppercase">
            Bersertifikat Halal
          </p>
          <p className="text-[11px] text-[#FFFBF2]/75">
            Bahan pilihan & terjamin halal
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-2xl bg-emerald-50/90 border border-emerald-600/25 px-3.5 py-2 shadow-xs ${className}`}
    >
      <HalalSealIcon className="w-8 h-8 shrink-0" />
      <div className="leading-tight">
        <p className="text-xs font-extrabold tracking-wide text-emerald-800 uppercase">
          Bersertifikat Halal
        </p>
        <p className="text-[11px] text-emerald-900/75 font-medium">
          Aman, higienis & terjamin
        </p>
      </div>
    </div>
  );
}

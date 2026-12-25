import React from 'react';

interface SadaLogoProps {
  variant?: 'dark' | 'light';
  size?: 'lg' | 'sm';
}

/**
 * Custom crisp SVG/typographic masthead inspired by Sada Elbalad (صدى البلد).
 * Uses zero external image dependencies so it stays sharp on all screens and offline.
 */
export const SadaLogo: React.FC<SadaLogoProps> = ({variant = 'dark', size = 'lg'}) => {
  const isLight = variant === 'light';
  const mainColor = isLight ? 'text-white' : 'text-[#1b224f]';
  const subColor = isLight ? 'text-white/80' : 'text-[#555b66]';

  if (size === 'sm') {
    return (
      <span className="inline-flex items-center gap-2 select-none whitespace-nowrap shrink-0">
        <svg
          width="28"
          height="28"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="36" height="36" rx="4" fill="#c12b25" />
          <path
            d="M8 22.5C11.5 22.5 14 19.5 14 16C14 13.5 12.2 11.5 9.8 11.5"
            stroke="white"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M17.5 24.5C21.5 24.5 24.5 20.8 24.5 16C24.5 11.8 21.8 8.5 18 8.5"
            stroke="white"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.9"
          />
          <circle cx="28" cy="18" r="2.2" fill="#21abe2" />
        </svg>
        <span className={`font-display font-extrabold text-lg tracking-tight ${mainColor}`}>
          صدى البلد
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-3 select-none whitespace-nowrap shrink-0">
      <svg
        width="50"
        height="50"
        viewBox="0 0 52 52"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="0" y="0" width="52" height="52" rx="4" fill={isLight ? '#c12b25' : '#1b224f'} />
        <rect x="0" y="38" width="52" height="14" rx="0" fill={isLight ? '#991b1b' : '#c12b25'} />
        <path
          d="M11 26C15.5 26 19 22.2 19 17.5C19 14.2 16.8 11.5 13.5 11.5"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M24 29C30 29 34 24.2 34 18C34 12.2 30.2 8 24.5 8"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="40.5" cy="18" r="3" fill="#21abe2" />
        <rect x="11" y="43.5" width="30" height="3" rx="1.5" fill="#ffffff" opacity="0.92" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="flex items-baseline gap-1.5">
          <span className={`font-display font-extrabold text-3xl sm:text-[34px] leading-none ${mainColor}`}>
            صدى
          </span>
          <span className={`font-display font-extrabold text-3xl sm:text-[34px] leading-none text-[#c12b25] ${isLight ? '!text-[#ffdfdc]' : ''}`}>
            البلد
          </span>
        </span>
        <span className={`text-[11px] font-medium tracking-wider mt-1.5 ${subColor}`} dir="ltr">
          ELBALAD.NEWS · SPORT
        </span>
      </span>
    </span>
  );
};

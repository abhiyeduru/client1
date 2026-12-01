import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  showTagline = false,
}) => {
  const isLight = variant === 'light';

  return (
    <a href="#home" className="group inline-flex items-center gap-3 focus:outline-none">
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 shadow-md ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 48 48"
          className="h-8 w-8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Rising Solar Sun */}
          <circle cx="24" cy="18" r="7" fill="#FACC15" />
          <path
            d="M24 6V9M13.4 10.4L15.6 12.6M34.6 10.4L32.4 12.6M9 20H12M36 20H39"
            stroke="#FACC15"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Photovoltaic Panel Grid */}
          <path
            d="M8 38L14.5 26H33.5L40 38H8Z"
            fill="#16A34A"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M15 26L13 38M24 26V38M33 26L35 38M11.5 32H36.5"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-tight">
        <span
          className={`font-display text-lg font-bold tracking-tight transition-colors ${
            isLight ? 'text-white' : 'text-navy-900'
          }`}
        >
          Ramesh Solar <span className="text-solar-green-500">Energy</span>
        </span>
        <span
          className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
            isLight ? 'text-solar-yellow-400' : 'text-solar-green-700'
          }`}
        >
          Bright Future Solar
        </span>
        {showTagline && (
          <span
            className={`mt-0.5 text-[11px] ${
              isLight ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            Clean Energy. Lower Bills. Better Tomorrow.
          </span>
        )}
      </div>
    </a>
  );
};

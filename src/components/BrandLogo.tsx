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
      {/* Official Circular Lightning & Solar Panel Emblem */}
      <div
        className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl p-1.5 transition-transform duration-300 group-hover:scale-105 ${
          isLight
            ? 'bg-white shadow-lg ring-1 ring-white/25'
            : 'bg-white shadow-sm ring-1 ring-slate-200/90'
        }`}
      >
        <img
          src="/logo.svg"
          alt="Ramesh Solar Energy emblem"
          className="h-full w-full object-contain"
        />
      </div>

      {/* Official Tricolor Condensed Wordmark: RAMESH (Gold) SOLAR (Green) / ENERGY (Blue) */}
      <div className="flex flex-col items-center leading-none">
        <div className="font-brand flex items-baseline gap-1.5 text-[20px] font-bold uppercase tracking-wide sm:text-[22px]">
          <span
            className={isLight ? 'text-solar-yellow-400 drop-shadow-sm' : 'text-[#D99422]'}
          >
            RAMESH
          </span>
          <span
            className={isLight ? 'text-solar-green-500 drop-shadow-sm' : 'text-[#2E7D32]'}
          >
            SOLAR
          </span>
        </div>

        <span
          className={`font-brand mt-0.5 text-[17px] font-bold uppercase tracking-[0.12em] sm:text-[18px] ${
            isLight ? 'text-sky-300 drop-shadow-sm' : 'text-[#2B5797]'
          }`}
        >
          ENERGY
        </span>

        {showTagline && (
          <span
            className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${
              isLight ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            Bright Future Solar
          </span>
        )}
      </div>
    </a>
  );
};
